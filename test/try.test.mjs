// The Try page (/try/): the current release's live copy, Vanguard's own code in its test client, in a frame that
// loads when the reader presses Start (scripts/live.mjs, scripts/lib/live.mjs, tryPage in pages-more.mjs,
// src/assets/try.js). A release made before the addon's scripts/live-copy.mjs has no copy, and the site leaves the
// page and its link off. The checks on the built site run after a build, whichever of the two it was.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadConfig } from "../scripts/lib/config.mjs";
import { liveCopy, liveCurrentFile, megabytes } from "../scripts/lib/live.mjs";
import { tryPage } from "../scripts/lib/pages-more.mjs";
import { publishedLocales } from "../scripts/lib/i18n-site.mjs";

const cfg = loadConfig();
const dist = cfg.outDir;
const built = fs.existsSync(path.join(dist, "try", "index.html"));
const LANG_DIRS = publishedLocales(cfg.locales).map((l) => (l.code === "en" ? "" : `${l.code}/`));
const read = (...p) => fs.readFileSync(path.join(dist, ...p), "utf8");
const LIVE = { version: "9.9.9", download: 7_600_000, files: {} };

// A cache folder holding a made-up copy of release `tag`, with two files of the sizes given; returns its config.
function fakeCache(tag, sizes = { "index.html": 10, "worker.js": 20 }) {
  const cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), "site-live-"));
  const dir = path.join(cacheDir, "live", "abc", "out");
  fs.mkdirSync(dir, { recursive: true });
  for (const [f, n] of Object.entries(sizes)) fs.writeFileSync(path.join(dir, f), "x".repeat(n));
  fs.writeFileSync(path.join(dir, "live.json"), JSON.stringify({ version: "9.9.9", scenes: [], files: sizes }));
  fs.writeFileSync(liveCurrentFile({ cacheDir }), JSON.stringify({ tag, commit: "abc", dir }));
  return { cacheDir };
}

test("the Try page says what runs and what is a stand-in, and loads the copy only on Start", () => {
  const p = tryPage(LIVE);
  assert.equal(p.path, "/try/");
  assert.deepEqual(p.scripts, ["/assets/try.js"]);
  assert.match(p.body, /Vanguard 9\.9\.9's own code/);
  assert.match(p.body, /A live copy, not the game: the map, icons and font are stand-ins/);
  assert.match(p.body, /Nothing is saved, and nothing reaches the game/);
  assert.match(p.body, /<a href="\/screenshots\/">the screenshots<\/a>/, "the real captures are one click away");
  assert.match(p.body, /<iframe class="try-frame" [^>]*data-src="\/try\/live\/" hidden>/, "the frame has no src until Start");
  assert.match(p.body, /data-try-start/);
  assert.match(p.body, /About 8 MB to download/);
});

test("a size in megabytes rounds up, and is never under one", () => {
  assert.equal(megabytes(7_600_000), 8);
  assert.equal(megabytes(10), 1);
});

test("the build finds the copy only for the release it was made from", () => {
  const cfgOf = fakeCache("v9.9.9");
  const live = liveCopy(cfgOf, "v9.9.9", "abc");
  assert.equal(live.version, "9.9.9");
  assert.ok(live.download > 0, "the compressed size of the files a visitor downloads");
  assert.equal(liveCopy(cfgOf, "v9.9.8", "abc"), null, "a copy of another release is not served");
  assert.equal(liveCopy(cfgOf, "v9.9.9", "def"), null, "nor one made from another commit under the same tag");
  assert.equal(liveCopy({ cacheDir: fs.mkdtempSync(path.join(os.tmpdir(), "site-live-")) }, "v9.9.9", "abc"), null, "no copy, no page");
});

test("with a copy, every language has the Try page and Screenshots links it; without one, neither", () => {
  for (const dir of LANG_DIRS) {
    assert.equal(fs.existsSync(path.join(dist, dir, "try", "index.html")), built, `/${dir}try/`);
    assert.equal(read(dir, "screenshots", "index.html").includes(`href="/${dir}try/"`), built, `/${dir}screenshots/ links /try/`);
  }
  assert.equal(read("sitemap.xml").includes(`${cfg.siteUrl}/try/</loc>`), built, "the sitemap");
});

test("the copy is the current release's, served beside the page, and only this site may frame it", { skip: !built && "this release has no live copy" }, () => {
  const data = JSON.parse(read("site-data.json"));
  assert.match(read("try", "index.html"), new RegExp(`Vanguard ${data.release.tag.slice(1).replace(/\./g, "\\.")}'s own code`));
  for (const f of ["index.html", "worker.js", "media.js", "page.js", "ui-preview-page.js"]) assert.ok(fs.existsSync(path.join(dist, "try", "live", f)), `/try/live/${f}`);
  assert.match(read("try", "live", "page.js"), /not the game/, "the copy labels itself in its caption");
  const headers = read("_headers");
  assert.match(headers, /\/try\/live\/\*\n {2}! X-Frame-Options\n {2}X-Frame-Options: SAMEORIGIN\n {2}X-Robots-Tag: noindex\n {2}Cache-Control: no-cache\n/);
  assert.ok(headers.indexOf("/try/live/*") > headers.indexOf("X-Frame-Options: DENY"), "after the rule it overrides");
});
