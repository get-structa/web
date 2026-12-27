import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/* Reads the command schemas in data/commands/<name>.json, a copy of docs/api/commands/ in the
   app's repository (scripts/sync-commands.mjs), so the reference is the registry's own description. */

export type Param = { name: string; type: string; required: boolean; description: string };
export type Command = { name: string; category: string; effects: string[]; description: string; params: Param[] };

type Schema = {
  type?: string | string[];
  $ref?: string;
  items?: Schema;
  enum?: unknown[];
  anyOf?: Schema[];
  oneOf?: Schema[];
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  $defs?: Record<string, Schema>;
};

function typeOf(s: Schema, defs: Record<string, Schema>, depth = 0): string {
  if (s.$ref) {
    const name = s.$ref.split("/").pop() ?? "";
    const target = defs[name];
    if (target && depth < 2 && !target.properties && !target.oneOf && !target.anyOf) return typeOf(target, defs, depth + 1) === "string" ? name : typeOf(target, defs, depth + 1);
    return name;
  }
  const alts = s.anyOf ?? s.oneOf;
  if (alts) {
    const parts = [...new Set(alts.map((a) => typeOf(a, defs, depth + 1)))];
    const some = parts.filter((p) => p !== "null");
    return some.length > 3 ? "one of several" : some.join(" | ") + (parts.includes("null") ? "?" : "");
  }
  if (s.enum) return s.enum.length > 4 ? "enum" : s.enum.map((e) => JSON.stringify(e)).join(" | ");
  if (Array.isArray(s.type)) {
    const some = s.type.filter((t) => t !== "null");
    return some.join(" | ") + (s.type.includes("null") ? "?" : "");
  }
  if (s.type === "array") return `${s.items ? typeOf(s.items, defs, depth + 1) : "any"}[]`;
  return s.type ?? "any";
}

let cache: Command[] | null = null;

/** Every registered command, sorted by name. */
export function commands(): Command[] {
  if (cache) return cache;
  const dir = path.join(process.cwd(), "data", "commands");
  const raw = readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map(
      (f) =>
        JSON.parse(readFileSync(path.join(dir, f), "utf8")) as {
          name: string;
          category: string;
          effects: string[];
          description: string;
          params_schema: Schema;
        },
    );
  cache = raw
    .map((c) => {
      const defs = c.params_schema.$defs ?? {};
      const required = new Set(c.params_schema.required ?? []);
      const params = Object.entries(c.params_schema.properties ?? {}).map(([name, s]) => ({
        name,
        type: typeOf(s, defs),
        required: required.has(name),
        description: (s.description ?? (s.$ref ? defs[s.$ref.split("/").pop() ?? ""]?.description : "") ?? "").replace(/\s*\n\s*/g, " "),
      }));
      params.sort((a, b) => Number(b.required) - Number(a.required));
      return { name: c.name, category: c.category, effects: c.effects, description: c.description, params };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}

/** The first sentence of a command's description. */
export function summary(description: string): string {
  const flat = description.replace(/\s*\n\s*/g, " ");
  const end = flat.search(/[.:;](\s|$)/);
  return end > 0 ? flat.slice(0, end + 1).replace(/[:;]$/, ".") : flat;
}

export const CATEGORY_ORDER = ["geometry", "architecture", "material", "view", "render", "query", "history", "file", "performance", "project", "interface"];
