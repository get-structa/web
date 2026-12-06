import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPage } from "@/components/DocPage";
import { ALL_DOCS } from "@/lib/docs";

const PAGES = ALL_DOCS.filter((d) => d.slug !== "introduction" && d.slug !== "commands");

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = PAGES.find((d) => d.slug === slug);
  return doc ? { title: doc.title, description: doc.description } : {};
}

export default async function Doc({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!PAGES.some((d) => d.slug === slug)) notFound();
  const { default: Content } = await import(`@/content/docs/${slug}.mdx`);
  return (
    <DocPage slug={slug} source={`site/content/docs/${slug}.mdx`}>
      <Content />
    </DocPage>
  );
}
