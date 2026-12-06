/** The docs' table of contents. A page is `content/docs/<slug>.mdx`, except the generated command reference. */
export type Doc = { slug: string; title: string; description: string };
export type Group = { title: string; pages: Doc[] };

export const DOCS: Group[] = [
  {
    title: "Start",
    pages: [
      { slug: "introduction", title: "Introduction", description: "What Structa is, who it is for, and the five ideas the rest of the docs assume." },
      { slug: "install", title: "Install and build", description: "Get Structa running from the launcher or from source." },
      { slug: "first-model", title: "Your first model", description: "A small house by hand in ten minutes: the window, navigation, tools and typed measurements." },
    ],
  },
  {
    title: "Model",
    pages: [
      { slug: "modeling", title: "Modeling tools", description: "Drawing, push/pull, moving and copying, groups and components, and the keys that drive them." },
      { slug: "building", title: "Building elements", description: "Levels, walls, openings, slabs, roofs, stairs and rooms as objects that stay editable." },
      { slug: "output", title: "Renders and drawings", description: "Scenes, Live mode, final renders, section planes, and drawings to scale." },
      { slug: "imports", title: "Imported models", description: "Bring in glTF, OBJ and SketchUp files without sinking the viewport." },
    ],
  },
  {
    title: "Agents",
    pages: [
      { slug: "agents", title: "Use it with an agent", description: "Connect an MCP client, and how an agent should work: discover, transact, look, commit." },
      { slug: "assistant", title: "The built-in assistant", description: "The chat tab in the app: one instruction, one preview, one undo step." },
      { slug: "scripting", title: "Scripts and headless", description: "structa-cli: scripts, batch files, JSON output, and running in a container." },
      { slug: "safety", title: "Undo, permissions, recovery", description: "What happens when an agent or the app gets it wrong, and how to get back." },
    ],
  },
  {
    title: "Project",
    pages: [
      { slug: "commands", title: "Command reference", description: "Every registered command, generated from the registry's own schema." },
      { slug: "contributing", title: "Contributing", description: "Set up, the rules a change is held to, and how to add a command." },
    ],
  },
];

export const ALL_DOCS: Doc[] = DOCS.flatMap((g) => g.pages);

/** The pages before and after a slug, in reading order. */
export function neighbours(slug: string): { prev?: Doc; next?: Doc } {
  const i = ALL_DOCS.findIndex((d) => d.slug === slug);
  return { prev: ALL_DOCS[i - 1], next: ALL_DOCS[i + 1] };
}
