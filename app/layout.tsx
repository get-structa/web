import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { TitleBlock } from "@/components/TitleBlock";
import { asset, site } from "@/lib/site";

export const metadata: Metadata = {
  // The Pages workflow sets SITE_URL to the address Pages serves the site at, base path included,
  // so the Open Graph image below is resolved against it and needs no `asset()`.
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, images: ["/img/og.jpg"], type: "website" },
  twitter: { card: "summary_large_image" },
  icons: { icon: asset("/favicon.svg") },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <p className="prototype-bar">
          <span className="wrap">
            <span className="label">Prototype</span> Structa is a working prototype, not a release: tools are missing and
            things change without notice. The <Link href="/status">status page</Link> says what works today.
          </span>
        </p>
        <Masthead />
        <main id="main">{children}</main>
        <TitleBlock />
      </body>
    </html>
  );
}
