// The 1.0 showcase pieces (2026-12-10): the HUD tour on Home, the "New in" line under the hero,
// the sidebar's colour picker and the link-preview cards. Run after a build.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig } from "../scripts/lib/config.mjs";
import { CARDS, THEME_CARD, LOOK_SHOTS, shotByFile } from "../scripts/lib/shots-content.mjs";
import { CLASS_COLORS, readableAccent } from "../scripts/lib/html.mjs";
import { publishedLocales, EN } from "../scripts/lib/i18n-site.mjs";
import { AREAS } from "../scripts/lib/model.mjs";
import { RELEASE_NOTES } from "../scripts/lib/changelog-content.mjs";
import { ROLES } from "../scripts/lib/roles-content.mjs";

const cfg = loadConfig();
const dist = cfg.outDir;
const CARD_DIR = fileURLToPath(new URL("../src/assets/cards/", import.meta.url));
const html = (p) => fs.readFileSync(path.join(dist, p, "index.html"), "utf8");
const data = JSON.parse(fs.readFileSync(path.join(dist, "site-data.json"), "utf8"));
const LANG_DIRS = publishedLocales(cfg.locales).map((l) => (l.code === "en" ? "" : `${l.code}/`));
const HUD = shotByFile("01-hud-overview");

// A JPEG's width and height, from its first start-of-frame marker.
function jpegSize(file) {
  const b = fs.readFileSync(file);
  for (let i = 2; i < b.length; ) {
    const marker = b[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

test("every pin on the HUD shot names a module and sits inside the picture", () => {
  assert.ok(HUD.pins?.length, "the HUD shot has pins");
  const modules = new Set(AREAS.flatMap(([, keys]) => keys));
  for (const [key, x, y] of HUD.pins) {
    assert.ok(modules.has(key), `${key} is a module`);
    assert.ok(x > 0 && x < 100 && y > 0 && y < 100, `${key} at ${x}, ${y}`);
  }
});

test("Home's tour has a mark per pin, in every language, each linking to its module's card", () => {
  const released = HUD.pins.filter(([key]) => data.modules.some((m) => m.key === key && m.inRelease));
  for (const dir of LANG_DIRS) {
    const page = html(dir);
    const marks = [...page.matchAll(/<a class="pin" href="([^"]+)"[^>]* aria-label="[^"]+">/g)].map((m) => m[1]);
    assert.equal(marks.length, released.length, `/${dir}: one mark per released pin`);
    for (const href of marks) {
      const [area, id] = href.split("#");
      assert.match(area, new RegExp(`^/${dir}features/[a-z-]+/$`), `/${dir}: ${href} goes to an area page`);
      assert.ok(html(area.slice(1)).includes(`id="${id}"`), `${href}: the card is on that page`);
    }
    assert.equal((page.match(/<ol class="tour-list">/g) || []).length, 1, `/${dir}: the list for phones`);
  }
});

test("the hero's New in line names the current release's first changelog labels", () => {
  const own = RELEASE_NOTES[data.release.tag];
  const page = html("");
  if (!own?.groups) return assert.ok(!page.includes('class="hero-new"'), "no line without labels");
  const labels = own.groups.flatMap((g) => g.items.map((i) => i.label)).filter(Boolean).slice(0, 3);
  const line = page.match(/<p class="hero-new">[\s\S]*?<\/p>/)?.[0] || "";
  for (const l of labels) assert.ok(line.includes(EN.p(l).replace(/&/g, "&amp;")), `the line names ${l}`);
});

test("the colour picker offers Vanguard's accents and the class colours, readable as link text", () => {
  const theme = fs.readFileSync(path.join(dist, "assets/theme.css"), "utf8");
  const bg = theme.match(/--raised: (#[0-9a-f]{6})/i)[1];
  const presets = [...theme.matchAll(/--accent-(\w+): (#[0-9a-f]{6})/gi)];
  for (const dir of LANG_DIRS) {
    const pick = html(dir).match(/<details class="accent-pick"[\s\S]*?<\/details>/)?.[0] || "";
    const swatches = [...pick.matchAll(/data-accent="(#[0-9a-f]{6})"/g)];
    assert.equal(swatches.length, presets.length + CLASS_COLORS.length, `/${dir}: a swatch per accent and class`);
  }
  // Each colour as the site uses it reads at 4.5:1 on the lightest surface it is text on, and only a dark one is changed.
  const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const hex of [...presets.map((p) => p[2]), ...CLASS_COLORS.map(([, h]) => h)]) {
    const used = readableAccent(hex, bg);
    assert.ok((lum(used) + 0.05) / (lum(bg) + 0.05) >= 4.5, `${hex} as ${used}`);
  }
  assert.equal(readableAccent("#d9a441", bg), "#d9a441", "brass stays itself");
  assert.notEqual(readableAccent("#0070dd", bg), "#0070dd", "Shaman blue is lifted for text");
});

test("each page in CARDS links its own preview picture, in every language; the rest keep the crest", () => {
  for (const dir of LANG_DIRS) {
    for (const [p, name] of Object.entries(CARDS)) {
      assert.ok(html(`${dir}${p.slice(1)}`).includes(`/assets/cards/${name}.jpg">`), `/${dir}${p.slice(1)}: ${name}`);
    }
    assert.ok(html(`${dir}help/`).includes("/assets/og-image.png"), `/${dir}help/ keeps the crest picture`);
  }
});

test("every card is a 1200 × 630 JPEG from a current shot, and none is left over", () => {
  const names = new Set(Object.values(CARDS));
  for (const name of names) {
    const file = path.join(CARD_DIR, `${name}.jpg`);
    assert.ok(fs.existsSync(file), `${name}.jpg (npm run cards)`);
    assert.deepEqual(jpegSize(file), [1200, 630], name);
    assert.ok(fs.statSync(file).size < 300 * 1024, `${name}.jpg is small enough for a link preview`);
    for (const shot of name === "themes" ? THEME_CARD : [name]) assert.ok(shotByFile(shot) && !shotByFile(shot).retake && !shotByFile(shot).next, `${shot} is a current shot of the release`);
  }
  for (const f of fs.readdirSync(CARD_DIR)) assert.ok(names.has(f.replace(/\.jpg$/, "")), `${f} belongs to no page`);
});

test("the role picker lists each role's released modules with their own lines, in every language", () => {
  for (const dir of LANG_DIRS) {
    const page = html(dir);
    const box = page.match(/<div class="roles" data-roles>[\s\S]*?<\/section><\/div>/)?.[0] || "";
    for (const r of ROLES) {
      const mods = r.modules.filter((k) => data.modules.some((m) => m.key === k && m.inRelease && m.description));
      if (!mods.length) continue;
      const panel = box.match(new RegExp(`<section class="role-panel" id="role-${r.id}"[\\s\\S]*?</section>`))?.[0] || "";
      assert.equal((panel.match(/<li>/g) || []).length, mods.length, `/${dir} ${r.id}: one line per released module`);
      assert.ok(box.includes(`data-role="${r.id}"`), `/${dir} ${r.id} has its button`);
    }
  }
  for (const r of ROLES) for (const k of r.modules) assert.ok(AREAS.some(([, keys]) => keys.includes(k)), `${r.id}: ${k} is a module`);
});

test("commands and module links outside Commands and Features carry the addon's line as a tooltip", () => {
  const help = html("help/");
  const tips = [...help.matchAll(/<code class="tip" tabindex="0" data-tip="([^"]+)">\/vg (\w+)/g)];
  assert.ok(tips.length > 5, "Troubleshooting's commands have tooltips");
  for (const [, tip, word] of tips) {
    const cmd = data.commands.find((c) => c.inRelease && c.keys.includes(word));
    assert.ok(cmd, `/vg ${word} is a released command`);
  }
  for (const p of ["commands/", "features/", "features/unit-frames/"]) assert.ok(!html(p).includes("data-tip="), `/${p} has no tooltips`);
  assert.ok(html("de/help/").includes('class="tip" tabindex="0" data-tip="'), "the German page has them too");
});

test("Screenshots flips through each ready look shot, with its own caption as the name, in every language", () => {
  const ready = LOOK_SHOTS.map(shotByFile).filter((x) => x && !x.retake && !x.next);
  for (const d of LANG_DIRS) {
    const page = html(`${d}screenshots`);
    const flip = page.match(/<div class="flip" data-flip[\s\S]*?<div class="flip-bar">([\s\S]*?)<\/div><\/div>/);
    if (ready.length < 2) {
      assert.equal(flip, null, `/${d}screenshots: no flip-book with fewer than two looks`);
      continue;
    }
    assert.ok(flip, `/${d}screenshots: the flip-book`);
    const files = [...flip[0].matchAll(/<img src="\/assets\/shots\/([^"]+)\.webp"[^>]*data-name="[^"]+"/g)].map((m) => m[1]);
    assert.deepEqual(files, ready.map((x) => (x.w > 800 ? `${x.file}-800w` : x.file)), `/${d}screenshots: one image per ready look, in order, the small copy when there is one`);
    for (const f of files) assert.ok(fs.existsSync(path.join(dist, "assets/shots", `${f}.webp`)), `${f}.webp ships`);
    for (const cls of ["flip-prev", "flip-next", "flip-play"]) assert.match(flip[1], new RegExp(`class="button ghost ${cls}" aria-label="[^"]+"`), `/${d}screenshots: ${cls}`);
  }
});
