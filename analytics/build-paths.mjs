import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = new URL("paths.json", import.meta.url);
const paths = ["atlas/index.html"];
for (const locale of ["vi", "en"]) {
  const dir = join(root, locale);
  for (const name of readdirSync(dir, { recursive: true })) {
    if (!name.endsWith(".html") || name.includes("Not_included")) continue;
    const html = readFileSync(join(dir, name), "utf8");
    if (html.includes("assets/site-shell.js") && !/http-equiv=["']refresh/i.test(html))
      paths.push(locale + "/" + name.split(sep).join("/"));
  }
}
const result = JSON.stringify(paths.sort().map(path => "/Hub-for-Exploration-Opportunities/" + path), null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(manifest, "utf8").replaceAll("\r\n", "\n") !== result)
    throw new Error("Run node analytics/build-paths.mjs and redeploy heo-analytics.");
} else writeFileSync(manifest, result);
