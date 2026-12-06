/* The static diagrams of the design page, as inline SVG so they follow the
   page's colours in light and dark. Blue marks the person, red the agent. */

function Arrow({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="context-stroke" />
    </marker>
  );
}

/** Three ways in, one registry, one executor, one document. */
export function CommandPaths({ count }: { count: number }) {
  return (
    <div className="diagram">
      <svg viewBox="0 0 960 310" role="img" aria-label="The toolbar, an agent over MCP and a script all send commands to one registry. The executor runs them on one document thread and publishes a new revision.">
        <defs><Arrow id="cp-a" /></defs>

        <rect className="w-person" x="1" y="10" width="232" height="78" />
        <text className="t-strong" x="16" y="38">Person</text>
        <text className="t-muted" x="16" y="58">tools, menus, palette,</text>
        <text className="t-muted" x="16" y="74">measurements box</text>

        <rect className="w-agent" x="1" y="116" width="232" height="78" />
        <text className="t-strong" x="16" y="144">Agent</text>
        <text className="t-muted" x="16" y="164">any MCP client, or the</text>
        <text className="t-muted" x="16" y="180">built-in assistant</text>

        <rect className="box-fill" x="1" y="222" width="232" height="78" />
        <text className="t-strong" x="16" y="250">Script</text>
        <text className="t-muted" x="16" y="270">structa-cli, batch files,</text>
        <text className="t-muted" x="16" y="286">tests, CI</text>

        <path className="ln c-person" d="M233 49 H326 V140 H352" markerEnd="url(#cp-a)" />
        <path className="ln c-agent" d="M233 155 H352" markerEnd="url(#cp-a)" />
        <path className="ln" d="M233 261 H326 V170 H352" markerEnd="url(#cp-a)" />
        <text className="tx-person" x="244" y="41">push_pull</text>
        <text className="tx-agent" x="244" y="147">push_pull</text>
        <text x="244" y="253">push_pull</text>

        <rect className="box" x="354" y="40" width="262" height="230" />
        <text className="t-strong" x="370" y="68">Command registry</text>
        <line className="ln" x1="354" y1="82" x2="616" y2="82" />
        <text x="370" y="108">typed parameters, mm and deg</text>
        <text x="370" y="134">generated JSON Schema</text>
        <text x="370" y="160">validation, hints, ready fixes</text>
        <text x="370" y="186">effects: read, modify,</text>
        <text x="370" y="202">destructive, expensive, external</text>
        <text x="370" y="228">permission policy per actor</text>
        <text className="t-muted" x="370" y="256">{count} commands today</text>

        <path className="ln" d="M616 155 H690" markerEnd="url(#cp-a)" />

        <rect className="box" x="692" y="40" width="267" height="110" />
        <text className="t-strong" x="708" y="68">Executor</text>
        <text x="708" y="92">one document thread</text>
        <text x="708" y="110">runs the command on a draft,</text>
        <text x="708" y="128">commits or drops it</text>

        <path className="ln" d="M826 150 V186" markerEnd="url(#cp-a)" />

        <rect className="f-ink" x="692" y="188" width="267" height="40" />
        <text x="708" y="213" style={{ fill: "var(--paper)" }}>revision r42, immutable</text>
        <rect className="box-fill" x="692" y="236" width="267" height="34" />
        <text className="t-muted" x="708" y="258">action log: who ran what</text>
      </svg>
    </div>
  );
}

/** Two revisions sharing everything except the path to the changed wall. */
export function SharingDiagram() {
  const leaf = (x: number, label: string, cls = "box") => (
    <g>
      <rect className={cls} x={x} y="214" width="92" height="34" />
      <text x={x + 46} y="236" textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <div className="diagram">
      <svg viewBox="0 0 860 300" role="img" aria-label="Revision 42 has a new root, a new entities node and a new copy of wall 7. Levels, materials and every other wall are the same objects revision 41 uses.">
        <text className="t-muted" x="0" y="14">r41, before</text>
        <text className="tx-agent" x="520" y="14">r42, after one wall changed</text>

        <rect className="box" x="150" y="26" width="110" height="34" />
        <text x="205" y="48" textAnchor="middle">root r41</text>
        <rect className="w-agent" x="560" y="26" width="110" height="34" />
        <text x="615" y="48" textAnchor="middle">root r42</text>

        <rect className="box" x="20" y="118" width="110" height="34" />
        <text x="75" y="140" textAnchor="middle">levels</text>
        <rect className="box" x="230" y="118" width="110" height="34" />
        <text x="285" y="140" textAnchor="middle">entities</text>
        <rect className="box" x="700" y="118" width="110" height="34" />
        <text x="755" y="140" textAnchor="middle">materials</text>
        <rect className="w-agent" x="470" y="118" width="110" height="34" />
        <text x="525" y="140" textAnchor="middle">entities′</text>

        <path className="ln" d="M190 60 L80 118 M215 60 L280 118 M245 60 L740 118" />
        <path className="ln c-agent" d="M605 60 L530 118" />
        <path className="ln-muted" d="M580 60 L95 118 M645 60 L760 118" />

        {leaf(120, "wall-6")}
        {leaf(230, "wall-7")}
        {leaf(340, "wall-8")}
        {leaf(470, "wall-7′", "w-agent")}
        <path className="ln" d="M270 152 L170 214 M285 152 L276 214 M300 152 L380 214" />
        <path className="ln c-agent" d="M525 152 L516 214" />
        <path className="ln-muted" d="M500 152 L190 214 M545 152 L410 214" />

        <text className="t-muted" x="0" y="284">solid line: owns</text>
        <text className="t-muted" x="160" y="284">dashed: shared with r41, not copied</text>
        <text className="tx-agent" x="470" y="284">red: the only new objects, O(log n) of them</text>
      </svg>
    </div>
  );
}

/** Where a commit goes on its way to disk, and what a crash can take. */
export function RecoveryDiagram() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 960 290" role="img" aria-label="A commit leaves the document thread, waits in a short queue, is written by the storage thread to a private working copy, and reaches your file only when you save. A crash loses only what is still in the queue.">
        <defs><Arrow id="rc-a" /></defs>

        <text className="t-muted" x="0" y="14">IN MEMORY</text>
        <text className="t-muted" x="430" y="14">APP DATA FOLDER</text>
        <text className="t-muted" x="742" y="14">YOUR FOLDER</text>
        <line className="ln-muted" x1="412" y1="0" x2="412" y2="200" />
        <line className="ln-muted" x1="724" y1="0" x2="724" y2="200" />

        <rect className="box" x="1" y="40" width="170" height="92" />
        <text className="t-strong" x="14" y="66">Document thread</text>
        <text x="14" y="90">commit r42</text>
        <text className="t-muted" x="14" y="108">changed entities</text>
        <text className="t-muted" x="14" y="122">only, not the model</text>

        <path className="ln" d="M171 86 H226" markerEnd="url(#rc-a)" />

        <rect className="w-agent" x="228" y="40" width="156" height="92" />
        <text className="t-strong" x="241" y="66">Queue</text>
        <text x="241" y="90">target: under</text>
        <text x="241" y="106">200 ms of work</text>
        <text className="tx-agent" x="241" y="124">lost in a crash</text>

        <path className="ln" d="M384 86 H438" markerEnd="url(#rc-a)" />

        <rect className="box" x="440" y="40" width="256" height="92" />
        <text className="t-strong" x="453" y="66">work.structa</text>
        <text x="453" y="90">SQLite working copy, WAL</text>
        <text className="t-muted" x="453" y="108">one row per revision,</text>
        <text className="t-muted" x="453" y="122">written by the storage thread</text>

        <path className="ln c-person" d="M696 86 H750" markerEnd="url(#rc-a)" />
        <text className="tx-person" x="703" y="78">Save</text>

        <rect className="w-person" x="752" y="40" width="207" height="92" />
        <text className="t-strong" x="765" y="66">House.structa</text>
        <text x="765" y="90">changes only on Save</text>
        <text className="t-muted" x="765" y="108">written whole, then</text>
        <text className="t-muted" x="765" y="122">swapped in atomically</text>

        <path className="ln" d="M568 132 V168" markerEnd="url(#rc-a)" />
        <text className="t-muted" x="578" y="156">durable watermark</text>
        <rect className="box-fill" x="440" y="170" width="256" height="30" />
        <text x="453" y="190">agent is told: r42 is durable</text>

        <line className="ln" x1="0" y1="226" x2="960" y2="226" />
        <text className="t-strong" x="0" y="254">On the next start</text>
        <text x="170" y="254">session lock is free</text>
        <path className="ln" d="M330 250 H366" markerEnd="url(#rc-a)" />
        <text x="376" y="254">offer: Recover, Discard, Decide later</text>
        <path className="ln" d="M668 250 H704" markerEnd="url(#rc-a)" />
        <text x="714" y="254">opens as unsaved changes</text>
        <text className="t-muted" x="170" y="278">Recovery assigns stored state. It replays no commands and runs no geometry code.</text>
      </svg>
    </div>
  );
}

/** A person's commits landing while an agent's transaction is open. */
export function ParallelDiagram() {
  return (
    <div className="diagram">
      <svg viewBox="0 0 960 250" role="img" aria-label="The agent opens a draft at revision 41. The person commits revisions 42 and 43 meanwhile; each time the agent's draft is rebased onto the new revision. The agent's commit becomes revision 44, one undo step.">
        <defs><Arrow id="pl-a" /></defs>

        <text className="tx-person" x="0" y="34">PERSON</text>
        <text className="t-muted" x="0" y="118">DOCUMENT</text>
        <text className="tx-agent" x="0" y="204">AGENT</text>

        <line className="ln" x1="110" y1="114" x2="940" y2="114" markerEnd="url(#pl-a)" />
        {[
          [150, "r41"],
          [390, "r42"],
          [590, "r43"],
          [830, "r44"],
        ].map(([x, t]) => (
          <g key={t as string}>
            <rect className="f-ink" x={(x as number) - 6} y="108" width="12" height="12" />
            <text x={(x as number) - 12} y="140">{t}</text>
          </g>
        ))}

        <circle className="f-person" cx="390" cy="30" r="6" />
        <text x="404" y="34">move a window</text>
        <path className="ln c-person" d="M390 36 V104" markerEnd="url(#pl-a)" />
        <circle className="f-person" cx="590" cy="30" r="6" />
        <text x="604" y="34">paint a wall</text>
        <path className="ln c-person" d="M590 36 V104" markerEnd="url(#pl-a)" />
        <text className="t-muted" x="404" y="52">commits at once,</text>
        <text className="t-muted" x="404" y="68">never waits for the agent</text>

        <path className="ln c-agent" d="M150 122 V200" />
        <rect className="w-agent" x="150" y="182" width="680" height="36" strokeDasharray="5 4" />
        <text x="164" y="205">draft: create_level, create_walls, create_opening ...</text>
        <path className="ln c-agent" d="M390 182 V124" strokeDasharray="3 3" />
        <path className="ln c-agent" d="M590 182 V124" strokeDasharray="3 3" />
        <text className="tx-agent" x="398" y="170">rebase</text>
        <text className="tx-agent" x="598" y="170">rebase</text>
        <path className="ln c-agent" d="M830 182 V124" markerEnd="url(#pl-a)" />
        <text className="tx-agent" x="840" y="170">commit</text>
        <text className="t-muted" x="164" y="240">A conflict found by a rebase is reported at the agent&apos;s next call, not after 300 steps.</text>
      </svg>
    </div>
  );
}
