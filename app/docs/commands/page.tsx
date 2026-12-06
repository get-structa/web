import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import { CATEGORY_ORDER, commands, summary } from "@/lib/commands";
import { repoFile } from "@/lib/site";

export const metadata: Metadata = {
  title: "Command reference",
  description: "Every registered Structa command with its effects and parameters, generated from the registry's schema.",
};

export default function Commands() {
  const all = commands();
  const cats = CATEGORY_ORDER.filter((c) => all.some((x) => x.category === c));
  return (
    <DocPage slug="commands">
      <p className="label">Reference</p>
      <h1>Command reference</h1>
      <p>
        All {all.length} commands the registry holds today. This page is generated from{" "}
        <a href={repoFile("docs/api/commands.schema.json")}>commands.schema.json</a>, which is itself generated from
        the Rust parameter types, so it is what the toolbar, an agent and <code>structa-cli help</code> see.
      </p>
      <p>
        Lengths are millimetres (<code>_mm</code>), angles are degrees (<code>_deg</code>). A parameter that names an
        entity takes its id, its handle such as <code>wall-7</code>, or its name. Red effect tags mark commands that
        delete, cost a lot, or reach outside the document; an agent needs approval for those by default.
      </p>
      <ul className="cmd-cats">
        {cats.map((c) => (
          <li key={c}>
            <a href={`#${c}`}>{c}</a> <span>{all.filter((x) => x.category === c).length}</span>
          </li>
        ))}
      </ul>
      {cats.map((cat) => (
        <section key={cat}>
          <h2 id={cat} style={{ textTransform: "capitalize" }}>{cat}</h2>
          {all.filter((c) => c.category === cat).map((c) => (
            <details className="cmd" key={c.name} id={c.name}>
              <summary>
                <code>{c.name}</code>
                <span className="sum">{summary(c.description)}</span>
                <span className="fx">{c.effects.map((e) => <i key={e} className={e}>{e}</i>)}</span>
              </summary>
              <div className="body">
                <p>{c.description}</p>
                {c.params.length ? (
                  <table className="params">
                    <tbody>
                      {c.params.map((p) => (
                        <tr key={p.name}>
                          <td>{p.name}{p.required ? <span className="req" title="required"> *</span> : null}</td>
                          <td>{p.type}</td>
                          <td>{p.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No parameters.</p>
                )}
              </div>
            </details>
          ))}
        </section>
      ))}
    </DocPage>
  );
}
