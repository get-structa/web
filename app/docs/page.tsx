import type { Metadata } from "next";
import { DocPage } from "@/components/DocPage";
import Introduction from "@/content/docs/introduction.mdx";
import { ALL_DOCS } from "@/lib/docs";

export const metadata: Metadata = { title: "Docs", description: ALL_DOCS[0].description };

export default function DocsHome() {
  return (
    <DocPage slug="introduction" source="site/content/docs/introduction.mdx">
      <Introduction />
    </DocPage>
  );
}
