import Link from "next/link";
import { repoFile, site } from "@/lib/site";

/** The footer, laid out like the title block of a drawing sheet. */
export function TitleBlock() {
  return (
    <footer className="titleblock">
      <div className="wrap titleblock-grid">
        <div>
          <span className="tb-name">Structa</span>
          <p>
            An architectural 3D modeler written in Rust. Before release 0.1.{" "}
            {site.license ? `Free for non-commercial use under ${site.license}.` : "The licence is announced when the repository opens."}
          </p>
        </div>
        <div>
          <span className="tb-label">Site</span>
          <ul>
            <li><Link href="/design">How it works</Link></li>
            <li><Link href="/docs">Docs</Link></li>
            <li><Link href="/docs/commands">Command reference</Link></li>
            <li><Link href="/status">Status</Link></li>
          </ul>
        </div>
        <div>
          <span className="tb-label">Project</span>
          <ul>
            <li><a href={site.repo}>Source</a></li>
            <li><a href={repoFile("docs/adr")}>Decision records</a></li>
            <li><a href={repoFile("docs/plan")}>Plan</a></li>
            <li><Link href="/docs/contributing">Contributing</Link></li>
          </ul>
        </div>
        <div>
          <span className="tb-label">Get it</span>
          <ul>
            <li><Link href="/#download">Download</Link></li>
            <li><Link href="/docs/install">Build from source</Link></li>
            <li><a href={`${site.repo}/releases`}>Releases</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
