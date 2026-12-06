import { codeToHtml } from "shiki";

/** A code block highlighted at build time. `title` is the small label above it. */
export async function Code({ code, lang = "text", title }: { code: string; lang?: string; title?: string }) {
  const html = await codeToHtml(code.replace(/\n$/, ""), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
  });
  return (
    <figure className="code">
      {title ? <figcaption><span>{title}</span><span>{lang === "text" ? "" : lang}</span></figcaption> : null}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
