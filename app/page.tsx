import Link from "next/link";
import { Code } from "@/components/Code";
import { Figure } from "@/components/Figure";
import { SessionSim } from "@/components/SessionSim";
import { commands } from "@/lib/commands";
import { repoFile, site } from "@/lib/site";

const TRANSCRIPT = `Instruction 1: 'Lay out the ground floor'
  ok       create_level
  ok       create_walls
  ok       create_walls
  ok       create_opening   (x4)
  ok       create_slab
  ok       create_room      (x2)
  committed 10 commands as one undo step

Instruction 3, with an injected failure: 'Add an upper floor'
  ok       create_level
  ok       create_walls
  REFUSED  create_opening: does not fit along its wall:
           it spans 98400 to 99600 mm, the wall 125 to 7875 mm
  rolled back 2 commands; revision 4 -> 4: unchanged

Query: rooms and their areas
  Living room: 27.69 m2
  Bedroom: 16.19 m2`;

const MCP_CONFIG = `{
  "mcpServers": {
    "structa": {
      "command": "structa-agentd",
      "args": ["--open", "/work/house.structa"]
    }
  }
}`;

const BUILD = `git clone ${site.repo}
cd archi-struct
scripts/setup-dev.sh
cargo run -p structa-app
cargo run -p structa-cli -- help`;

export default function Home() {
  const count = commands().length;
  return (
    <>
      <section className="hero wrap">
        <p className="label">Free architectural modeler · Rust · before 0.1</p>
        <h1>
          One building model. <em className="p">You</em> and <em className="a">an agent</em> draw on it at once.
        </h1>
        <div className="hero-cols">
          <p className="lede">
            Structa is a desktop 3D modeler for architecture. A wall knows it is a wall, a window knows its wall, a room
            knows its area. Every tool is a typed command, so an AI agent edits the model with the operations you use,
            in the same undo history. When either of you breaks something, one undo removes it, and a crash loses
            nothing you committed.
          </p>
          <div>
            <div className="actions">
              <Link className="button primary" href="/design">See how it works</Link>
              <Link className="button" href="/docs">Read the docs</Link>
            </div>
            <p className="note">
              Runs on your machine, on Windows and Linux. <a href={site.repo}>Source on GitHub</a>.
            </p>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Figure
          src="/img/app-inspector.webp"
          width={1600}
          height={1000}
          priority
          fig="1"
          alt="The Structa window with a single-storey house cut open: a model tree of walls, doors and windows on the left, the 3D viewport in the middle with one external wall selected, and the inspector on the right showing its thickness, height, type, material, length, area and volume."
          caption="The desktop app with a 120 m² house modeled from a catalogue plan. The selected wall is an object with a type, a material and quantities, not a set of faces."
        />

        <dl className="facts">
          <div>
            <dt>One set of commands</dt>
            <dd>The toolbar, agents, scripts and tests all go through the same {count} commands, with the same checks.</dd>
          </div>
          <div>
            <dt>Nothing half-done</dt>
            <dd>A change of many steps commits as one, or not at all. A failed agent run leaves the model as it was.</dd>
          </div>
          <div>
            <dt>Restart and carry on</dt>
            <dd>Every commit is written to a private working copy. After a crash, Structa offers the session back.</dd>
          </div>
          <div>
            <dt>Local and native</dt>
            <dd>Modeling, files and path-traced rendering run on your hardware. No account and no upload.</dd>
          </div>
        </dl>
      </div>

      <section className="section wrap" id="commands">
        <p className="section-no label">01 · Commands</p>
        <div className="section-body">
          <h2>An agent does not click. It calls what the toolbar calls.</h2>
          <p className="section-lede">
            In most modelers, AI is a plugin that drives the interface or edits the file behind your back. In Structa
            there is nothing behind the interface except commands: a name, a generated JSON Schema, parameters in
            millimetres, and a structured result. The log below is a real run of an external agent over MCP.
          </p>
          <div className="cols-2" style={{ marginTop: 28 }}>
            <figure className="code">
              <figcaption><span>Agent session, shortened</span><span>MCP</span></figcaption>
              <pre className="wrap">
                <code>
                  {TRANSCRIPT.split("\n").map((l, i) => (
                    <span key={i} className={l.includes("REFUSED") || l.startsWith("           ") ? "t-bad" : /^\S/.test(l) || /committed|rolled back/.test(l) ? "t-head" : "t-ok"}>
                      {l}
                      {"\n"}
                    </span>
                  ))}
                </code>
              </pre>
            </figure>
            <Figure
              src="/img/agent-house.webp"
              width={1600}
              height={1000}
              fig="2"
              alt="The Structa viewport showing a one-storey brick-red house without a roof: external walls with window openings, one partition wall with a door, and a floor slab."
              caption="What that session left in the model. The refused third instruction left no trace."
            />
          </div>
        </div>
      </section>

      <section className="section wrap" id="try">
        <p className="section-no label">02 · Try it</p>
        <div className="section-body">
          <h2>Break it yourself.</h2>
          <p className="section-lede">
            This is a small simulation of the session rules, not the app. Edit as the person while the agent has a
            transaction open, fail one of the agent&apos;s commands, undo, then kill the process and start again.
          </p>
          <div style={{ marginTop: 28 }}>
            <SessionSim />
          </div>
          <p style={{ marginTop: 18 }}>
            <Link href="/design">Why it behaves this way, and what that costs</Link>
          </p>
        </div>
      </section>

      <section className="section wrap" id="inside">
        <p className="section-no label">03 · What is in it</p>
        <div className="section-body stack">
          <div>
            <h2>A modeler first.</h2>
            <p className="section-lede">
              Push/pull modeling with inference and typed measurements, and building elements that stay editable after
              you place them. Structa is before release 0.1; the <Link href="/status">status page</Link> says what is built.
            </p>
          </div>
          <ul className="rows">
            <li><span>Direct modeling</span><span>Lines, rectangles, circles, push/pull, offset, follow-me, solid booleans, move, rotate, scale, groups and components with parameters. Every length can be typed.</span></li>
            <li><span>Building elements</span><span>Levels, walls with layers and automatic joins, doors, windows, slabs, ceilings, roofs, stairs, columns, beams, and rooms that report their area.</span></li>
            <li><span>Agents</span><span>An MCP server, a headless CLI, batches that run as one transaction, dry runs, permissions by effect, and an assistant inside the app.</span></li>
            <li><span>Rendering</span><span>One path tracer on the CPU and the GPU: a Live mode in the viewport and final renders that run in the background while you work.</span></li>
            <li><span>Drawings</span><span>Section planes, plans, elevations and sections to scale, with dimensions and room labels, exported to vector PDF or PNG.</span></li>
            <li><span>Imported models</span><span>glTF, OBJ and SketchUp import with a cost estimate before a heavy model comes in. Originals are never changed.</span></li>
          </ul>
          <Figure
            src="/img/render-bedroom.webp"
            width={2400}
            height={1350}
            fig="3"
            alt="A path-traced interior: a bedroom with a wooden bed, a red patterned rug, a paper pendant lamp and a large window with sunlight falling across the floor and a tree outside."
            caption="A bedroom built through commands and rendered by Structa's own path tracer, with CC0 furniture and textures from Poly Haven."
          />
          <div className="figure-pair">
            <Figure
              src="/img/plan-dimensions.webp"
              width={1400}
              height={1476}
              fig="4"
              alt="A dimensioned floor plan of the house with room names and areas."
              caption="The plan of the house in Fig. 1, with room areas measured from the model's walls."
            />
            <Figure
              src="/img/recovery-offer.webp"
              width={1600}
              height={1000}
              fig="5"
              alt="The Structa window after a crash, showing a dialog titled Recover unsaved work with the buttons Recover, Discard and Decide later."
              caption="After the process was killed mid-session: the next start offers the work back."
            />
          </div>
        </div>
      </section>

      <section className="section wrap" id="open">
        <p className="section-no label">04 · Source available</p>
        <div className="section-body">
          <h2>The reasoning is in the repository, not only the code.</h2>
          <p className="section-lede">
            Every decision that is hard to change has a record: the context, what was chosen, what was rejected and
            why, and when to revisit it. If you disagree with one, you can see exactly what you are arguing with.
          </p>
          <div className="cols-2" style={{ marginTop: 28 }}>
            <ul className="rows">
              <li><a href={repoFile("docs/adr")}>Decision records</a><span>More than fifty, in five areas: foundation, geometry, commands and AI, rendering, assets.</span></li>
              <li><Link href="/docs/commands">Command reference</Link><span>{count} commands with schemas generated from the Rust types.</span></li>
              <li><a href={repoFile("docs/dev/rules.md")}>Review rules</a><span>The checklist every change is held to, with the source of each rule.</span></li>
              <li><a href={repoFile("docs/plan")}>Plan and log</a><span>Milestones, risks, and a dated log of every change of plan.</span></li>
              <li><Link href="/docs/contributing">Contributing</Link><span>Set up, build, test, and how a command is added.</span></li>
            </ul>
            <Code code={BUILD} lang="bash" title="Build from source" />
          </div>
          {site.license ? (
            <p className="notice" style={{ marginTop: 28 }}>
              Structa is free to use, study, change and share for any non-commercial purpose: learning, personal
              work, teaching and research. Selling it, or a product built from it, is not allowed. The terms are{" "}
              <a href={repoFile("LICENSE")}>{site.license}</a>.
            </p>
          ) : (
            <p className="notice" style={{ marginTop: 28 }}>
              The repository is not public yet and the licence has not been chosen. Until then the GitHub links on this
              site open only for people with access.
            </p>
          )}
        </div>
      </section>

      <section className="section wrap" id="agents">
        <p className="section-no label">05 · Connect an agent</p>
        <div className="section-body">
          <h2>Six lines of configuration.</h2>
          <div className="cols-2">
            <div>
              <p className="section-lede">
                Any MCP client that can launch a stdio server can work on a project. The agent reads the command list,
                looks at the model with <code>capture_view</code>, and wraps each instruction in a transaction.
              </p>
              <ul className="rows" style={{ marginTop: 20 }}>
                <li><Link href="/docs/agents">Use Structa with an agent</Link><span>MCP setup, transactions, permissions.</span></li>
                <li><Link href="/docs/scripting">Scripts and the headless CLI</Link><span>Batch files, JSON output, containers.</span></li>
                <li><Link href="/docs/assistant">The built-in assistant</Link><span>A chat tab that previews before it commits.</span></li>
              </ul>
            </div>
            <Code code={MCP_CONFIG} lang="json" title="MCP client configuration" />
          </div>
        </div>
      </section>

      <section className="section wrap" id="download">
        <p className="section-no label">06 · Download</p>
        <div className="section-body">
          <h2>Install the launcher once.</h2>
          <p className="section-lede">
            The launcher checks for a newer Structa each time it starts, downloads and verifies it in the background,
            then opens the app.
          </p>
          <div className="platforms" style={{ marginTop: 24 }}>
            <a className="platform" href={`${site.repo}/releases/latest/download/structa-launcher-windows-x64.exe`}>
              <span className="p-name">Windows</span>
              <span className="p-meta">64-bit, Windows 11</span>
              <span className="p-file">structa-launcher-windows-x64.exe</span>
            </a>
            <a className="platform" href={`${site.repo}/releases/latest/download/structa-launcher-linux-x64`}>
              <span className="p-name">Linux</span>
              <span className="p-meta">64-bit, x86-64</span>
              <span className="p-file">structa-launcher-linux-x64</span>
            </a>
            <Link className="platform" href="/docs/install">
              <span className="p-name">From source</span>
              <span className="p-meta">Rust and a GPU with Vulkan or DirectX 12</span>
              <span className="p-file">cargo run -p structa-app</span>
            </Link>
          </div>
          {site.released ? null : (
            <p className="notice" style={{ marginTop: 20 }}>
              No release has been published yet, so the two launcher links do not work until the first one is out.
              Building from source works today.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
