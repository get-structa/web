import type { Metadata } from "next";
import Link from "next/link";
import { commands } from "@/lib/commands";
import { repoFile, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Status",
  description: "What is built in Structa today, what is still open before release 0.1, and what is not planned.",
};

const MILESTONES: [string, string, string, "built" | "open"][] = [
  ["M1", "Command core and project file", "Commands, transactions, undo, the .structa file, and recovery of a killed process.", "built"],
  ["M2", "Viewport and modeling", "Geometry kernel, the desktop window, inference, and the drawing, push/pull, move, rotate and scale tools.", "built"],
  ["M3", "Building elements", "Levels, walls with joins, doors, windows, slabs, roofs, stairs, columns, beams, rooms and queries.", "built"],
  ["M4", "Agent access", "The MCP server, agent transactions with rollback, batches, dry runs, and the built-in assistant.", "built"],
  ["M5", "Assets, materials, profiler", "Textured materials, glTF, OBJ and SketchUp import with cost estimates, lighter representations, performance statistics.", "built"],
  ["M6", "Scenes and rendering", "Saved scenes, one path tracer on CPU and GPU, Live mode, background final renders, drawings to PDF.", "built"],
  ["M7", "Hardening and release", "Long-running stability tests, undo across a crash, installers, code signing, and release 0.1.", "open"],
];

export default function Status() {
  const count = commands().length;
  return (
    <>
      <div className="wrap pagehead">
        <p className="label">Status</p>
        <h1>Before 0.1, and honest about it.</h1>
        <p className="lede">
          Structa is developed in milestones. Each one ends with a demo that runs as an automated script, so
          &quot;done&quot; means the same thing every time. &quot;Built&quot; below means the code and its tests exist
          in the repository. It does not mean polished, and nothing has been released yet.
        </p>
      </div>

      <section className="section wrap">
        <p className="section-no label">01 · Milestones</p>
        <div className="section-body">
          <h2>Six of seven have their core in place.</h2>
          <ol className="milestones">
            {MILESTONES.map(([m, t, d, s]) => (
              <li key={m} className={s}>
                <span className="m">{m}</span>
                <span className="t">{t}</span>
                <span className="d">{d}</span>
                <span className="s">{s === "built" ? "Built" : "Ahead"}</span>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 18 }}>
            The <a href={repoFile("docs/plan/03-milestones.md")}>milestone plan</a>, the{" "}
            <a href={repoFile("docs/plan/06-gap-plan.md")}>current task lanes</a> and the{" "}
            <a href={repoFile("docs/plan/log.md")}>plan log</a> are the source for this page.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <p className="section-no label">02 · Known gaps</p>
        <div className="section-body">
          <h2>What does not work yet.</h2>
          <ul className="rows">
            <li><span>No release</span><span>There is no installer to download. Build from source. {site.license ? "" : "The repository is not public yet and has no licence file."}</span></li>
            <li><span>Agents and the open app</span><span>An external agent works on its own headless session through <code>structa-agentd</code>. Attaching one to the project open in the desktop app is designed, not built. The built-in assistant covers that case.</span></li>
            <li><span>Undo after a crash</span><span>A recovered session has all its committed work and an empty undo history.</span></li>
            <li><span>Rebase cost</span><span>An open agent transaction is replayed on every human commit. The cheaper diff path waits for measurements that justify it.</span></li>
            <li><span>Windows and macOS</span><span>The launcher and the release task are verified on Linux only. macOS builds and passes tests; it has no installer.</span></li>
            <li><span>Not in 0.1</span><span>IFC, DXF and DWG, multi-user editing, plugins, sandboxed scripting, structural grids.</span></li>
          </ul>
        </div>
      </section>

      <section className="section wrap">
        <p className="section-no label">03 · Numbers</p>
        <div className="section-body">
          <h2>What you can check yourself.</h2>
          <ul className="rows">
            <li><Link href="/docs/commands">{count} commands</Link><span>Each with a generated schema and a registry test.</span></li>
            <li><a href={repoFile("docs/adr")}>Decision records</a><span>Every one states its status, the alternatives rejected and when to revisit.</span></li>
            <li><a href={repoFile("docs/dev/README.md")}>Verification notes</a><span>The developer guide marks each setup step and claim as verified or not verified.</span></li>
            <li><a href={repoFile("docs/api/CHANGES.md")}>Command change log</a><span>Every change to the command surface, dated.</span></li>
          </ul>
        </div>
      </section>
    </>
  );
}
