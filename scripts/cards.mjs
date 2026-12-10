#!/usr/bin/env node
// Makes the link-preview pictures (src/assets/cards/<name>.jpg, 1200 × 630) that Discord, X and
// forums show under a pasted link: a real screenshot from src/assets/shots/ with the crest and
// the name over its lower edge. Which page shows which shot is CARDS in scripts/lib/shots-content.mjs;
// "themes" is four of the looks side by side (THEME_CARD). The pictures carry no other words, so
// every language shares them. The .jpg files are committed; the build copies them into dist/.
// Run it again whenever a shot in CARDS is retaken:
//   npm run cards
// Uses playwright-core with the browser in CHROME_PATH (as npm run shots does).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { root } from "./lib/config.mjs";
import { CARDS, THEME_CARD, shotByFile } from "./lib/shots-content.mjs";

const CANDIDATES = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe"].filter(Boolean);
const outDir = path.join(root, "src/assets/cards");
const file = (rel) => pathToFileURL(path.join(root, rel)).href;

// The first browser binary that exists.
function browserPath() {
  const p = CANDIDATES.find((c) => fs.existsSync(c));
  if (!p) throw new Error("no Chrome or Chromium found; set CHROME_PATH");
  return p;
}

// The picture under the crest: one shot filling the card, or the four looks side by side.
function backdrop(name) {
  const img = (f) => `<img src="${file(`src/assets/shots/${f}.webp`)}" alt="">`;
  // A link preview has no Next release switch, so a card only shows what the release has.
  const current = (f) => {
    const s = shotByFile(f);
    if (!s || s.retake || s.next) throw new Error(`card ${name}: ${f} is not a current shot of the release in shots-content.mjs`);
    return s;
  };
  if (name === "themes") return `<div class="looks">${THEME_CARD.map((f) => (current(f), `<div>${img(f)}</div>`)).join("")}</div>`;
  const shot = current(name);
  // A full-screen shot fills the card; a window or a small shot stands framed at its own size on
  // the right, over a blurred copy of itself, so it is never cropped or blown up.
  if (shot.w >= 1200 && shot.w / shot.h >= 1.6) return `<div class="one">${img(name)}</div>`;
  return `<div class="one blur">${img(name)}</div><div class="framed">${img(name)}</div>`;
}

// One card as a page: the backdrop, a shade over its lower edge, a thin brass frame, the crest and the name.
function cardHtml(name) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Fira; font-weight: 600; src: url("${file("src/fonts/FiraSansCondensed-SemiBold.woff2")}"); }
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #0b0d11; }
.one img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.looks { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; background: #0b0d11; }
.looks div { overflow: hidden; }
.looks img { width: 165%; height: auto; display: block; }
.blur img { filter: blur(18px) brightness(0.45); transform: scale(1.1); }
.framed { position: absolute; right: 40px; top: 30px; bottom: 30px; width: 720px; display: flex; align-items: center; justify-content: flex-end; }
.framed img { max-width: 100%; max-height: 100%; border: 1px solid rgba(217, 164, 65, 0.45); border-radius: 6px; box-shadow: 0 14px 40px #000; }
.shade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 52%, rgba(11, 13, 17, 0.88) 84%, #0b0d11); }
.frame { position: absolute; inset: 14px; border: 1px solid rgba(217, 164, 65, 0.55); border-radius: 6px; }
.mark { position: absolute; left: 44px; bottom: 34px; display: flex; align-items: center; gap: 18px; }
.mark img { width: 92px; height: 92px; filter: drop-shadow(0 4px 12px #000); }
.mark span { font: 600 84px/1 Fira, sans-serif; color: #d9a441; letter-spacing: 0.01em; text-shadow: 0 2px 14px #000; }
</style></head><body>${backdrop(name)}<div class="shade"></div><div class="frame"></div>
<div class="mark"><img src="${file("src/assets/brand/crest.webp")}" alt=""><span>Vanguard</span></div></body></html>`;
}

const names = [...new Set(Object.values(CARDS))];
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: browserPath() });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const name of names) {
    // A page from a file, so it may load the shots and fonts from the repo (a page set from a
    // string may not read files).
    const tmp = path.join(os.tmpdir(), `vg-card-${name}.html`);
    fs.writeFileSync(tmp, cardHtml(name));
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    fs.rmSync(tmp);
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(outDir, `${name}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 82 });
    console.log(`${name}.jpg ${fs.statSync(out).size} bytes`);
  }
  // A card no page uses any more goes, so the folder holds only what CARDS names.
  for (const f of fs.readdirSync(outDir)) if (!names.includes(f.replace(/\.jpg$/, ""))) fs.rmSync(path.join(outDir, f));
} finally {
  await browser.close();
}
