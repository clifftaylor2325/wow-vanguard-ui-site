#!/usr/bin/env node
// Builds the site into dist/ from the addon repo:
//   - the current release (latest, or FUI_RELEASE): its code is what the site
//     calls "the current release". The site hosts no zip and offers no
//     download: Vanguard is going to be installed through CurseForge.
//   - the pinned newer source (sourceRef, or FUI_REF): what the next release
//     will hold, marked "Next release" wherever it differs
// Run `npm run fetch` first (npm run build does) so .cache/ has both.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { loadConfig, root } from "./lib/config.mjs";
import { gitReader } from "./lib/source.mjs";
import { extractAddon, specReader } from "./lib/extract.mjs";
import { buildModel } from "./lib/model.mjs";
import { layout, pageHero, NAV } from "./lib/html.mjs";
import { FONTS, WOFF2_DIR } from "./lib/fonts.mjs";
import { homePage, installPage, startPage, featuresPage, areaPages, commandsPage, settingsPage, withTips } from "./lib/pages-main.mjs";
import { profilesPage, helpPage, feedbackPage, changelogPage, changelogFeed, creditsPage, supportPage, screenshotsPage, tryPage } from "./lib/pages-more.mjs";
import { liveCopy } from "./lib/live.mjs";
import { longerGaps } from "./lib/features-content.mjs";
import { faviconSvg } from "./lib/brand.mjs";
import { pageMarkdown, llmsTxt } from "./lib/markdown.mjs";
import { pageEntries } from "./lib/search-index.mjs";
import { publishedLocales, siteLocale, addonTranslations, alternates, PROSE_USED, proseOf } from "./lib/i18n-site.mjs";

const FEEDBACK_SHARED = ["fields.js", "sanitize.js", "report.js", "body.js", "fill.js", "testmode.js"];

// The brand files shipped under /assets/: the crest picture for the header and Home, the favicons,
// the share card, and the large crest for the Credits press section (the social preview stays in
// src/, for GitHub's settings).
const BRAND_FILES = ["og-image.png", "apple-touch-icon.png", "favicon-32.png", "vanguard-crest.png", "crest.webp"];

// The site names the author by their in-game name; the addon's text still carries the older names.
const SITE_AUTHOR = "Cliff Hearthvale";
const OLD_AUTHORS = ["clifftaylor2325", "Clifton Taylor"];
const publicText = (text) => OLD_AUTHORS.reduce((out, old) => out.replaceAll(old, SITE_AUTHOR), String(text ?? ""));
const publicAddon = (addon) => ({
  ...addon,
  meta: { ...addon.meta, Author: SITE_AUTHOR },
  readme: publicText(addon.readme),
  license: publicText(addon.license),
});

const cfg = loadConfig();

// Fails with a message that says what to run.
function need(ok, msg) {
  if (!ok) {
    console.error(`build: ${msg}`);
    process.exit(1);
  }
}

// Writes a file, making its folder.
function write(rel, data) {
  const file = path.join(cfg.outDir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
}

// The theme CSS custom properties, from Core/Theme.lua tokens and presets.
function themeCss(theme) {
  const t = (k) => theme.tokens[k].hex;
  const vars = {
    bg: t("void"), panel: t("panel"), raised: t("raised"), divider: t("divider"),
    text: t("text"), text2: t("text2"), muted: t("muted"), accent: theme.presets.brass,
    good: t("good"), warn: t("warn"), bad: t("bad"),
  };
  const lines = Object.entries(vars).map(([k, v]) => `  --${k}: ${v};`);
  for (const k of theme.presetOrder) lines.push(`  --accent-${k}: ${theme.presets[k]};`);
  return { css: `/* Generated from Core/Theme.lua (TOKENS, PRESETS). Do not edit. */\n:root {\n${lines.join("\n")}\n}\n`, vars };
}

// The pages' asset URLs with a short hash of the built file in the query
// (/assets/site.css?v=1a2b3c4d), so a browser that kept an old copy fetches
// the new one after a deploy instead of pairing new HTML with old CSS/JS.
function stampAssets(files) {
  const hash = (rel) => crypto.createHash("sha256").update(fs.readFileSync(path.join(cfg.outDir, rel))).digest("hex").slice(0, 8);
  return Object.fromEntries(files.map((rel) => [`/${rel}`, `/${rel}?v=${hash(rel)}`]));
}

// _headers (Cloudflare Pages): browsers check back before reusing a copy of
// an asset, so files the pages load by a fixed name (the feedback form's
// modules) never stay stale either. Unchanged files still come back as 304.
// The stamped files are the exception: a page always asks for them by their
// ?v=<hash> URL, so a copy can be kept for a year ("! Cache-Control" drops the
// no-cache from /assets/*). Fonts keep their names when `npm run fonts` remakes
// them, so they are kept for a week, not forever.
// The Try page's live copy (/try/live/) may sit in a frame on this site, and no search engine needs it; its files keep
// their names from release to release, so browsers check back before reusing them, as with /assets/.
// Every page also gets the plain security headers (no CSP yet: it needs a browser pass over the
// feedback form's Turnstile frame first).
// The same site is also served at the Pages project's own host and at a host per preview deploy;
// search engines are told to leave those out, so only vanguardui.com is indexed.
const PAGES_HOST = "vanguard-ui.pages.dev";
function headersFile(stamped) {
  const forever = stamped.map((f) => `${f}\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n`).join("\n");
  const noindex = [`https://${PAGES_HOST}/*`, `https://:preview.${PAGES_HOST}/*`].map((h) => `${h}\n  X-Robots-Tag: noindex\n`).join("\n");
  const live = "/try/live/*\n  ! X-Frame-Options\n  X-Frame-Options: SAMEORIGIN\n  X-Robots-Tag: noindex\n  Cache-Control: no-cache\n";
  return `/assets/*\n  Cache-Control: no-cache\n\n${forever}\n/fonts/*\n  Cache-Control: public, max-age=604800\n\n/*.md\n  Content-Type: text/markdown; charset=utf-8\n\n/llms.txt\n  Content-Type: text/plain; charset=utf-8\n\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n\n${live}\n${noindex}`;
}

// sitemap.xml: every page in NAV, and each feature area's page, in every published language,
// under siteUrl from site.config.json. Every page is regenerated from the current release, so
// each one's lastmod is that release's date.
function sitemapXml(base, publishedAt, locales, extra) {
  const lastmod = new Date(publishedAt).toISOString().slice(0, 10);
  const paths = [...NAV.map((n) => n.path), ...extra];
  const urls = locales.flatMap((l) => paths.map((p) => alternates([l], p, base)[0].url)).map((url) => `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// The inside of a built page's <main>.
function mainOf(html) {
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  return main.slice(main.indexOf(">") + 1);
}

// A page's Markdown copy, from its built HTML (so it says what the page says).
function markdownCopy(p, html, base) {
  return pageMarkdown({ title: p.title, description: p.description, main: mainOf(html), path: p.path, base });
}

// robots.txt: everything may be crawled, and where the sitemap is.
function robotsTxt(base) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

// Release metadata (no zip: the site doesn't host one).
function loadRelease() {
  need(fs.existsSync(cfg.releaseJson), "no release metadata; run `npm run fetch` first");
  const meta = JSON.parse(fs.readFileSync(cfg.releaseJson, "utf8"));
  const rel = meta.releases.find((r) => r.tagName === meta.current);
  need(rel, `release ${meta.current} missing from the metadata; run \`npm run fetch -- --force\``);
  return { meta, release: { tag: rel.tagName, publishedAt: rel.publishedAt } };
}

// The not-found page in one language. Cloudflare Pages serves the 404.html
// nearest the missing path, so /de/nothing gets the German one.
function notFoundPage(site, loc) {
  const home = `<a href="/">${loc.t("notFound.home")}</a>`;
  return layout({ path: "/404", title: loc.english ? "Not found" : loc.text("notFound.title"), description: loc.text("notFound.title"), site, loc, translated: true, body: pageHero(loc.t("notFound.title"), loc.t("notFound.lede", { home })) });
}

// The page prose the build looked up (.cache/prose.json, for scripts/prose.mjs and the tests),
// and a warning for each published language that lacks some of it (those lines show in English).
function writeProse(locales) {
  fs.mkdirSync(cfg.cacheDir, { recursive: true });
  fs.writeFileSync(path.join(cfg.cacheDir, "prose.json"), JSON.stringify(Object.fromEntries(PROSE_USED), null, 1) + "\n");
  for (const l of locales.slice(1)) {
    const own = proseOf(l.code);
    const missing = [...PROSE_USED.keys()].filter((k) => !own.has(k)).length;
    if (missing) console.warn(`${l.code}: ${missing} of ${PROSE_USED.size} prose lines untranslated (shown in English); see \`node scripts/prose.mjs\``);
  }
}

// Says which settings rows the build could not read a caption for (they are left off the pages).
function warnSkippedRows(rel, next) {
  for (const a of [rel, next]) {
    if (a.skippedRows?.length) console.warn(`settings: ${a.skippedRows.length} rows at ${a.ref.slice(0, 7)} have a caption that is not a string the build can read, so they are left off: ${a.skippedRows.join(", ")}`);
  }
}

// The model of an older release against the pinned source, with its reader.
function olderModel(older, next, meta) {
  const reader = gitReader(cfg.sourcePath, older.tagName);
  const rel = publicAddon(extractAddon(reader));
  return { reader, model: buildModel({ rel, next, release: { tag: older.tagName, publishedAt: older.publishedAt }, releases: meta }) };
}

// The newest older release whose modules differ from the pinned source's (a module only one of them has), so the
// per-area "+ n next release" counts and the feedback form's "Other modules" group show; the release before this one
// when none differs. A release that changed no module (0.9.6 after 0.9.5) would otherwise leave those lines unlooked-up.
function behindModel(meta, release, next) {
  const older = meta.releases.slice(meta.releases.findIndex((r) => r.tagName === release.tag) + 1);
  if (!older.length) return null;
  for (const r of older) {
    const found = olderModel(r, next, meta);
    if (found.model.modules.some((m) => !m.inRel || !m.inNext)) return found;
  }
  return olderModel(older[0], next, meta);
}

// While the current release is the pinned source, the lines the pages show only when it is behind (a next-release note,
// the "Other" area) are never looked up. Looking each page up once more with an older release as the current
// release records them, so the prose check (test/i18n.test.mjs, scripts/prose.mjs) sees every line before a bump needs it.
function lookUpBehindProse({ meta, release, next, read, site }) {
  const found = behindModel(meta, release, next);
  if (!found) return;
  const { reader, model } = found;
  const behind = { rel: specReader(reader), next: read.next };
  const loc = siteLocale();
  startPage(model, behind, loc);
  featuresPage(model, loc);
  screenshotsPage(model, loc);
  commandsPage(model, loc);
  settingsPage(model, behind, loc);
  profilesPage(model, behind, loc);
  helpPage(model, behind, loc);
  feedbackPage(model, behind, loc);
  changelogPage(model, loc);
  creditsPage(model, site, loc);
  areaPages(model, loc);
}

// Entry point.
function main() {
  need(fs.existsSync(path.join(cfg.sourcePath, ".git")), `no addon clone at ${cfg.sourcePath}; run \`npm run fetch\` or set FUI_SRC`);
  const { meta, release } = loadRelease();
  const relReader = gitReader(cfg.sourcePath, release.tag);
  const nextReader = gitReader(cfg.sourcePath, cfg.sourceRef);
  const rel = publicAddon(extractAddon(relReader));
  const next = publicAddon(extractAddon(nextReader));
  warnSkippedRows(rel, next);
  need(`v${rel.meta.Version}` === release.tag, `release ${release.tag} has TOC version ${rel.meta.Version}`);
  const releases = { ...meta, releases: meta.releases.map((r) => ({ ...r, body: publicText(r.body) })) };
  const model = buildModel({ rel, next, release, releases });
  const gaps = longerGaps(model.next.readme);
  need(!gaps.length, `the README no longer says what the Features longer text is written from:\n  ${gaps.join("\n  ")}`);
  const theme = themeCss(next.theme);
  const base = cfg.siteUrl.replace(/\/+$/, "");
  const site = { theme: theme.vars, accents: rel.theme.presetOrder.map((k) => [k, rel.theme.presets[k]]), author: SITE_AUTHOR, version: rel.meta.Version, hasNext: !model.same, url: base, launch: cfg.launch || null, notice: cfg.notice || "", now: Date.now() };
  const read = { rel: specReader(relReader), next: specReader(nextReader) };

  fs.rmSync(cfg.outDir, { recursive: true, force: true });
  write("assets/theme.css", theme.css);
  write("assets/favicon.svg", faviconSvg());
  // The crest's rasters (src/assets/brand/, made from the addon's painted crest): the header and
  // Home picture, the Open Graph image, the iOS home-screen icon, the PNG favicon fallback, and
  // the large crest for writers who cover Vanguard.
  for (const f of BRAND_FILES) write(`assets/${f}`, fs.readFileSync(path.join(root, "src/assets/brand", f)));
  // The link-preview pictures (npm run cards), one per page that has one (CARDS).
  for (const f of fs.readdirSync(path.join(root, "src/assets/cards"))) write(`assets/cards/${f}`, fs.readFileSync(path.join(root, "src/assets/cards", f)));
  // The screenshots (webp, cropped and blurred where a player's name was in frame).
  for (const f of fs.readdirSync(path.join(root, "src/assets/shots"))) write(`assets/shots/${f}`, fs.readFileSync(path.join(root, "src/assets/shots", f)));
  // The release's live copy for the Try page (scripts/live.mjs), when it has one: the page and its scripts.
  const live = liveCopy(cfg, release.tag, rel.commit);
  if (live) for (const f of Object.keys(live.files)) write(`try/live/${f}`, fs.readFileSync(path.join(live.dir, f)));
  const locales = publishedLocales(cfg.locales);
  write("sitemap.xml", sitemapXml(base, release.publishedAt, locales, [...areaPages(model).map((p) => p.path), ...(live ? ["/try/"] : [])]));
  write("robots.txt", robotsTxt(base));
  for (const f of ["site.css", "site.js", "feedback.js", "try.js"]) write(`assets/${f}`, fs.readFileSync(path.join(root, "src/assets", f)));
  // The feedback form's shared code: the same files the Pages Function imports (functions/_lib/handler.js).
  for (const f of FEEDBACK_SHARED) write(`assets/feedback/${f}`, fs.readFileSync(path.join(root, "src/feedback", f)));
  // Only /api/* runs the Pages Function; every other path is a static file.
  write("_routes.json", JSON.stringify({ version: 1, include: ["/api/*"], exclude: [] }, null, 1) + "\n");
  for (const f of [...FONTS.map((n) => `${n}.ttf`), "OFL.txt"]) write(`fonts/${f}`, relReader.readBuffer(`Media/Fonts/${f}`));
  for (const n of FONTS) {
    const woff2 = path.join(root, WOFF2_DIR, `${n}.woff2`);
    need(fs.existsSync(woff2), `${WOFF2_DIR}/${n}.woff2 missing; run \`npm run fonts\``);
    write(`fonts/${n}.woff2`, fs.readFileSync(woff2));
  }

  site.assets = stampAssets(["assets/theme.css", "assets/site.css", "assets/site.js", "assets/feedback.js", "assets/try.js", "assets/favicon.svg"]);
  write("_headers", headersFile(Object.keys(site.assets)));

  const readers = [relReader, nextReader];
  if (cfg.addonDrafts) console.warn(`preview: the addon's unreviewed drafts from ${cfg.addonDrafts} fill in its untranslated text (never for the live site)`);
  let pages = [];
  for (const locale of locales) {
    const loc = siteLocale(locale, addonTranslations(readers, locale.addon, cfg.addonDrafts));
    pages = [
      homePage(model, loc, site), installPage(model, loc), startPage(model, read, loc), featuresPage(model, loc), screenshotsPage(model, loc, live), commandsPage(model, loc), settingsPage(model, read, loc),
      profilesPage(model, read, loc), helpPage(model, read, loc), feedbackPage(model, read, loc), changelogPage(model, loc), creditsPage(model, site, loc), supportPage(loc),
      ...(live ? [tryPage(live, loc)] : []), ...areaPages(model, loc),
    ].map((p) => withTips(p, model, loc));
    const index = [];
    for (const p of pages) {
      const html = layout({ ...p, site, loc, alts: alternates(locales, p.path, base) });
      write(path.join(loc.prefix, p.path, "index.html"), html);
      if (loc.english) write(path.join(p.path, "index.md"), markdownCopy(p, html, base));
      const name = `nav.${p.path}` in loc.strings ? loc.text(`nav.${p.path}`) : p.title;
      index.push(...pageEntries({ title: name, description: p.description, main: mainOf(html), url: loc.href(p.path) }));
    }
    write(path.join(loc.prefix, "search.json"), JSON.stringify(index));
    if (loc.english) write("llms.txt", llmsTxt({ base, summary: model.rel.meta.Notes, pages: pages.map((p) => ({ path: p.path, title: p.title, description: p.description })), languages: locales.slice(1).map((l) => l.name) }));
    write(path.join(loc.prefix, "404.html"), notFoundPage(site, loc));
    write(path.join(loc.prefix, "changelog", "feed.xml"), changelogFeed(model, site, loc));
  }

  if (model.same) lookUpBehindProse({ meta: releases, release, next, read: { rel: read.rel, next: read.next }, site });
  // Without a live copy the Try page and its Screenshots line are left off; looking them up anyway keeps their
  // translations checked (and kept) until a release has one.
  if (!live) {
    const stand = { version: release.tag.slice(1), download: 0, files: {} };
    tryPage(stand, siteLocale());
    screenshotsPage(model, siteLocale(), stand);
  }
  writeProse(locales);
  const data = {
    source: { release: release.tag, releaseCommit: rel.commit, nextCommit: next.commit },
    release: { tag: release.tag, publishedAt: release.publishedAt },
    commands: model.commands.entries.map((e) => ({ id: e.id, keys: e.keys, inRelease: e.inRel, inNext: e.inNext, release: e.relLines?.map((l) => l.line) || null, next: e.nextLines?.map((l) => l.line) || null })),
    modules: model.modules.map((m) => ({ key: m.key, name: m.name, description: m.desc, inRelease: m.inRel, inNext: m.inNext })),
    settings: model.pages.map((p) => ({ key: p.key, title: p.title, inRelease: p.inRel, inNext: p.inNext, rows: p.rows.map((r) => ({ kind: r.kind, caption: r.caption, reload: r.reload, inRelease: r.inRel, inNext: r.inNext, releaseDefault: r.relDefault, nextDefault: r.nextDefault })) })),
  };
  write("site-data.json", JSON.stringify(data, null, 1));
  const nCmd = new Set([...model.commands.relKeys, ...model.commands.nextKeys]).size;
  console.log(live ? `try: the live copy of ${release.tag}, about ${Math.round(live.download / 1e6)} MB to download` : `try: release ${release.tag} has no live copy, so the Try page is left off`);
  console.log(`built ${pages.length} pages${locales.length > 1 ? ` in ${locales.length} languages (${locales.map((l) => l.code).join(", ")})` : ""} into ${path.relative(process.cwd(), cfg.outDir)}/ · release ${release.tag} (${rel.commit.slice(0, 7)}) · next ${next.commit.slice(0, 7)} · ${nCmd} command words · ${model.modules.length} modules · ${model.pages.length} options pages`);
}

main();
