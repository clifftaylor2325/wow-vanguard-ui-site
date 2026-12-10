// The desktop and mobile changes of 2026-10-28: content pages that stay open on a phone, the
// smaller screenshot copies, the Settings tags beside their caption and the drawer's Close
// button. Run after a build.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig } from "../scripts/lib/config.mjs";
import { SHOT_GROUPS, COMPARE } from "../scripts/lib/shots-content.mjs";
import { SMALL_SHOT_W } from "../scripts/lib/html.mjs";
import { publishedLocales } from "../scripts/lib/i18n-site.mjs";

const cfg = loadConfig();
const dist = cfg.outDir;
const SHOTS = fileURLToPath(new URL("../src/assets/shots/", import.meta.url));
const html = (p) => fs.readFileSync(path.join(dist, p, "index.html"), "utf8");
const LANG_DIRS = publishedLocales(cfg.locales).map((l) => (l.code === "en" ? "" : `${l.code}/`));
const ALL_SHOTS = SHOT_GROUPS.flatMap((g) => g.shots);

// A WebP file's width, from its VP8, VP8L or VP8X header.
function webpWidth(file) {
  const b = fs.readFileSync(file);
  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8 ") return b.readUInt16LE(26) & 0x3fff;
  if (kind === "VP8L") return 1 + (((b[22] & 0x3f) << 8) | b[21]);
  return 1 + b.readUIntLE(24, 3);
}

test("every screenshot wider than the small size has a small copy of that width, and no copy is left over", () => {
  for (const s of ALL_SHOTS.filter((x) => x.w > SMALL_SHOT_W)) {
    const small = path.join(SHOTS, `${s.file}-${SMALL_SHOT_W}w.webp`);
    assert.ok(fs.existsSync(small), `${s.file} has no ${SMALL_SHOT_W}w copy`);
    assert.equal(webpWidth(small), SMALL_SHOT_W, `${s.file}-${SMALL_SHOT_W}w.webp`);
  }
  const listed = new Set(ALL_SHOTS.map((s) => s.file));
  for (const f of fs.readdirSync(SHOTS).filter((x) => x.endsWith(`-${SMALL_SHOT_W}w.webp`))) {
    assert.ok(listed.has(f.slice(0, -`-${SMALL_SHOT_W}w.webp`.length)), `${f} belongs to no listed screenshot`);
  }
});

test("each srcset on the site names files that ship", () => {
  for (const p of ["", "screenshots", "features", "de/screenshots"]) {
    for (const [, set] of html(p).matchAll(/srcset="([^"]+)"/g)) {
      for (const url of set.split(",").map((x) => x.trim().split(/\s+/)[0])) assert.ok(fs.existsSync(path.join(dist, url)), `/${p}: ${url}`);
    }
  }
});

test("Home, Install, Getting started and Screenshots keep their sections open on a phone; reference pages fold", () => {
  const stay = (p) => (html(p).match(/<details[^>]*data-stay-open/g) || []).length;
  for (const d of LANG_DIRS) {
    const home = html(d);
    assert.ok(home.includes('id="mock-h"') && home.includes('id="roles-h"'), `/${d}: the default layout's screenshot and the role picker`);
    assert.equal(stay(d), COMPARE ? 3 : 2, `/${d}: Home's open sections`);
    assert.equal(stay(`${d}install`), 2, `/${d}install: the two ways to install`);
    assert.ok(stay(`${d}start`) >= 4, `/${d}start: the steps`);
    assert.equal(stay(`${d}screenshots`), SHOT_GROUPS.length + 1, `/${d}screenshots: the look flip-book and every group`);
    for (const p of ["commands", "settings", "help", "features", "changelog", "credits"]) assert.equal(stay(`${d}${p}`), 0, `/${d}${p}`);
  }
});

test("Settings shows a setting's reload tag beside its caption, in three columns", () => {
  const settings = html("settings");
  assert.match(settings, /<th scope="row" class="opt-cap">[^<]*<span class="badge reload"/);
  const head = settings.match(/<table class="opt-table"[^>]*><thead><tr>([\s\S]*?)<\/tr><\/thead>/)[1];
  assert.equal((head.match(/<th scope="col">/g) || []).length, 3);
});

test("the menu drawer has its own Close button in every language", () => {
  for (const d of LANG_DIRS) assert.match(html(d), /<nav class="nav sidebar"[^>]*><button class="nav-close" type="button">[^<]+<\/button>/, `/${d}`);
});

// The local preview server keeps to dist/: a sibling folder named like it, a ../ path and a bad escape are refused.
test("serve.mjs answers only for files inside the folder it serves", async () => {
  const { resolveInside } = await import("../scripts/serve.mjs");
  const root = path.resolve("/srv/dist");
  assert.equal(resolveInside(root, "/install/"), path.join(root, "install"));
  assert.equal(resolveInside(root, "/"), root);
  assert.equal(resolveInside(root, "/..%2fdist-secret/key.txt"), 403, "a sibling folder whose name starts with dist");
  assert.equal(resolveInside(root, "/..%2f..%2fetc/passwd"), 403);
  assert.equal(resolveInside(root, "/%E0%A4%A"), 400, "a bad escape is a 400, not a crash");
});

// Without these the local preview served .webp, .md and .xml files as downloads.
test("serve.mjs gives images, Markdown copies and XML their types", async () => {
  const { serve } = await import("../scripts/serve.mjs");
  const server = await serve(dist);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const types = {};
    for (const file of ["assets/crest.webp", "llms.txt", "sitemap.xml", "index.md"]) {
      const res = await fetch(`${base}/${file}`);
      types[file] = res.status === 200 ? res.headers.get("content-type") : "";
    }
    assert.equal(types["assets/crest.webp"], "image/webp");
    assert.ok(types["index.md"].startsWith("text/markdown"), types["index.md"]);
    assert.ok(types["sitemap.xml"].startsWith("application/xml"), types["sitemap.xml"]);
    assert.ok(types["llms.txt"].startsWith("text/plain"), types["llms.txt"]);
  } finally {
    server.close();
  }
});

// A caption that names a chat command names the one that does what the picture shows.
test("the party frames caption names /vg preview party, the command that shows them", () => {
  const caption = SHOT_GROUPS.flatMap((g) => g.shots).find((s) => s.file === "20-party-preview").caption;
  assert.ok(caption.includes("/vg preview party)"), caption);
});
