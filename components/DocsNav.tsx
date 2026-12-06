"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS } from "@/lib/docs";

/** The docs sidebar. On a narrow screen it folds into one disclosure. */
export function DocsNav() {
  const path = usePathname();
  const slug = path === "/docs" ? "introduction" : path.replace("/docs/", "");
  const body = DOCS.map((g) => (
    <div key={g.title}>
      <h2>{g.title}</h2>
      <ul>
        {g.pages.map((p) => (
          <li key={p.slug}>
            <Link href={p.slug === "introduction" ? "/docs" : `/docs/${p.slug}`} aria-current={p.slug === slug ? "page" : undefined}>
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ));
  return (
    <nav className="docs-nav" aria-label="Docs">
      <details className="docs-nav-fold" open>
        <summary>All pages</summary>
        {body}
      </details>
    </nav>
  );
}
