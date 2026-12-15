import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { Code } from "@/components/Code";
import { Figure } from "@/components/Figure";
import { withRepo } from "@/lib/site";

type CodeChild = ReactElement<{ className?: string; children?: string }>;

/** How MDX elements render in the docs: highlighted code, scrollable tables, client-side links. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: ({ children }: { children?: CodeChild }) => {
      const lang = children?.props.className?.replace("language-", "") ?? "text";
      return <Code code={withRepo(String(children?.props.children ?? ""))} lang={lang} />;
    },
    table: (props: ComponentPropsWithoutRef<"table">) => (
      <div className="table-wrap"><table {...props} /></div>
    ),
    a: ({ href = "", ...rest }: ComponentPropsWithoutRef<"a">) =>
      href.startsWith("/") ? <Link href={href} {...rest} /> : <a href={withRepo(href)} {...rest} />,
    Figure,
    ...components,
  };
}
