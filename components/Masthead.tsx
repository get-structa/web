"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const LINKS = [
  { href: "/design", label: "How it works" },
  { href: "/docs", label: "Docs" },
  { href: "/docs/commands", label: "Commands" },
  { href: "/status", label: "Status" },
];

/** The top bar: wordmark and the four sections of the site. */
export function Masthead() {
  const path = usePathname();
  const current = LINKS.filter((l) => path === l.href || path.startsWith(`${l.href}/`)).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link className="wordmark" href="/">
          Structa<span>.</span>
        </Link>
        <nav aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current === l ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <a className="ext" href={site.repo}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}
