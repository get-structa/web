/** Copies the generated command schemas from a checkout of the app's repository into data/commands/. */
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.resolve(process.argv[2] ?? "../archi-struct");
const from = path.join(app, "docs", "api", "commands");
const to = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data", "commands");

if (!existsSync(from)) {
  console.error(`No command schemas in ${from}. Pass the path of the app's checkout: npm run sync-commands -- <path>`);
  process.exit(1);
}
// Emptied first, so a command that no longer exists leaves the reference too.
rmSync(to, { recursive: true, force: true });
cpSync(from, to, { recursive: true });
console.log(`${readdirSync(to).filter((f) => f.endsWith(".json")).length} command schemas copied from ${from}`);
