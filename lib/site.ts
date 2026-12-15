/** The repository the docs' hand-written links name; `withRepo` points them at `site.repo`. */
const CANONICAL_REPO = "rafalfigura/archi-struct";

/** Facts about the project that several pages repeat. Change them here. */
export const site = {
  name: "Structa",
  tagline: "Architectural 3D modeling that a person and an agent can drive at once.",
  description:
    "Structa is a free desktop 3D modeler for architecture, written in Rust. Walls, levels and rooms are real objects, and every tool is a typed command, so a person and an AI agent work on the same model with the same undo history.",
  /**
   * The repository. In the GitHub Pages build it is the repository the
   * workflow runs in, so the links follow the repository when it moves.
   */
  repo: `https://github.com/${process.env.NEXT_PUBLIC_REPOSITORY || CANONICAL_REPO}`,
  /** The licence of the repository's LICENSE file, as people read it. */
  license: "the PolyForm Noncommercial License 1.0.0" as string | null,
  /** Set to true once a release has launcher assets. */
  released: false,
};

/** A link to a file or folder in the repository's main branch. */
export function repoFile(path: string): string {
  const kind = /\.[a-z0-9]+$/i.test(path) ? "blob" : "tree";
  return `${site.repo}/${kind}/main/${path}`;
}

/** A link to an architecture decision record by its number, such as "03-04". */
export function adr(id: string): string {
  return repoFile(`docs/adr/${ADR_FILES[id]}`);
}

const ADR_FILES: Record<string, string> = {
  "01-01": "01-01-application-architecture-and-workspace.md",
  "01-03": "01-03-native-project-file-format.md",
  "01-04": "01-04-autosave-and-crash-recovery.md",
  "01-07": "01-07-code-practices-and-hexagonal-architecture.md",
  "01-08": "01-08-launcher-and-updates.md",
  "01-09": "01-09-modeling-interaction-model.md",
  "02-06": "02-06-parametric-elements-and-dependency-graph.md",
  "03-00": "03-00-command-system-overview.md",
  "03-01": "03-01-unified-command-model.md",
  "03-02": "03-02-schema-generation.md",
  "03-03": "03-03-agent-protocol.md",
  "03-04": "03-04-transactions-undo-rollback.md",
  "03-05": "03-05-revisions-concurrency-action-log.md",
  "03-07": "03-07-permissions.md",
  "03-08": "03-08-cancellation-and-jobs.md",
  "03-09": "03-09-agent-orchestration-rust-vs-python.md",
  "03-10": "03-10-durable-commits-and-storage-failure.md",
  "04-11": "04-11-ai-visualisation.md",
  "04-12": "04-12-drawings.md",
  "05-03": "05-03-import-cost-estimation-and-verdicts.md",
};

/** Rewrites links to the canonical repository in hand-written docs to `site.repo`. */
export function withRepo(text: string): string {
  return text.replaceAll(`https://github.com/${CANONICAL_REPO}`, site.repo);
}

/** The URL of a file in `public/`, under the base path the site is served from. */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
