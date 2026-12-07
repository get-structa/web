import type { Metadata } from "next";
import Link from "next/link";
import { Code } from "@/components/Code";
import { CommandPaths, ParallelDiagram, RecoveryDiagram, SharingDiagram } from "@/components/Diagrams";
import { Figure } from "@/components/Figure";
import { SessionSim } from "@/components/SessionSim";
import { commands } from "@/lib/commands";
import { adr } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "The design of Structa: one command interface for people and agents, transactions as drafts, history as a list of revisions, and recovery after a crash. With what each choice costs.",
};

const BATCH = `{"command": "batch", "params": {"label": "Ground floor", "steps": [
  {"command": "create_level", "bind": "ground",
   "params": {"name": "Ground", "elevation_mm": 0, "height_mm": 3000}},
  {"command": "create_walls",
   "params": {"level": "$ground.level",
              "points_mm": [[0, 0], [5000, 0]], "thickness_mm": 200}}
]}}`;

const LOG = `{
  "actor": { "kind": "mcp_client", "id": "claude-desktop" },
  "txn": "txn_01JD…",
  "command": "create_wall",
  "params": { "level": "level_01JD…", "start": [0, 0],
              "end": [5000, 0], "thickness_mm": 200 },
  "outcome": "ok",
  "base_revision": 41, "result_revision": 42,
  "permission": { "decision": "allow", "rule": "mcp.modify.granted" }
}`;

function ProCon({ pro, con }: { pro: string[]; con: string[] }) {
  return (
    <div className="procon">
      <div className="pro">
        <h4>What you get</h4>
        <ul>{pro.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <div className="con">
        <h4>What it costs</h4>
        <ul>{con.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

export default function Design() {
  const count = commands().length;
  return (
    <>
      <div className="wrap pagehead">
        <p className="label">Design</p>
        <h1>How Structa works, and what each choice costs.</h1>
        <p className="lede">
          Structa has to let a person and an AI agent change the same building model at the same time, and survive
          either of them getting it wrong. Four decisions carry that. Each one is described here with the price it has,
          because every one of them has a price.
        </p>
        <nav className="toc" aria-label="On this page">
          <a href="#commands"><span>01</span>Everything is a command</a>
          <a href="#drafts"><span>02</span>A transaction is a draft</a>
          <a href="#history"><span>03</span>History is a list of revisions</a>
          <a href="#parallel"><span>04</span>Two actors, one writer</a>
          <a href="#recovery"><span>05</span>When it breaks</a>
          <a href="#tradeoffs"><span>06</span>The bill</a>
        </nav>
      </div>

      <section className="section wrap" id="commands">
        <p className="section-no label">01 · Interface</p>
        <div className="section-body stack">
          <div>
            <h2>Everything is a command.</h2>
            <p className="section-lede">
              Only the command executor changes the document. The push/pull tool does not move vertices; it builds a{" "}
              <code>push_pull</code> command and submits it. An agent submits the same command over MCP, and a test
              script submits it from a JSON file. There is no second, private way in.
            </p>
          </div>
          <CommandPaths count={count} />
          <div className="cols-2">
            <div>
              <h3>Schemas are generated, never written</h3>
              <p>
                A command&apos;s parameters are a Rust struct. The JSON Schema an agent reads and the validation it is
                checked against both come from that struct, so they cannot drift apart. Lengths are millimetres with a{" "}
                <code>_mm</code> suffix, angles are degrees with <code>_deg</code>.
              </p>
              <h3 style={{ marginTop: 24 }}>Errors are written for the caller</h3>
              <p>
                A refusal names the entities involved and carries a hint. Where a fix exists, it is a ready command the
                caller can run. A person and an agent read the same text.
              </p>
            </div>
            <div>
              <h3>Commands declare their effects</h3>
              <p>
                Read, modify, destructive, expensive, external. Permissions are a policy per actor over those effects:
                allow, ask or deny. The policy is checked again on what the transaction actually changed when it
                commits, so a command cannot do more than it declared.
              </p>
              <p>
                <a href={adr("03-01")}>ADR 03-01</a> · <a href={adr("03-02")}>03-02</a> · <a href={adr("03-07")}>03-07</a> ·{" "}
                <Link href="/docs/commands">all {count} commands</Link>
              </p>
            </div>
          </div>
          <ProCon
            pro={[
              "An agent needs no screenshots and no mouse simulation to work, and cannot reach anything a person could not.",
              "Every feature is scriptable and testable from the day it exists. The exit demo of each milestone is a script.",
              "One place for validation, permissions, logging and undo.",
            ]}
            con={[
              "A feature is not done until it has a command, a schema and a registry test. Quick UI-only hacks are not possible.",
              "Interactive tools need care: a drag is a preview on a draft, and only the release submits the command.",
              "The command surface is an API. Renaming a parameter is a breaking change that has to be logged.",
            ]}
          />
        </div>
      </section>

      <section className="section wrap" id="drafts">
        <p className="section-no label">02 · Transactions</p>
        <div className="section-body stack">
          <div>
            <h2>A transaction is a draft. Rollback is dropping it.</h2>
            <p className="section-lede">
              The document is immutable. A transaction gets a working copy, commands change the copy, and at the end
              the copy is either published as the next revision or thrown away. Nothing was written to the live
              document, so after a failure there is nothing to undo and nothing to repair.
            </p>
          </div>
          <SessionSim />
          <div className="cols-2">
            <div>
              <h3>Copies are cheap</h3>
              <p>
                The document is a tree of persistent collections. Changing one wall creates a new root and new nodes
                along the path to that wall, and shares everything else with the previous revision. Meshes and imported
                originals are stored once by content hash, so moving a two-million-triangle tree copies a transform.
              </p>
              <h3 style={{ marginTop: 24 }}>Commit does the checking</h3>
              <p>
                On commit, dependent elements regenerate (widen a window and its wall opening follows), document
                invariants are checked, the permission policy is checked on the diff, and only then is the revision
                published. If any of that fails, the draft is dropped.
              </p>
            </div>
            <div>
              <h3>Readers never wait</h3>
              <p>
                The viewport, a render that runs for minutes, the profiler and every query hold a revision and read it
                for as long as they like. They never see a half-applied edit, and they never block a writer.
              </p>
              <h3 style={{ marginTop: 24 }}>A batch is one call, one transaction</h3>
              <p>
                An agent that knows the whole instruction sends it as one <code>batch</code>. A later step can use an
                earlier step&apos;s result. If step four fails, the error points at step four and the model is unchanged.
              </p>
            </div>
          </div>
          <SharingDiagram />
          <Code code={BATCH} lang="json" title="ground.json: runs as one undo step, or changes nothing" />
          <ProCon
            pro={[
              "Rollback of any failed operation, by a person or an agent, is guaranteed by construction. There is no partial state.",
              "Background readers need no locks.",
              "Long work runs as a job on a snapshot and commits in one short transaction at the end.",
            ]}
            con={[
              "Persistent maps are slower to iterate than flat arrays. Rendering and spatial queries use flat caches built per revision.",
              "Every entity type must be cheap to clone, with heavy data behind a shared pointer. Review has to enforce this.",
              "A batch holds the document thread for all its steps, so a person's edit waits. Batches are capped at 500 steps; the wait is not measured yet.",
            ]}
          />
          <p><a href={adr("03-04")}>ADR 03-04: transactions, undo and rollback</a></p>
        </div>
      </section>

      <section className="section wrap" id="history">
        <p className="section-no label">03 · History</p>
        <div className="section-body stack">
          <div>
            <h2>History is a list of revisions with a cursor.</h2>
            <p className="section-lede">
              Undo does not run anything backwards. It makes the previous revision current again. That is why undo is
              instant and cannot fail, whatever the command was.
            </p>
          </div>
          <div className="cols-2">
            <ol className="points">
              <li>
                <h3>One transaction, one step</h3>
                <p>A drag in the viewport is one step. An agent instruction wrapped in a transaction is one step, labelled with the agent&apos;s summary, so one undo removes everything it did.</p>
              </li>
              <li>
                <h3>Revision numbers only go up</h3>
                <p>Undo publishes the old content under a new revision number. An agent that planned against revision 41 can tell that the model moved, even if it moved back.</p>
              </li>
              <li>
                <h3>Bounded by memory, not by count</h3>
                <p>A revision costs about the size of what it changed. History keeps revisions up to a memory budget and then drops the oldest.</p>
              </li>
            </ol>
            <div>
              <h3>The action log is a separate record</h3>
              <p>
                History holds states. The action log holds intent: who ran which command with which parameters, what
                came of it, and which permission rule allowed it. It also keeps attempts that were rolled back. It is
                an append-only file a person can read and an agent can ask about.
              </p>
              <Code code={LOG} lang="json" title="One action log entry" />
            </div>
          </div>
          <ProCon
            pro={[
              "Undo and redo are instant and cannot fail.",
              "Everything an agent did is one labelled step in the same history as your own edits.",
              "The log answers \"what happened here\" after the fact, including what was refused.",
            ]}
            con={[
              "History is linear. A new commit after an undo discards the redo branch for good.",
              "No selective undo: you cannot remove the agent's change from ten minutes ago and keep your later edits.",
              "An agent that commits many small steps between your edits cannot be undone as a group. Agents are told to use a transaction.",
            ]}
          />
          <p><a href={adr("03-05")}>ADR 03-05: revisions, concurrent edits and the action log</a></p>
        </div>
      </section>

      <section className="section wrap" id="parallel">
        <p className="section-no label">04 · In parallel</p>
        <div className="section-body stack">
          <div>
            <h2>Two actors, one writer.</h2>
            <p className="section-lede">
              All commits go through a single document thread, one at a time. Each actor works in its own draft. An
              agent&apos;s transaction can stay open for minutes while the model thinks, and the person keeps working.
            </p>
          </div>
          <ParallelDiagram />
          <ul className="rows">
            <li><span>The person wins</span><span>A human commit always succeeds. An agent draft that overlaps it is the one that is rebased or marked conflicted. While you are mid-drag, agent commits that touch the same things wait until you let go.</span></li>
            <li><span>Rebase at once</span><span>When your commit lands, the open agent draft is moved onto the new revision immediately, so the agent sees your edit and a conflict surfaces at its next call.</span></li>
            <li><span>Conflicts are explicit</span><span>A conflicted transaction answers its next call with <code>conflict</code> and the list of entities. The agent re-reads and retries, or rolls back.</span></li>
            <li><span>Pin what you read</span><span>A command can carry <code>expected_revision</code>, the equivalent of an HTTP <code>If-Match</code>: apply this only if the walls are still the ones I saw.</span></li>
            <li><span>Agents undo only their own</span><span>An agent can take back its own most recent step. It can never undo yours.</span></li>
          </ul>
          <ProCon
            pro={[
              "You are never blocked or invalidated by an agent.",
              "No locks to reason about, and no merge of two diverged models.",
              "An agent learns about a conflict early and cheaply.",
            ]}
            con={[
              "Today every rebase replays the draft's commands on the new revision. The cheaper path that applies only the diff is not built yet.",
              "One writer means one heavy commit delays the next. Long work has to be a job that commits at the end.",
              "This is one document on one machine. It is not multi-user collaboration, and CRDTs were rejected for that reason.",
            ]}
          />
        </div>
      </section>

      <section className="section wrap" id="recovery">
        <p className="section-no label">05 · Failure</p>
        <div className="section-body stack">
          <div>
            <h2>When it breaks, start it again.</h2>
            <p className="section-lede">
              Structa runs risky work on purpose: imports of untrusted files, GPU path tracing on consumer drivers,
              agents issuing hundreds of commands. So a crash is treated as a normal event. Each commit&apos;s result is
              written to a private working copy as you go, and your own file changes only when you press Save.
            </p>
          </div>
          <RecoveryDiagram />
          <div className="cols-2">
            <div>
              <h3>State is stored, not commands</h3>
              <p>
                The working copy holds the changed entities of each revision. Recovery reads them back. It does not
                replay a command log, so it does not depend on the geometry code behaving the same after an update,
                and a twenty-minute agent session recovers as fast as a one-minute one.
              </p>
              <h3 style={{ marginTop: 24 }}>&quot;Done&quot; means on disk</h3>
              <p>
                A commit made by an agent is reported durable only after the working copy has it. An agent is never
                told a change is safe while a crash could still lose it.
              </p>
              <h3 style={{ marginTop: 24 }}>A full disk is a mode, not a crash</h3>
              <p>
                If storage fails, new commits are refused for everyone, nothing already committed is lost, open drafts
                stay open, and Save As to another disk still works.
              </p>
            </div>
            <Figure
              src="/img/recovery-offer.webp"
              width={1600}
              height={1000}
              fig="6"
              alt="The Structa window after a crash, with a dialog: Recover unsaved work. Structa closed unexpectedly while editing run.structa. Buttons: Recover, Discard, Decide later."
              caption="The offer on the next start. A recovered session opens as unsaved changes against your file; you still decide whether to save."
            />
          </div>
          <ProCon
            pro={[
              "A process crash loses at most the commits still queued for the storage thread. The target is under 200 ms of work. Undo history comes back with the session.",
              "Your file in a synced folder is only ever replaced by a complete file, and the default save path keeps the previous version as a backup.",
              "The same recovery works headless: structa-cli recover.",
            ]}
            con={[
              "Keeping undo across a crash means writing each step's changed entities twice, before and after, for the retained undo window.",
              "A power loss, unlike a process crash, can lose the last few transactions. It cannot corrupt the working copy.",
              "An agent transaction that was open at the crash is gone. That is the rule working, but the agent has to start the instruction again.",
            ]}
          />
          <p><a href={adr("01-04")}>ADR 01-04: autosave and crash recovery</a> · <a href={adr("03-10")}>03-10: durable commits and storage failure</a></p>
        </div>
      </section>

      <section className="section wrap" id="tradeoffs">
        <p className="section-no label">06 · The bill</p>
        <div className="section-body stack">
          <div>
            <h2>What was rejected, and why.</h2>
            <p className="section-lede">
              These are the alternatives that were considered seriously. The decision records hold the full argument
              and the conditions under which each decision should be looked at again.
            </p>
          </div>
          <div className="table-wrap">
            <table className="tradeoffs">
              <thead>
                <tr><th>Rejected</th><th>Why it was tempting</th><th>Why not</th></tr>
              </thead>
              <tbody>
                <tr><td>A separate AI API, or UI automation</td><td>Fast to add on top of an existing app.</td><td>Two code paths drift apart. An agent that clicks cannot be validated, permitted or rolled back.</td></tr>
                <tr><td>Undo by inverse operations</td><td>The classic command pattern; low memory.</td><td>Every command needs a correct inverse, and undo can fail. Parametric regeneration makes inverses fragile.</td></tr>
                <tr><td>Event sourcing: replay commands to recover</td><td>A compact log that doubles as history.</td><td>Replay needs bit-identical geometry across versions and platforms, and replaying a long agent session is slow.</td></tr>
                <tr><td>CRDTs</td><td>Real-time merging without a single writer.</td><td>Built for many machines. Structa is one document on one machine, and architectural invariants do not merge field by field.</td></tr>
                <tr><td>Save in place on every change</td><td>Zero loss, like a web app.</td><td>Breaks Save As and revert, and writes constantly into Dropbox and OneDrive folders.</td></tr>
                <tr><td>Locks while an agent works</td><td>Simple to reason about.</td><td>A person would wait for a language model. The person must never be blocked.</td></tr>
                <tr><td>SQL or GraphQL for queries</td><td>Familiar to agents.</td><td>Hard to validate and to bound in cost. A small JSON filter language over indexes is enough.</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Start with the <a href={adr("03-00")}>command system overview</a>, or read how to{" "}
            <Link href="/docs/agents">connect an agent</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
