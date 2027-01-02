import assert from "node:assert/strict";
import worker from "./worker.js";
import paths from "./paths.json" with { type: "json" };
const origin = "https://thithilia.github.io";
const writes = [];
const env = { SITE_ORIGIN: origin, DB: { prepare: () => ({
  bind: (day, path) => ({ run: () => writes.push(path) })
}) } };
async function collect(path, headers = {}) {
  const request = new Request("https://worker.test/collect", {
    method: "POST", headers: { Origin: origin, ...headers }, body: JSON.stringify({ path })
  });
  return (await worker.fetch(request, env)).status;
}
for (const path of paths) assert.equal(await collect(path), 204);
assert.deepEqual(writes, paths);
for (const locale of ["vi", "en"]) {
  for (const page of ["index", "news", "heosphere", "fields/satellite-technology"]) {
    assert(paths.includes("/Hub-for-Exploration-Opportunities/" + locale + "/" + page + ".html"));
  }
}
assert.equal(await collect("/Space-Verse/vi/index.html"), 400);
assert.equal(await collect(paths[0] + "?test=1"), 400);
assert.equal(await collect(paths[0], { Origin: "https://example.org" }), 403);
for (const headers of [{DNT:"1"}, {"Sec-GPC":"1"}, {"User-Agent":"HeadlessChrome"}])
  assert.equal(await collect(paths[0], headers), 204);
assert.deepEqual(writes, paths);
console.log(paths.length, "page paths passed, invalid paths rejected, privacy and bot exclusions passed");
