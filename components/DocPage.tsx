import Link from "next/link";
import type { ReactNode } from "react";
import { neighbours } from "@/lib/docs";
import { site } from "@/lib/site";

const href = (slug: string) => (slug === "introduction" ? "/docs" : `/docs/${slug}`);

/** The frame of one docs page: the content, then previous and next. */
export function DocPage({ slug, source, children }: { slug: string; source?: string; children: ReactNode }) {
  const { prev, next } = neighbours(slug);
  return (
    <article className="prose">
      {children}
      <nav className="pager" aria-label="Previous and next page">
        {prev ? (
          <Link href={href(prev.slug)}><span className="label">Previous</span><b>{prev.title}</b></Link>
        ) : <span />}
        {next ? (
          <Link href={href(next.slug)}><span className="label">Next</span><b>{next.title}</b></Link>
        ) : <span />}
      </nav>
      {source ? <p className="edit"><a href={`${site.webRepo}/blob/main/${source}`}>Edit this page on GitHub</a></p> : null}
    </article>
  );
}
