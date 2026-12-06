"use client";

import { useEffect, useReducer, useRef, useState } from "react";

/* A small model of Structa's session rules (ADRs 03-04, 03-05 and 01-04), for the
   reader to poke at: commits, an agent's draft, undo, and a crash. It is a
   simulation of the rules, not the app. */

type Actor = "person" | "agent" | "system";
type Node = { id: number; label: string; actor: Actor };
type Draft = { steps: string[] } | null;
type Line = { who: Actor; text: string };
type State = {
  history: Node[];
  cursor: number;
  rev: number;
  draft: Draft;
  log: Line[];
  crashed: boolean;
  edits: number;
};
type Action = "edit" | "undo" | "redo" | "begin" | "step" | "commit" | "fail" | "crash" | "reopen" | "reset";

const EDITS = [
  ["push_pull", "Push/pull the annex 1800 mm"],
  ["update_opening", "Widen a window to 1500 mm"],
  ["move_instances", "Move the shed 2 m"],
  ["set_element_material", "Paint a wall brick red"],
];
const STEPS = ["create_level", "create_walls", "create_opening", "create_opening", "create_slab", "create_room"];

const START: State = {
  history: [{ id: 1, label: "House.structa opened", actor: "system" }],
  cursor: 0,
  rev: 1,
  draft: null,
  log: [{ who: "system", text: "opened House.structa at r1" }],
  crashed: false,
  edits: 0,
};

function reduce(s: State, a: Action): State {
  const say = (who: Actor, text: string, more: Line[] = []): Line[] => [...s.log, { who, text }, ...more];
  const rebased = (rev: number): Line[] =>
    s.draft ? [{ who: "system", text: `agent draft rebased onto r${rev}; it now sees this change` }] : [];
  switch (a) {
    case "edit": {
      const [cmd, label] = EDITS[s.edits % EDITS.length];
      const rev = s.rev + 1;
      const dropped = s.history.length - 1 - s.cursor;
      return {
        ...s,
        rev,
        edits: s.edits + 1,
        history: [...s.history.slice(0, s.cursor + 1), { id: rev, label, actor: "person" }],
        cursor: s.cursor + 1,
        log: say("person", `${cmd} -> r${rev}`, [
          ...(dropped ? [{ who: "system" as Actor, text: `redo branch of ${dropped} step(s) discarded` }] : []),
          ...rebased(rev),
        ]),
      };
    }
    case "undo": {
      if (s.cursor === 0) return s;
      const rev = s.rev + 1;
      const to = s.history[s.cursor - 1];
      return { ...s, rev, cursor: s.cursor - 1, log: say("person", `undo -> r${rev}, the content of r${to.id}`, rebased(rev)) };
    }
    case "redo": {
      if (s.cursor >= s.history.length - 1) return s;
      const rev = s.rev + 1;
      const to = s.history[s.cursor + 1];
      return { ...s, rev, cursor: s.cursor + 1, log: say("person", `redo -> r${rev}, the content of r${to.id}`, rebased(rev)) };
    }
    case "begin":
      if (s.draft) return s;
      return { ...s, draft: { steps: [] }, log: say("agent", `begin_transaction: a draft of r${s.rev}`) };
    case "step": {
      if (!s.draft || s.draft.steps.length >= STEPS.length) return s;
      const cmd = STEPS[s.draft.steps.length];
      return { ...s, draft: { steps: [...s.draft.steps, cmd] }, log: say("agent", `${cmd} ok, in the draft only`) };
    }
    case "commit": {
      if (!s.draft || s.draft.steps.length === 0) return s;
      const rev = s.rev + 1;
      const n = s.draft.steps.length;
      return {
        ...s,
        rev,
        draft: null,
        history: [...s.history.slice(0, s.cursor + 1), { id: rev, label: `Agent: ground floor, ${n} commands`, actor: "agent" }],
        cursor: s.cursor + 1,
        log: say("agent", `commit_transaction -> r${rev}: ${n} commands, one undo step`),
      };
    }
    case "fail": {
      if (!s.draft) return s;
      const n = s.draft.steps.length;
      return {
        ...s,
        draft: null,
        log: say("agent", "create_opening REFUSED: it does not fit along its wall", [
          { who: "system", text: `rolled back ${n} command(s); r${s.rev} unchanged` },
        ]),
      };
    }
    case "crash":
      return { ...s, crashed: true, log: say("system", "process killed") };
    case "reopen":
      return {
        ...s,
        crashed: false,
        draft: null,
        history: [{ id: s.rev, label: "Recovered session", actor: "system" }],
        cursor: 0,
        log: say("system", `recovered r${s.rev} from the working copy, as unsaved changes`, [
          ...(s.draft ? [{ who: "system" as Actor, text: "the agent's draft was never committed, so nothing of it exists" }] : []),
          { who: "system", text: "undo history starts again here" },
        ]),
      };
    case "reset":
      return START;
  }
}

const SCRIPT: Action[] = ["begin", "step", "step", "edit", "step", "fail", "begin", "step", "step", "step", "commit", "edit", "undo", "crash", "reopen"];

/** The interactive session: a person lane, an agent lane, the revision timeline and the action log. */
export function SessionSim() {
  const [s, dispatch] = useReducer(reduce, START);
  const [playing, setPlaying] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    if (trackRef.current) trackRef.current.scrollLeft = trackRef.current.scrollWidth;
  }, [s.log.length]);

  useEffect(() => {
    if (!playing) return;
    dispatch("reset");
    const timers = SCRIPT.map((a, i) => setTimeout(() => dispatch(a), 700 * (i + 1)));
    timers.push(setTimeout(() => setPlaying(false), 700 * (SCRIPT.length + 1)));
    return () => timers.forEach(clearTimeout);
  }, [playing]);

  const off = s.crashed || playing;
  const now = s.history[s.cursor];

  return (
    <div className="sim">
      <div className="sim-head">
        <span className="rev">
          MODEL REVISION r{s.rev}
          {now.id !== s.rev ? ` · same content as r${now.id}` : ""}
        </span>
        <span className="sim-btns">
          <button className="sim-btn" onClick={() => setPlaying(true)} disabled={playing}>Play a session</button>
          <button className="sim-btn" onClick={() => dispatch("reset")} disabled={playing}>Reset</button>
        </span>
      </div>

      <div className="sim-grid">
        <div className="sim-lane person">
          <h4><i />Person, in the app</h4>
          <div className="sim-btns">
            <button className="sim-btn" onClick={() => dispatch("edit")} disabled={off}>Edit the model</button>
            <button className="sim-btn" onClick={() => dispatch("undo")} disabled={off || s.cursor === 0}>Undo</button>
            <button className="sim-btn" onClick={() => dispatch("redo")} disabled={off || s.cursor >= s.history.length - 1}>Redo</button>
          </div>
          <div className="sim-btns" style={{ marginTop: 12 }}>
            <button className="sim-btn" style={{ borderColor: "var(--ink)", color: "var(--ink)" }} onClick={() => dispatch("crash")} disabled={off}>
              Kill the process
            </button>
          </div>
        </div>
        <div className="sim-lane agent">
          <h4><i />Agent, over MCP</h4>
          <div className="sim-btns">
            <button className="sim-btn" onClick={() => dispatch("begin")} disabled={off || !!s.draft}>Begin transaction</button>
            <button className="sim-btn" onClick={() => dispatch("step")} disabled={off || !s.draft || s.draft.steps.length >= STEPS.length}>Run a command</button>
            <button className="sim-btn" onClick={() => dispatch("commit")} disabled={off || !s.draft || s.draft.steps.length === 0}>Commit</button>
            <button className="sim-btn" onClick={() => dispatch("fail")} disabled={off || !s.draft}>Fail a command</button>
          </div>
          <div className={`sim-draft${s.draft ? "" : " empty"}`} aria-live="polite">
            {s.draft ? (
              <>
                <b>Open draft</b>, invisible to the model until commit
                <br />
                {s.draft.steps.length ? s.draft.steps.join(" · ") : "no commands yet"}
              </>
            ) : (
              "No open transaction."
            )}
          </div>
        </div>
      </div>

      {s.crashed ? (
        <div className="sim-crashed">
          <p>
            <strong>The process is gone.</strong> Every committed revision up to r{s.rev} was already written to the
            session&apos;s working copy on disk. {s.draft ? "The agent's open draft lived only in memory. " : ""}
            Your saved file was not touched.
          </p>
          <button className="button primary" onClick={() => dispatch("reopen")} disabled={playing}>Start Structa again and recover</button>
        </div>
      ) : (
        <div className="sim-timeline" ref={trackRef}>
          <h4>History: one committed transaction is one step</h4>
          <div className="sim-track">
            {s.history.map((n, i) => (
              <div key={n.id} className={`sim-node ${n.actor}${i > s.cursor ? " future" : ""}${i === s.cursor ? " current" : ""}`}>
                <span className="id">r{n.id}</span>
                {n.label}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="sim-log" ref={logRef} aria-label="Action log">
        {s.log.map((l, i) => (
          <div key={i}>
            <span className={`who-${l.who}`}>{l.who.padEnd(7)}</span> {l.text}
          </div>
        ))}
      </div>
    </div>
  );
}
