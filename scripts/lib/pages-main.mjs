// Home, Install & Update, Getting started, Features, Commands and Settings.
// Generated parts come from the model (the addon's Lua, TOC, README and the
// release metadata); the prose around them only restates what those sources say.
import { shotByFile, readyShots, COMPARE } from "./shots-content.mjs";
import { supportAsk, esc, md, slug, badge, nextBadge, reloadBadge, avail, shotFigure, ornament, heroFrame, pageHero, storeCtas, CURSEFORGE_URL, WAGO_URL, disclosure, glance, nextOnly, NEXT_BADGE } from "./html.mjs";
import { crestImg } from "./brand.mjs";
import { AREAS } from "./model.mjs";
import { MORE, longerRows, readmeSays } from "./features-content.mjs";
import { EN, withoutReloadWords } from "./i18n-site.mjs";
import { RELEASE_NOTES } from "./changelog-content.mjs";
import { ROLES } from "./roles-content.mjs";
import { splitHelp, showSlots } from "./extract.mjs";

// "September 27, 2026" in New York time, in the page's language.
export function dateET(iso, loc = EN) {
  return new Date(iso).toLocaleDateString(loc.english ? "en-US" : loc.lang, { timeZone: "America/New_York", year: "numeric", month: "long", day: "numeric" });
}

// A short "Source: ..." footnote, folded until the reader asks.
export function src(...files) {
  return sourceNote(EN, files);
}

// The "Source: ..." footnote in a language (file names stay as they are).
export function sourceNote(loc, files) {
  return `<details class="src"><summary>${loc.t("source")}</summary><p class="small">${loc.t("source.line", { files: files.map((f) => `<code>${esc(f)}</code>`).join(", ") })}</p></details>`;
}

// The README's "Written from scratch..." sentence (release README).
function scratchLine(readme) {
  return (readme.match(/^Written from scratch\.[^\n]*$/m) || [""])[0].replace(/\s*It bundles.*$/, "");
}

// The CurseForge card used on Home and Install: the call to action, plus the
// facts about the current release (no file, size or checksum: the site hosts none).
export function curseforgeBox(model, { heading = true, loc = EN } = {}) {
  const { release } = model;
  const note = CURSEFORGE_URL
    ? (WAGO_URL ? loc.p("Install and update it with the CurseForge app or from its page on the CurseForge website, or get it from Wago Addons.") : loc.p("Install and update it with the CurseForge app or from its page on the CurseForge website."))
    : loc.p("No link yet: this badge becomes a link to Vanguard's CurseForge page as soon as it's listed (Wago is planned too). Until then there's nothing to download here.");
  return `<section class="card cf-box" aria-labelledby="cf-h">
  <div class="cf-box-main">
    <h2 id="cf-h" class="cf-box-h">${heading ? (CURSEFORGE_URL ? loc.p("Get Vanguard on CurseForge") : loc.p("Vanguard is coming to CurseForge")) : ""}</h2>
    <div class="cf-box-actions">${storeCtas({ size: "lg", loc })}</div>
    <p class="small cf-box-note">${note}</p>
  </div>
  <dl class="facts">
    <dt>${loc.p("Current release")}</dt><dd>${loc.p("{version} (release {tag})", { version: esc(model.version), tag: esc(release.tag) })}</dd>
    <dt>${loc.p("Published")}</dt><dd>${esc(dateET(release.publishedAt, loc))}</dd>
    <dt>${loc.p("Game")}</dt><dd>${loc.p("WoW Forever, and Retail too")}</dd>
  </dl>
</section>`;
}

// ------------------------------------------------------------------ Home

// The Retail client's interface number among those the TOC declares ("120105"), or "".
export function retailInterface(meta) {
  return String(meta.Interface || "").split(/\s*,\s*/).find((n) => /^\d+$/.test(n) && Number(n) >= 100000) || "";
}

// Home's "Built for" words: WoW Forever, and Retail too when the TOC declares a Retail interface.
// The interface numbers stay off the page: they mean nothing to a player.
function builtFor(meta, loc) {
  return retailInterface(meta) ? loc.p("Built for WoW Forever, and Retail too") : loc.p("Built for WoW Forever");
}

// Home's facts line: which client, which release and when, how many modules.
function heroFacts(model, moduleCount, loc) {
  const client = builtFor(model.rel.meta, loc);
  const released = loc.p("v{version}, released {date}", { version: esc(model.version), date: esc(dateET(model.release.publishedAt, loc)) });
  return `${client} · ${released} · ${loc.pn({ one: "{n} module", other: "{n} modules" }, moduleCount)}`;
}

// The README's opening tagline: "A from-scratch UI suite for WoW Forever".
export function tagline(readme) {
  const m = (readme || "").match(/^# Vanguard\s*\n+(?:[><][^\n]*\n+)*([^\n(]+?)\s*(?:\(|\.|\n)/);
  return m ? m[1].trim() : "";
}

// The addon's TOC Notes line in the page's language (## Notes, ## Notes-deDE), the English one
// when the language has none.
function tocNotes(model, loc) {
  return String((loc.english ? "" : model.next.meta[`Notes-${loc.addonLocale}`]) || model.next.meta.Notes || "");
}

// The tagline in the page's language, with its closing stop: the addon's own TOC Notes line up to
// its colon, so every language says the same (the full-width "：" of Chinese ends with "。");
// the README's opening words when a Notes line has no colon.
export function localTagline(model, loc) {
  const notes = tocNotes(model, loc);
  const colon = notes.search(/[:：]/);
  if (colon < 0) return `${tagline(model.next.readme) || tagline(model.rel.readme)}.`;
  return `${notes.slice(0, colon).trim()}${notes[colon] === "：" ? "。" : "."}`;
}

// The modules featured on the home page, in this order, when the current
// release has them. Names and descriptions come from O.MODULE_INFO.
const HIGHLIGHTS = ["UnitFrames", "RaidFrames", "ClickCast", "ActionBars", "Bags", "Nameplates"];

// Small abstract glyphs for the highlight cards (decorative only).
const GLYPHS = {
  UnitFrames: `<rect x="3" y="7" width="14" height="5" rx="1"/><rect x="3" y="14" width="14" height="2.5" rx="1" class="g-fill"/><rect x="21" y="7" width="12" height="5" rx="1"/><rect x="21" y="14" width="12" height="2.5" rx="1" class="g-fill"/><path d="M18 22 l2 -2 l2 2 l-2 2 Z" class="g-fill"/>`,
  RaidFrames: `<rect x="3" y="5" width="8" height="6" rx="1"/><rect x="14" y="5" width="8" height="6" rx="1" class="g-fill"/><rect x="25" y="5" width="8" height="6" rx="1"/><rect x="3" y="14" width="8" height="6" rx="1" class="g-fill"/><rect x="14" y="14" width="8" height="6" rx="1"/><rect x="25" y="14" width="8" height="6" rx="1"/><path d="M3 24 H33"/>`,
  ClickCast: `<rect x="4" y="5" width="20" height="10" rx="1.5"/><path d="M20 12 L20 27 L24 23 L28 29 L30 28 L26 22 L31 21 Z" class="g-fill"/><path d="M7 18 H15"/>`,
  ActionBars: `<rect x="2" y="8" width="7" height="7" rx="1"/><rect x="11" y="8" width="7" height="7" rx="1" class="g-fill"/><rect x="20" y="8" width="7" height="7" rx="1"/><rect x="29" y="8" width="5" height="7" rx="1"/><rect x="2" y="18" width="7" height="7" rx="1"/><rect x="11" y="18" width="7" height="7" rx="1"/><rect x="20" y="18" width="7" height="7" rx="1" class="g-fill"/><rect x="29" y="18" width="5" height="7" rx="1"/>`,
  Bags: `<rect x="4" y="4" width="28" height="24" rx="2"/><path d="M4 11 H32"/><rect x="8" y="14" width="5" height="5" class="g-fill"/><rect x="15" y="14" width="5" height="5"/><rect x="22" y="14" width="5" height="5"/><rect x="8" y="21" width="5" height="4"/><rect x="15" y="21" width="5" height="4" class="g-fill"/>`,
  Nameplates: `<path d="M18 4 l3 3 l-3 3 l-3 -3 Z" class="g-fill"/><rect x="5" y="13" width="26" height="6" rx="1"/><rect x="5" y="13" width="17" height="6" rx="1" class="g-fill"/><rect x="5" y="22" width="5" height="5"/><rect x="12" y="22" width="5" height="5"/>`,
};

// One highlight card: the module's name and line in the page's language (the addon's own).
function highlightCard(m, version, loc) {
  const glyph = GLYPHS[m.key] || `<path d="M18 4 L32 18 L18 32 L4 18 Z"/>`;
  const name = esc(loc.addon(m.name));
  return `<li><a class="feat" href="/features/#${esc(m.id)}">
  <span class="feat-glyph"><svg viewBox="0 0 36 32" aria-hidden="true" focusable="false">${glyph}</svg></span>
  <span class="feat-name">${name}</span>
  <span class="feat-desc">${esc(loc.addon(m.desc))}</span>
  <span class="feat-foot">${badge(m.inRel, m.inNext, version, loc)}<span class="feat-more">${loc.p("Read more<span class=\"visually-hidden\"> about {name}</span>", { name })} <span aria-hidden="true">→</span></span></span>
</a></li>`;
}

// The tour's marks on a shot: its pins whose module the current release has, each with that
// module's name and line in the page's language and the link to its card on its area page.
function tourPins(shot, model, loc) {
  const mods = (shot.pins || []).map(([key, x, y]) => [model.modules.find((m) => m.key === key && m.inRel), x, y]);
  return mods.filter(([m]) => m && m.desc).map(([m, x, y]) => ({ x, y, href: `${areaPath(m.area)}#${m.id}`, name: esc(loc.addon(m.name)), desc: esc(loc.addon(m.desc)) }));
}

// A shot with the HUD tour on it: a numbered mark over each part, which shows that part's name
// and line when pointed at or focused and opens its feature card when clicked. The same parts
// are listed under the picture, where a phone shows them instead of the marks' tips.
function shotTour(shot, model, loc) {
  const pins = shot.retake ? [] : tourPins(shot, model, loc);
  const fig = shotFigure(shot, { caption: false, loc, sizes: "wide" });
  if (!pins.length) return fig;
  const mark = (p, i) => `<a class="pin" href="${p.href}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.name}"><span class="pin-n" aria-hidden="true">${i + 1}</span><span class="pin-tip${p.x > 60 ? " left" : ""}" aria-hidden="true"><strong>${p.name}</strong> ${p.desc}</span></a>`;
  const item = (p) => `<li><a class="mod-link" href="${p.href}">${p.name}</a> ${p.desc}</li>`;
  return `<div class="tour">${fig}<div class="tour-pins">${pins.map(mark).join("")}</div></div>
<p class="small tour-hint">${loc.p("Point at a number to see that part of the screen; click it for its feature.")}</p>
<ol class="tour-list">${pins.map(item).join("")}</ol>`;
}

// The layout at a glance: a real screenshot of the HUD with the tour on it, and its caption.
function layoutShot(model, loc) {
  const shot = shotByFile("01-hud-overview");
  const more = readyShots().length ? loc.p(`${shot.caption} More pictures are on <a href="/screenshots/">Screenshots</a>.`) : loc.p(shot.caption);
  return `${shotTour(shot, model, loc)}
<p class="small">${more}</p>`;
}

// The game's own interface and Vanguard side by side in one frame (assets/site.js): a divider the
// reader drags (or moves with the arrow keys) across the same scene. "" until both captures exist.
function beforeAfter(loc) {
  const [before, after] = COMPARE ? [shotByFile(COMPARE.before), shotByFile(COMPARE.after)] : [];
  if (!before || !after || before.retake || after.retake) return "";
  const img = (x, cls) => `<img class="${cls}" src="/assets/shots/${esc(x.file)}.webp" width="${x.w}" height="${x.h}" alt="${esc(loc.p(x.alt))}" loading="lazy">`;
  return `<div class="compare" data-compare>${img(after, "cmp-after")}<div class="cmp-before">${img(before, "")}</div><span class="cmp-label l">${loc.p("The game's own interface")}</span><span class="cmp-label r">${loc.p("With Vanguard")}</span>
<input class="cmp-range" type="range" min="0" max="100" value="50" aria-label="${esc(loc.p("Drag to compare"))}"></div>
<p class="small">${esc(loc.p(after.caption))}</p>`;
}

// The role picker: a button per role (assets/site.js shows one role's panel at a time) and a panel
// per role with its modules, each the addon's name and line linked to its card, and its picture.
// Without scripts every panel shows, one under the other.
function rolePicker(model, loc) {
  const roles = ROLES.map((r) => ({ ...r, mods: r.modules.map((k) => model.modules.find((m) => m.key === k && m.inRel && m.desc)).filter(Boolean) })).filter((r) => r.mods.length);
  if (!roles.length) return "";
  const tab = (r, i) => `<button type="button" class="role-tab" data-role="${r.id}" aria-pressed="${i ? "false" : "true"}" aria-controls="role-${r.id}">${loc.p(r.name)}</button>`;
  const item = (m) => `<li><a class="mod-link" href="${areaPath(m.area)}#${m.id}">${esc(loc.addon(m.name))}</a> ${esc(loc.addon(m.desc))}</li>`;
  const panel = (r) => {
    const shot = shotByFile(r.shot);
    const pic = shot && !shot.retake && !shot.next ? shotFigure(shot, { caption: false, loc }) : "";
    return `<section class="role-panel" id="role-${r.id}" aria-label="${esc(loc.p(r.name))}"><h3 class="role-name">${loc.p(r.name)}</h3><ul class="role-mods">${r.mods.map(item).join("")}</ul>${pic}</section>`;
  };
  return `<p>${loc.p("The modules that matter most for how you play, in the addon's own words.")}</p>
<div class="roles" data-roles><div class="role-tabs" role="group" aria-label="${esc(loc.p("Your role"))}">${roles.map(tab).join("")}</div>
${roles.map(panel).join("\n")}</div>`;
}

// What's new in the current release, as a line under the hero: the labels of its first few
// changelog lines (their own words on the Changelog), linked to its notes there. "" for a
// release whose notes have no labels.
function heroNew(model, loc) {
  const own = RELEASE_NOTES[model.release.tag];
  const labels = (own?.groups || []).flatMap((g) => g.items.map((i) => i.label)).filter(Boolean).slice(0, 3);
  if (!labels.length) return "";
  const link = `<a href="/changelog/#rel-${esc(model.release.tag)}">${labels.map((l) => esc(loc.p(l))).join(" · ")}</a>`;
  return `<p class="hero-new"><span class="badge rel">${loc.p("New in v{version}", { version: esc(model.version) })}</span> ${link}</p>`;
}

// The hero's decorative layers: sky, glow, rune ring, ridges, embers and frame.
function heroArt() {
  const embers = Array.from({ length: 18 }, (_, i) => {
    const x = (i * 37 + 11) % 100;
    const d = 7 + ((i * 5) % 9);
    const delay = -((i * 1.7) % d).toFixed(1);
    const s = 2 + (i % 3);
    const y = 18 + ((i * 23) % 64);
    return `<i style="--x:${x}%;--y:${y}%;--d:${d}s;--t:${delay}s;--s:${s}px"${i % 4 === 0 ? ' class="e2"' : ""}></i>`;
  }).join("");
  const ticks = Array.from({ length: 24 }, (_, i) => `<path d="M100 8 v${i % 3 === 0 ? 9 : 5}" transform="rotate(${i * 15} 100 100)"/>`).join("");
  return `<div class="hero-art" aria-hidden="true">
  <div class="hero-sky"></div>
  <div class="hero-glow"></div>
  <svg class="hero-ring" viewBox="0 0 200 200" focusable="false"><circle cx="100" cy="100" r="92" class="ring-a"/><circle cx="100" cy="100" r="78" class="ring-b"/>${ticks}<path d="M100 14 l4 6 l-4 6 l-4 -6 Z M186 100 l-6 4 l-6 -4 l6 -4 Z M100 186 l-4 -6 l4 -6 l4 6 Z M14 100 l6 -4 l6 4 l-6 4 Z" class="ring-gem"/></svg>
  <svg class="hero-ridges" viewBox="0 0 1200 260" preserveAspectRatio="none" focusable="false">
    <path class="ridge-3" d="M0 150 L80 118 L150 136 L240 92 L330 128 L420 98 L520 140 L600 104 L690 132 L790 86 L880 124 L960 100 L1050 134 L1130 108 L1200 126 V260 H0 Z"/>
    <path class="ridge-2" d="M0 190 L110 150 L190 172 L300 134 L380 166 L470 142 L560 178 L660 140 L760 170 L850 146 L940 176 L1040 138 L1120 164 L1200 150 V260 H0 Z"/>
    <path class="ridge-1" d="M0 230 L140 196 L260 214 L380 188 L520 220 L640 196 L780 222 L900 192 L1030 218 L1200 196 V260 H0 Z"/>
  </svg>
  <div class="embers">${embers}</div>
  ${heroFrame()}
</div>`;
}

// The home page's four tiles under the hero.
function homeTiles(loc) {
  const tile = (href, title, line) => `<a class="card tile" href="${href}"><strong>${loc.p(title)}</strong><span>${loc.p(line)}</span></a>`;
  return `<div class="grid four tiles">
  ${tile("/install/", "Install", CURSEFORGE_URL ? "Get it through CurseForge or Wago." : "How installing through CurseForge will work.")}
  ${tile("/start/", "Set up", "Open the options, move your frames, pick an accent.")}
  ${tile("/commands/", "Commands", "Every <code>/vg</code> command, searchable.")}
  ${tile("/help/", "Fix a problem", "Self-fixes, then how to report a bug.")}
</div>`;
}

// How long the Home countdown stays after WoW Forever's launch, saying the game is live.
const LIVE_FOR_MS = 7 * 24 * 3600 * 1000;

// The Home countdown to WoW Forever's launch (site.config.json `launch`): the launch time in UTC
// as built, which assets/site.js turns into the time left and the reader's own clock, then "is
// live" for a week, then nothing. "" without a launch time, or once that week is over at build time.
export function launchCountdown(site, loc = EN) {
  const at = Date.parse(site?.launch || "");
  if (!at || site.now > at + LIVE_FOR_MS) return "";
  const when = `${new Intl.DateTimeFormat(loc.english ? "en-US" : loc.lang, { dateStyle: "long", timeStyle: "short", timeZone: "UTC" }).format(at)} UTC`;
  const live = loc.p("WoW Forever is live.");
  const text = site.now >= at ? live : loc.p("WoW Forever launches {when}.", { when: esc(when) });
  const attrs = `data-launch="${new Date(at).toISOString()}" data-until="${new Date(at + LIVE_FOR_MS).toISOString()}" data-soon="${esc(loc.p("WoW Forever launches in {time} ({when} your time)."))}" data-live="${esc(live)}"`;
  return `<p class="hero-countdown" ${attrs}>${text}</p>`;
}

export function homePage(model, loc = EN, site = null) {
  const { rel } = model;
  const relMods = model.modules.filter((m) => m.inRel);
  const highlights = HIGHLIGHTS.map((k) => model.modules.find((m) => m.key === k)).filter((m) => m && m.inRel && m.desc);
  const n = relMods.length;
  const description = tocNotes(model, loc) || rel.meta.Notes;
  return {
    path: "/",
    title: "Vanguard",
    description,
    translated: true,
    body: `<section class="hero" aria-labelledby="hero-title">
${heroArt()}
<div class="hero-inner">
  ${crestImg({ cls: "hero-crest", label: loc.p("Vanguard's crest: a navy shield with a brass rim that bears a gold V") })}
  <p class="hero-kicker">${loc.p("An addon for WoW&nbsp;Forever")}</p>
  <h1 id="hero-title" class="hero-title">Vanguard</h1>
  ${ornament("hero-orn")}
  <p class="hero-tagline">${esc(localTagline(model, loc))}</p>
  <div class="hero-actions">${storeCtas({ size: "lg", loc })}<a class="button ghost" href="/features/">${loc.p("See the features")}</a></div>
  <p class="hero-meta">${heroFacts(model, n, loc)}</p>
  ${heroNew(model, loc)}
  ${launchCountdown(site, loc)}
</div>
</section>

${homeTiles(loc)}

${disclosure({ id: "mock-h", title: loc.p("The layout at a glance"), open: "always", body: layoutShot(model, loc) })}

${beforeAfter(loc) ? disclosure({ id: "compare-h", title: loc.p("Before and after"), open: "always", body: beforeAfter(loc) }) : ""}

${rolePicker(model, loc) ? disclosure({ id: "roles-h", title: loc.p("Pick your role"), open: "always", body: rolePicker(model, loc) }) : ""}

<div class="notice info early"><p>${loc.p(`<strong>Vanguard is new and made by one person.</strong> If something looks wrong, type <code>/vg feedback</code> in the game and it writes the report for you, or use the <a href="/feedback/">Feedback page</a>. The <a href="/help/#known-issues">known issues</a> are on Troubleshooting.`)}</p></div>

${disclosure({ id: "hl-h", title: loc.p("What's in v{version}", { version: esc(model.version) }), meta: loc.pn({ one: "{n} module", other: "{n} modules" }, n), body: `<p>${loc.p(`A few of its modules, in the words the addon uses on its own Modules page. <a href="/features/">All {n} are on Features</a>, and each can be turned off under <strong>/vg → {modules}</strong>.`, { n, modules: esc(loc.addon("Modules")) })}</p>
<ul class="feats">${highlights.map((m) => highlightCard(m, model.version, loc)).join("\n")}</ul>` })}`,
  };
}

// ------------------------------------------------------------------ Install

// The Install page's opening line under its title.
function installLede(listed, loc) {
  if (!listed) return loc.p("Vanguard is going to be on CurseForge. Once it's listed, you'll install and update it through CurseForge. It isn't listed yet, and this site doesn't offer it as a download.");
  return WAGO_URL ? loc.p("Vanguard is on CurseForge and Wago. Install and update it through CurseForge: the CurseForge app or the CurseForge website.") : loc.p("Vanguard is on CurseForge. Install and update it through CurseForge: the CurseForge app or the CurseForge website.");
}

// "CurseForge" or "CurseForge or Wago": the stores Vanguard is on.
const storesOr = (loc) => (WAGO_URL ? loc.p("CurseForge or Wago") : "CurseForge");

// Install through CurseForge (the app, the website, Wago).
function installStores(listed, loc) {
  return `<ul>
  <li>${loc.p("<strong>With the CurseForge app:</strong> find Vanguard in the app and install it. The app puts it in your AddOns folder and can keep it up to date.")}</li>
  <li>${loc.p("<strong>From the CurseForge website:</strong> Vanguard's page there offers its files.")} ${listed ? loc.p("The button above goes to that page.") : loc.p("When it's listed, the button above turns into a link to that page.")} ${loc.p(`Then follow the steps under <a href="#by-hand">If you install by hand</a>.`)}</li>
${WAGO_URL ? `  <li>${loc.p(`<strong>From Wago Addons:</strong> <a href="{url}" rel="noopener">Vanguard's Wago page</a> offers the same files, for the Wago app or by hand.`, { url: esc(WAGO_URL) })}</li>
` : ""}</ul>
<p>${loc.p(`Then turn it on at character select (<strong>AddOns</strong>, tick <strong>Vanguard</strong>), log in, and type <code>/vg</code> in chat to open the options. See <a href="/start/">Getting started</a>.`)}</p>
${listed ? "" : `<p class="small">${loc.p("To be confirmed: the exact steps for the WoW Forever client in the CurseForge app will be written here once Vanguard is listed.")}</p>`}`;
}

// The by-hand step that says where the folder goes: the README's AddOns path, with the
// Retail client folder it names; without that line, a plain pointer to the AddOns folder.
function installFolder(where, loc) {
  if (!where) return loc.p("<strong>Put the <code>Vanguard</code> folder in your AddOns folder</strong>, the <code>Interface/AddOns</code> folder of your game client.");
  return loc.p("<strong>Put the <code>Vanguard</code> folder in your AddOns folder:</strong> <code>{path}</code>. On Retail the client folder is <code>{retail}</code>; on WoW Forever it is your Forever client's folder, the one with <code>Interface/AddOns</code> in it.", { path: esc(where[1]), retail: esc(where[2]) });
}

// Installing from the zip by hand.
function installByHand(where, loc) {
  return `<p>${loc.p("For when you take the file from Vanguard's {stores} page instead of using an app.", { stores: storesOr(loc) })}</p>
<ol class="steps">
  <li>${loc.p("<strong>Unzip the file.</strong> Inside is one folder called <code>Vanguard</code>.")}</li>
  <li>${installFolder(where, loc)}</li>
  <li>${loc.p("<strong>Switch it on at character select:</strong> open <strong>AddOns</strong> and tick <strong>Vanguard</strong>, then log in.")}</li>
  <li>${loc.p(`Type <code>/vg</code> in chat to open the options. See <a href="/start/">Getting started</a>.`)}</li>
</ol>`;
}

// Updating, and the note for players coming from ForeverUI.
function installUpdate(loc) {
  return `<p>${loc.p("<strong>With the {stores} app:</strong> update Vanguard there when a new version is out.", { stores: storesOr(loc) })}</p>
<p>${loc.p("<strong>By hand:</strong>")}</p>
<ol class="steps">
  <li>${loc.p("Log out of the game (or close it).")}</li>
  <li>${loc.p("Delete the old <code>Vanguard</code> folder from your AddOns folder.")}</li>
  <li>${loc.p("Unzip the new version and put its <code>Vanguard</code> folder in the same place.")}</li>
</ol>
<p>${loc.p("Your settings are kept: the game saves them outside the addon folder, so a new <code>Vanguard</code> folder doesn't touch them.")}</p>
<div class="notice" id="renamed"><p>${loc.p("<strong>Coming from ForeverUI?</strong> Vanguard was called ForeverUI up to v0.3.0. It was renamed because another, unrelated addon is published under that name. The settings file is named after the addon, so your settings don't move over by themselves: before you update, type <code>/fui export</code> in game and keep the text; after updating, type <code>/vg import</code> and paste it (text from ForeverUI imports fine). Then delete the old <code>ForeverUI</code> folder from your AddOns folder.")}</p></div>
<p>${loc.p(`The <a href="/changelog/">Changelog</a> says what changed in each release.`)}</p>`;
}

// Uninstalling, or keeping the game's version of one part.
function installRemove(loc) {
  return `<p>${loc.p("Remove Vanguard in the {stores} app, or delete the <code>Vanguard</code> folder from your AddOns folder. To turn it off for a while instead, untick it under <strong>AddOns</strong> at character select.", { stores: storesOr(loc) })}</p>
<p>${loc.p(`To go back to the game's own version of just one part (say, its action bars), you don't need to uninstall: turn that module off under <strong>/vg → {modules}</strong> and reload. See <a href="/help/#one-feature">Troubleshooting</a>.`, { modules: esc(loc.addon("Modules")) })}</p>`;
}

export function installPage(model, loc = EN) {
  const { rel } = model;
  const where = rel.readme.match(/unzip the `Vanguard` folder into your client's AddOns folder: `([^`]+)`, where the client folder is [^`]*`([^`]+)` for Retail/);
  const listed = !!CURSEFORGE_URL;
  return {
    path: "/install/",
    title: "Install & Update",
    description: listed ? loc.p("How to install, update and remove Vanguard: through CurseForge or Wago.") : loc.p("How to install, update and remove Vanguard: through CurseForge once it's listed."),
    translated: true,
    body: `${pageHero(loc.t("title./install/"), installLede(listed, loc))}
${curseforgeBox(model, { loc })}
${disclosure({ id: "curseforge", title: loc.p("Install through CurseForge"), open: "always", body: installStores(listed, loc) })}
${disclosure({ id: "by-hand", title: loc.p("If you install by hand"), open: "always", body: installByHand(where, loc) })}
${disclosure({ id: "update", title: loc.p("Update"), body: installUpdate(loc) })}
${disclosure({ id: "uninstall", title: loc.p("Uninstall"), body: installRemove(loc) })}
${supportAsk("install", loc.p("Vanguard is free and built by one person. If it saved you an evening of setting up your UI,"), undefined, loc.p("Say thanks on Ko-fi"))}`,
  };
}

// ------------------------------------------------------------------ Getting started

// A message or label quoted from one addon file: each string part must appear in that
// file word for word (else the build stops); a { v } part is a placeholder like <name>.
export function says(text, file, ...parts) {
  return parts.map((p) => {
    if (typeof p !== "string") return `&lt;${esc(p.v)}&gt;`;
    if (!(text || "").includes(p)) throw new Error(`${file}: "${p}" not found in the addon source`);
    return esc(p);
  }).join("");
}

// The same, or null when a part is missing (for text that may only exist in one release).
export function saysIf(text, file, ...parts) {
  try { return says(text, file, ...parts); } catch { return null; }
}

// A button or field label: the build stops unless the file has it as a whole quoted string.
export function label(text, file, name) {
  says(text, file, `"${name}"`);
  return esc(name);
}

// A number read from a file by a regex with one capture group (the build stops when it's missing).
function num(text, file, re) {
  const m = (text || "").match(re);
  if (!m) throw new Error(`${file}: ${re} not found in the addon source`);
  return m[1];
}

// The setup wizard's addon words in the page's language: lab() a button or label (checked
// by label()), say() a whole message (checked by says()), A() a text the extractor read.
function setupWords(S, loc) {
  const A = (text) => esc(loc.addon(text || ""));
  const lab = (text, file, name) => {
    label(text, file, name);
    return A(name);
  };
  const say = (text, file, part) => {
    says(text, file, part);
    return A(part);
  };
  return { A, lab, say, s: (part) => say(S, "Core/Setup.lua", part) };
}

// The names of the options pages the prose points to (General → Look, General → Layout), as the
// addon's own words in the page's language; the prose carries them as {general}, {look}, {layout}.
function pageNames(loc) {
  return { general: esc(loc.addon("General")), look: esc(loc.addon("Look")), layout: esc(loc.addon("Layout")) };
}

// A setup text with named slots, in the page's language: the addon's translation of the
// sentence, filled; the English the extractor made when the source has no named sentence.
function namedText(named, values, english, loc) {
  if (!named) return english;
  return loc.addon(named).replace(/\{(\w+)\}/g, (all, k) => (values[k] !== undefined ? String(values[k]) : all));
}

// The wizard's first paragraphs: what it is, its steps and buttons, and combat.
function wizardIntro(setup, inRel, w, loc) {
  const { A, lab } = w;
  const S = w.S;
  const n = setup.steps.length;
  const caption = namedText(setup.named.caption, { step: 1, count: n, name: loc.addon(setup.steps[0]) }, setup.caption.replace("%d", 1).replace("%d", n).replace("%s", setup.steps[0]), loc);
  const next = lab(S, "Core/Setup.lua", "Next"), done = lab(S, "Core/Setup.lua", "Done"), back = lab(S, "Core/Setup.lua", "Back");
  return `${inRel ? "" : `<p>${loc.p("<strong>The setup wizard isn't in the current release.</strong> It's ready for the next release, and this is what it will do.")}</p>`}
<p>${loc.p("The first time you log in on an account, a window called “{title}” opens. It has {n} steps: {steps}. The line under the title says where you are, for example “{caption}”. <strong>{next}</strong> goes on (on the last step it reads <strong>{done}</strong>) and <strong>{back}</strong> goes back a step.", { title: A(setup.title), n, steps: setup.steps.map((x) => A(x)).join(", "), caption: esc(caption), next, done, back })}${setup.later ? ` ${loc.p("On the first step, <strong>{skip}</strong> ends it without changing anything.", { skip: lab(S, "Core/Setup.lua", "Skip setup") })}` : ""}</p>
<p>${loc.p("It never opens during a fight. If you're in combat it says “{combat}” and waits. If a fight starts while it's open, it gets out of the way and comes back on the same step when the fight is over.", { combat: A(setup.combat) })}</p>`;
}

// Whether the wizard opens on Keep my current layout and Keep my current sizes, the first time too (a release
// before that picked your role's layout and your screen's preset on a first run).
function opensOnKeep(S) {
  return /state\.layout, state\.screen[^=\n]*= "keep", (?:"keep"|startScreen\(\))/.test(S);
}

// Whether the screen step opens on your screen's preset on the account's first run and on Keep after (1.2.0 on).
function screenFirstRun(S) {
  return /state\.layout, state\.screen[^=\n]*= "keep", startScreen\(\)/.test(S);
}

// The words the wizard puts after the layout for your role ("your role"), from the whole Locales key so a translation is found.
function yourRoleWord(S, loc) {
  says(S, "Core/Setup.lua", "{layout}  ·  your role");
  return esc(loc.addon("{layout}  ·  your role").split("·").pop().trim());
}

// Step 1: the layout question and the layouts table.
function wizardLayoutStep(setup, w, loc) {
  const { A, lab } = w;
  const layoutName = (key) => A(setup.layouts.find((l) => l.key === key)?.text || "");
  // Keep my current layout (moves nothing), picked when setup runs again; null before it came in.
  const keepLayout = setup.layouts.some((l) => l.key === "keep") ? layoutName("keep") : null;
  const oldPick = () => loc.p("The first time, <strong>{healing}</strong> is picked if you're a healer (by your specialization, or else your group role) and <strong>{damage}</strong> otherwise; when you run it again, <strong>{keep}</strong> is picked, so clicking through moves nothing.", { healing: layoutName("healing"), damage: layoutName("damage"), keep: keepLayout });
  const picked = keepLayout && !opensOnKeep(w.S) ? oldPick() : keepLayout
    ? loc.p("It opens on <strong>{keep}</strong>, the first time too, so clicking through moves nothing. The layout for your role is marked “{mark}”: <strong>{healing}</strong> for a healer, <strong>{tank}</strong> for a tank (by your specialization, or else your group role) and <strong>{damage}</strong> for anyone else.", { keep: keepLayout, mark: yourRoleWord(w.S, loc), healing: layoutName("healing"), tank: layoutName("tank"), damage: layoutName("damage") })
    : loc.p("<strong>{layout}</strong> is picked when the window opens.", { layout: layoutName(setup.layouts[0].key) });
  const head = [loc.p("Layout"), loc.p("What it does")];
  return `<h3 id="setup-layout">${loc.p("Step 1 · {name}", { name: A(setup.steps[0]) })}</h3>
<p>${loc.p("It asks: “{question}”", { question: A(setup.questions[0] || "") })} ${picked} ${loc.p("Click a layout to see what it does under the list. Your choice takes effect when you click <strong>{next}</strong>.", { next: lab(w.S, "Core/Setup.lua", "Next") })}</p>
<div class="table-wrap"><table class="stack"><thead><tr><th scope="col">${head[0]}</th><th scope="col">${head[1]}</th></tr></thead><tbody>
${setup.layouts.map((l, i) => `<tr${l.nextOnly ? ' data-avail="next"' : ""}><td data-label="${head[0]}"><strong>${A(l.text)}</strong>${i === 0 && !keepLayout ? ` <span class="badge plain">${loc.p("Default")}</span>` : ""}${l.nextOnly ? ` ${nextBadge(loc)}` : ""}</td><td data-label="${head[1]}">${A(l.hint)}</td></tr>`).join("\n")}
</tbody></table></div>
<ul>
  <li>${loc.p("<strong>{healing}</strong> also turns on the raid frames and click casting if they were off.", { healing: layoutName("healing") })}</li>
  <li>${loc.p("Each layout first puts back anything another layout moved, so picking <strong>{damage}</strong> later undoes the others.", { damage: layoutName("damage") })}</li>
</ul>`;
}

// The word the wizard puts after the size it detects ("your screen"), from the whole Locales key so a translation is found.
function yourScreenWord(setup, loc) {
  if (!setup.yourScreen) throw new Error("Core/Setup.lua: the \"your screen\" size label was not found in the addon source");
  return esc(loc.addon(setup.yourScreen).split("·").pop().trim());
}

// The Fit my screen row, offered on a screen narrower than the layout is made for; "" when the source has no Fit.
function fitRow(S, w, loc, row) {
  if (!saysIf(S, "Core/Setup.lua", "Fit my screen")) return "";
  const canvas = num(S, "Core/Setup.lua", /S\.MIN_CANVAS_W = (\d+)/);
  const min = Math.round(Number(num(S, "Core/Setup.lua", /S\.UI_SCALE = \{ min = ([\d.]+)/)) * 100);
  const text = loc.p("Offered only on a screen narrower than the layout is made for ({canvas} UI units wide at your UI scale now), such as a 16:10, 4:3 or 5:4 screen: sets the game's UI scale that makes it {canvas} units wide (never under {min}%) and keeps every size as it is. On such a screen, a preset's UI scale is never higher than that one.", { canvas: esc(canvas), min });
  return `${row(w.lab(S, "Core/Setup.lua", "Fit my screen"), text)}\n`;
}

// Step 2: the screen question and the presets table.
function wizardScreenStep(setup, w, loc) {
  const { A, lab } = w;
  const S = w.S;
  const wide = num(S, "Core/Setup.lua", /if w \/ h >= ([\d.]+) then return "ultrawide"/);
  const tall4k = num(S, "Core/Setup.lua", /if h >= (\d+) then return "4k"/);
  const tall1440 = num(S, "Core/Setup.lua", /return h >= (\d+) and "1440"/);
  const pixel = w.say(w.O, "Core/Options.lua", "Pixel-perfect scale");
  const scr = (key) => A(setup.screens.find((p) => p.key === key)?.text || "");
  const screenRow = (p) => `${A(p.text)} (${p.w} x ${p.h})`;
  const keepHint = namedText(setup.named.keep, { owner: loc.addon(setup.named.owner || "") }, setup.keepHint, loc);
  const head = [loc.p("Choice"), loc.p("What it sets")];
  const row = (choice, sets, fresh = false) => `<tr${fresh ? ' data-avail="next"' : ""}><td data-label="${head[0]}"><strong>${choice}</strong>${fresh ? ` ${nextBadge(loc)}` : ""}</td><td data-label="${head[1]}">${sets}</td></tr>`;
  const presets = loc.p("It opens on <strong>{keep}</strong>, the first time too, and marks the preset for your screen “{yours}”: <strong>{ultrawide}</strong> for a screen at least {wide} times as wide as it is tall; otherwise by height: <strong>{k4}</strong> from {tall4k} pixels tall, <strong>{q1440}</strong> from {tall1440}, and <strong>{hd}</strong> from {below}.", { keep: A(setup.keepText), yours: yourScreenWord(setup, loc), ultrawide: scr("ultrawide"), wide: esc(wide), k4: scr("4k"), tall4k: esc(tall4k), q1440: scr("1440"), tall1440: esc(tall1440), hd: scr("1080"), below: esc(setup.keepBelow) });
  const small = loc.p("A screen under {below} pixels tall gets no mark.", { below: esc(setup.keepBelow) });
  const fit = saysIf(S, "Core/Setup.lua", "Fit my screen") ? lab(S, "Core/Setup.lua", "Fit my screen") : null;
  const firstRun = screenFirstRun(S) ? `${loc.p("On your first run it opens on the preset for your screen, marked “{yours}”: <strong>{ultrawide}</strong> for a screen at least {wide} times as wide as it is tall; otherwise by height: <strong>{k4}</strong> from {tall4k} pixels tall, <strong>{q1440}</strong> from {tall1440}, and <strong>{hd}</strong> from {below}.", { yours: yourScreenWord(setup, loc), ultrawide: scr("ultrawide"), wide: esc(wide), k4: scr("4k"), tall4k: esc(tall4k), q1440: scr("1440"), tall1440: esc(tall1440), hd: scr("1080"), below: esc(setup.keepBelow) })} ${fit
    ? loc.p("On a shorter screen it opens on <strong>{fit}</strong> where that is offered, else on <strong>{keep}</strong>, and whenever you run setup again it opens on <strong>{keep}</strong>.", { fit, keep: A(setup.keepText) })
    : loc.p("On a shorter screen, and whenever you run setup again, it opens on <strong>{keep}</strong>.", { keep: A(setup.keepText) })}` : null;
  const oldPicks = opensOnKeep(S) ? null : `${loc.p("The wizard picks the preset for your screen when it opens and marks it “{yours}”: <strong>{ultrawide}</strong> for a screen at least {wide} times as wide as it is tall; otherwise by height: <strong>{k4}</strong> from {tall4k} pixels tall, <strong>{q1440}</strong> from {tall1440}, and <strong>{hd}</strong> from {below}.", { yours: yourScreenWord(setup, loc), ultrawide: scr("ultrawide"), wide: esc(wide), k4: scr("4k"), tall4k: esc(tall4k), q1440: scr("1440"), tall1440: esc(tall1440), hd: scr("1080"), below: esc(setup.keepBelow) })} ${loc.p("On a screen under {below} pixels tall, <strong>{keep}</strong> is picked, and so it is whenever you run setup again.", { below: esc(setup.keepBelow), keep: A(setup.keepText) })}`;
  return `<h3 id="setup-screen">${loc.p("Step 2 · {name}", { name: A(setup.steps[1]) })}</h3>
<p>${loc.p("It asks: “{question}”", { question: A(setup.questions[1] || "") })} ${firstRun || oldPicks || `${presets} ${small}`} ${loc.p("Your choice takes effect when you click <strong>{next}</strong>.", { next: lab(S, "Core/Setup.lua", "Next") })}</p>
<div class="table-wrap"><table class="stack"><thead><tr><th scope="col">${head[0]}</th><th scope="col">${head[1]}</th></tr></thead><tbody>
${setup.screens.map((p) => row(screenRow(p), esc(namedText(setup.named.hint, p.values, p.hint, loc)), p.nextOnly)).join("\n")}
${setup.pixelText ? `${row(A(setup.pixelText), loc.p("Leaves the game's UI scale alone and turns on <strong>{pixel}</strong> under {general} → {look} instead.", { pixel, ...pageNames(loc) }))}\n` : ""}${fitRow(S, w, loc, row)}${row(A(setup.keepText), esc(keepHint))}
</tbody></table></div>
<p>${loc.p("The UI scale a preset sets is the game's own UI scale (the one in the game's graphics settings). It changes once you're out of combat, and choosing a preset turns off <strong>{pixel}</strong> under <strong>{general} → {look}</strong>.", { pixel, ...pageNames(loc) })} ${A(setup.reloadTile)}</p>`;
}

// A wizard step's number: its place in the addon's list of steps (a release before the list named its
// steps by key falls back to the number the step always had).
function stepNumber(setup, key, fallback) {
  const at = (setup.stepKeys || []).indexOf(key);
  return at < 0 ? fallback : at + 1;
}

// A step's heading, numbered from the addon's own list of steps.
function stepHeading(setup, key, fallback, id, loc, w) {
  const n = stepNumber(setup, key, fallback);
  return `<h3 id="${id}">${loc.p("Step {n} · {name}", { n, name: w.A(setup.steps[n - 1]) })}</h3>`;
}

// Step 3: the look.
function wizardLookStep(setup, w, loc) {
  const { A, lab } = w;
  return `${stepHeading(setup, "look", 3, "setup-look", loc, w)}
<ul>
  <li>${loc.p(`<strong>{accent}:</strong> click a swatch to change the accent color right away. They're the same colors as in <a href="#accent">Pick an accent color</a> below.`, { accent: lab(w.S, "Core/Setup.lua", "Accent") })}</li>
  <li>${loc.p("<strong>{style}:</strong> three small raid tiles, each drawn in its style. Click one to switch to it right away: {styles}.", { style: lab(w.S, "Core/Setup.lua", "Raid frame style"), styles: setup.styles.map((x, i) => { const one = `<strong>${A(x[2])}</strong> (${A(x[1])})`; return x.nextOnly ? nextOnly(`${i ? ", " : ""}${one}`) : `${i ? ", " : ""}${one}`; }).join("") })}</li>
</ul>
`;
}

// A guided row's mark: recommended outright, recommended by your role or client, or only offered.
function guideMark(row, loc) {
  const marks = { yes: "recommended", some: "recommended depending on your role or your client", "": "offered, not recommended" };
  return loc.p(marks[row.mark]);
}

// The guided steps (Comfort, Game settings, Helpers, Combat), from Core/SetupGuide.lua: what each asks and its
// rows, each caption quoted from the addon and marked as the addon marks it.
function wizardGuideSteps(setup, w, loc) {
  if (!setup.guide) return "";
  const { A, say } = w;
  const text = w.G;
  const use = w.lab(text, "Core/SetupGuide.lua", "Use recommended");
  const steps = ["comfort", "game", "helpers", "combat"].filter((k) => setup.guide.steps[k]);
  const one = (key) => {
    const g = setup.guide.steps[key];
    const rows = g.rows.map((r) => `<li${r.nextOnly ? ' data-avail="next"' : ""}>${r.nextOnly ? A(r.caption) : say(text, "Core/SetupGuide.lua", r.caption)} <em>(${guideMark(r, loc)})</em>${r.nextOnly ? ` ${nextBadge(loc)}` : ""}</li>`).join("\n");
    return `${stepHeading(setup, key, 0, `setup-${key}`, loc, w)}
<p>${loc.p("It asks: “{question}”", { question: A(g.question) })}</p>
<ul>
${rows}
</ul>`;
  };
  const first = loc.p("The first run starts Vanguard's own rows on their recommended value and the game's own settings on what the game has now. When you run setup again, every row starts on what you have now, so clicking through changes nothing. A switch only stages your pick: leaving the step applies the picks that differ from what is set, after a backup of your profile.");
  const useLine = loc.p("<strong>{use}</strong> under a step's rows gives every row that has a recommendation its recommended value; a row that is only offered stays as you picked it.", { use });
  return `${steps.map(one).join("\n\n")}
<p>${first}</p>
<p>${useLine}</p>
`;
}

// Step 8: moving frames.
function wizardMoveStep(setup, w, loc) {
  const { A } = w;
  return `${stepHeading(setup, "move", 4, "setup-move", loc, w)}
<p>${loc.p("On this step your frames are unlocked, and the wizard says:")}</p>
<ul>${setup.moveLines.map((l) => `<li>${loc.quote(A(l))}</li>`).join("")}</ul>
<p>${loc.p("Arrow keys are <kbd>←</kbd> <kbd>↑</kbd> <kbd>→</kbd> <kbd>↓</kbd>; hold <kbd>Shift</kbd> to move 10 px at a time.")}</p>
`;
}

// The last step, All set: its line with and without changes, and Undo setup.
function wizardDoneStep(setup, w, loc) {
  const g = setup.guide;
  if (!g || !g.doneChanged || !stepNumber(setup, "done", 0)) return "";
  const { A, lab } = w;
  const undo = lab(w.G, "Core/SetupGuide.lua", "Undo setup");
  return `${stepHeading(setup, "done", 0, "setup-done", loc, w)}
<p>${loc.p("It lists what the run changed under the line “{changed}”, or says “{same}” when it changed nothing. While there is a change, <strong>{undo}</strong> sits under the list; it asks first, then puts back what this run changed and the profile as it was.", { changed: A(g.doneChanged), same: A(g.doneSame), undo })}</p>
`;
}

// The extra step a new character gets (the profile question), when the source has it.
function wizardProfileStep(setup, w, loc) {
  if (!setup.profileQuestion) return "";
  const { A, lab } = w;
  const S = w.S;
  // The two choices as the addon writes them, with <name> and <character> where it fills a name.
  const own = says(S, "Core/Setup.lua", "A profile of its own: ");
  const shareText = namedText("Share profile {profile} with your other characters", { profile: "<em>name</em>" }, "", loc);
  const ownText = namedText("A profile of its own: {profile}", { profile: "<em>character</em>" }, own, loc);
  const copy = namedText("Starts as a copy of {profile}; changes here stay on this character.", { profile: loc.p("the shared one") }, "", loc);
  return `<h3 id="setup-profile">${loc.p("A new character: the {name} step", { name: A(setup.profileName) })}</h3>
<p>${loc.p("Once setup is finished on your account, each new character gets it too, with one more step first. It asks: “{question}” and offers two choices:", { question: A(setup.profileQuestion) })}</p>
<ul>
  <li><strong>${loc.quote(loc.english ? `${says(S, "Core/Setup.lua", "Share profile ")}<em>name</em>${says(S, "Core/Setup.lua", " with your other characters")}` : shareText)}</strong>: ${w.s("Changes here change them too.")}</li>
  <li><strong>${loc.quote(loc.english ? `${own}<em>character</em>` : ownText)}</strong>: ${loc.english ? `a profile named after the character. It ${says(S, "Core/Setup.lua", "Starts as a copy of ").toLowerCase()}the shared one${says(S, "Core/Setup.lua", "; changes here stay on this character.")}` : `${loc.p("a profile named after the character.")} ${copy}`} ${loc.p("Once it's made, <strong>{back}</strong> doesn't return to this step.", { back: lab(S, "Core/Setup.lua", "Back") })}</li>
</ul>
<p>${loc.p("Characters that played before this step came in aren't asked.")}</p>

`;
}

// The question after the first Done, which suggests keeping a profile string outside the game; "" when the source has none.
function exportAsk(S, w, loc) {
  const ask = (S.match(/S\.EXPORT_ASK = "([^"]+)"/) || [])[1];
  if (!ask) return "";
  return `<p>${loc.p("When you finish setup for the first time with <strong>{done}</strong>, it asks: “{ask}” <strong>{export}</strong> shows your whole profile as a string to copy.", { done: w.lab(S, "Core/Setup.lua", "Done"), ask: w.A(ask), export: w.lab(S, "Core/Setup.lua", "Export") })}</p>\n`;
}

// Finishing: what Done and Skip do, and the reload question.
function wizardFinish(setup, w, loc) {
  const { A, lab } = w;
  const S = w.S;
  const done = lab(S, "Core/Setup.lua", "Done");
  const reloadAsk = (why) => {
    says(w.D, "Core/Dialog.lua", " Reload the UI now to apply it?");
    return esc(namedText("{why} Reload the UI now to apply it?", { why: loc.addon(why) }, `${why} Reload the UI now to apply it?`, loc));
  };
  const healing = A(setup.layouts.find((l) => l.key === "healing")?.text || "");
  const ends = setup.later
    ? `<p>${loc.p("<strong>{done}</strong> finishes it, and so does <strong>{skip}</strong>; both lock your frames again, and chat says “{again}”", { done, skip: lab(S, "Core/Setup.lua", "Skip setup"), again: A(setup.again) })}</p>
<p>${loc.p("The window's close button and <kbd>Escape</kbd> only close it. Until it's finished, it opens again at your next login, and chat says “{later}”", { later: A(setup.later) })}</p>
<p>${loc.p("To run it again, type <code>/vg setup</code> or click <strong>{run}</strong> under <strong>{general} → {layout}</strong> in <code>/vg</code>.", { run: lab(w.O, "Core/Options.lua", "Run setup"), ...pageNames(loc) })}</p>`
    : `<p>${loc.p("<strong>{done}</strong>, the window's close button and <kbd>Escape</kbd> all end the wizard and lock your frames again. It doesn't come back by itself; type <code>/vg setup</code> to run it again.", { done })}</p>`;
  return `<h3 id="setup-finish">${loc.p("Finishing")}</h3>
${ends}
${exportAsk(S, w, loc)}<p>${loc.p("Then, if the run changed something that shows only after a reload, it offers one, with <strong>{reload}</strong> and <strong>{later}</strong> buttons, and says why, for example:", { reload: lab(w.D, "Core/Dialog.lua", "Reload"), later: lab(w.D, "Core/Dialog.lua", "Later") })}</p>
<ul>
  <li>${loc.quote(reloadAsk(setup.reloadModule))} ${loc.p("(for example after <strong>{healing}</strong> turned the raid frames on)", { healing })}</li>
  <li>${loc.quote(reloadAsk(setup.reloadTile))}</li>
</ul>
${shotFigure(shotByFile("02-setup-wizard"), { loc })}`;
}

// The release's list with the entries only the next release has added, each marked nextOnly.
function withNextEntries(relList, nextList, same) {
  const old = (relList || []).map((x) => ({ ...x }));
  const added = (nextList || []).filter((x) => !old.some((o) => same(o, x))).map((x) => ({ ...x, nextOnly: true }));
  return [...old, ...added];
}

// The wizard as the release has it, with what only the next release adds marked nextOnly (a layout, a screen
// preset, a raid style, a guided row), so the page shows it only when asked to show what's coming.
function mergeSetup(rel, next) {
  const sameKey = (a, b) => a.key === b.key;
  const guide = rel.guide && next.guide ? { ...rel.guide, steps: Object.fromEntries(Object.entries(rel.guide.steps).map(([k, g]) => [k, { ...g, rows: withNextEntries(g.rows, next.guide.steps[k]?.rows, sameKey) }])) } : rel.guide;
  return { ...rel, guide, layouts: withNextEntries(rel.layouts, next.layouts, sameKey), screens: withNextEntries(rel.screens, next.screens, sameKey), styles: withNextEntries(rel.styles.map((x) => ({ key: x[0], row: x })), next.styles.map((x) => ({ key: x[0], row: x })), sameKey).map((x) => Object.assign(x.row.slice(), { nextOnly: x.nextOnly })) };
}

// The setup wizard section (from Core/Setup.lua), when the source has one. It reads the current release's
// wizard (words and messages checked against that release's files); what only the next release has is tagged.
function wizardSection(relSetup, nextSetup, read, loc) {
  if (!nextSetup) return "";
  const inRel = !!relSetup;
  const setup = inRel ? mergeSetup(relSetup, nextSetup) : nextSetup;
  const reader = inRel ? read.rel : read.next;
  const S = reader("Core/Setup.lua");
  const w = { ...setupWords(S, loc), S, G: reader("Core/SetupGuide.lua"), D: reader("Core/Dialog.lua"), O: reader("Core/Options.lua") };
  const body = `${wizardIntro(setup, inRel, w, loc)}

${wizardLayoutStep(setup, w, loc)}

${wizardScreenStep(setup, w, loc)}

${wizardLookStep(setup, w, loc)}
${wizardGuideSteps(setup, w, loc)}
${wizardMoveStep(setup, w, loc)}
${wizardDoneStep(setup, w, loc)}
${wizardProfileStep(setup, w, loc)}${wizardFinish(setup, w, loc)}`;
  return disclosure({ id: "setup-wizard", title: loc.p("The setup wizard"), open: "always", next: !inRel, meta: inRel ? loc.pn({ one: "{n} step", other: "{n} steps" }, setup.steps.length) : nextBadge(loc), body });
}

// Getting started's glance strip: the four commands to know.
function startGlance(rel, next, loc) {
  const setupLine = loc.p("<code>/vg setup</code> runs the wizard");
  return glance([loc.p("<code>/vg</code> opens the options"), loc.p("<code>/vg unlock</code> moves frames"), loc.p("<code>/vg accent</code> picks a color"), next.setup ? (rel.setup ? setupLine : nextOnly(`${setupLine} ${nextBadge(loc)}`)) : ""]);
}

// Opening the options window, three ways, and its search.
function startOptions(model, read, loc) {
  const { rel, next } = model;
  const OW = read.next("Core/OptionsWindow.lua");
  const GM = read.next("Core/GameMenu.lua");
  const gameMenu = next.has("Core/GameMenu.lua") && !rel.has("Core/GameMenu.lua");
  const lab = (text, file, name) => (label(text, file, name), esc(loc.addon(name)));
  const escapeMenu = loc.p("Press <kbd>Escape</kbd> to open the game menu, then click the <strong>{button}</strong> button at the top of the Escape menu, or just under it where your client's menu can't take new buttons.", { button: lab(GM, "Core/GameMenu.lua", "Vanguard") });
  says(OW, "Core/OptionsWindow.lua", "Some changes need a reload");
  const oldReload = saysIf(read.rel("Core/OptionsWindow.lua") || "", "Core/OptionsWindow.lua", "if ReloadUI then ReloadUI()");
  return `<ol class="steps">
  <li>${loc.p("Type <code>/vg</code> (or <code>/vanguard</code>) in chat. Type <code>/vg</code> again to close it.")}</li>
  <li>${loc.p("Left-click Vanguard on the game's addons button by the minimap. Right-click it instead to turn move mode on or off.")}</li>
  ${gameMenu ? `<li data-avail="next">${escapeMenu} ${nextBadge(loc)}</li>` : `<li>${escapeMenu}</li>`}
</ol>
<p>${loc.p("The options window has a page for each area. To find a setting, type in <strong>{search}</strong> at the top: the settings that match are listed under it, each with its page. Click one, or press <kbd>Enter</kbd> for the first, to open its page with the setting marked; type “{changed}” to list every setting you've changed from its default. Some changes need a reload; the window then says “{notice}” and shows a <strong>{reload}</strong> button.", { search: lab(OW, "Core/OptionsWindow.lua", "Search settings"), changed: lab(read.next("Core/OptionsSearch.lua"), "Core/OptionsSearch.lua", "changed"), notice: esc(loc.addon("Some changes need a reload")), reload: lab(OW, "Core/OptionsWindow.lua", "Reload now") })}${oldReload ? ` ${loc.p(`In v{version}, type <code>/reload</code> in chat instead: that release's button asks the game to reload directly, and WoW Forever blocks that for addons (see <a href="/help/#reload">Troubleshooting</a>).`, { version: esc(model.version) })}` : ""} ${loc.p(`Every page and setting is listed on <a href="/settings/">Settings</a>.`)}</p>`;
}

// Moving frames: unlock, drag or nudge, anchors, lock; the grid and snapping.
function startMove(model, read, loc) {
  const O = read.next("Core/Options.lua");
  const P = read.next("Core/MoverPopover.lua");
  const bar = read.next("Core/UnlockBar.lua");
  label(O, "Core/Options.lua", "Move frames");
  for (const name of ["Anchor to", "Scale %", "Opacity %", "Match width", "Match height"]) label(P, "Core/MoverPopover.lua", name);
  const lab = (name) => (label(bar, "Core/UnlockBar.lua", name), esc(loc.addon(name)));
  return `<ol class="steps">
  <li>${loc.p("Type <code>/vg unlock</code> (or <code>/vg move</code>), or click <strong>{button}</strong> under <strong>{general} → {layout}</strong>. Every Vanguard frame gets a drag handle.", { button: esc(loc.addon("Move frames")), ...pageNames(loc) })}</li>
  <li>${loc.p("Drag a handle to move that frame. Or click a handle, then use the arrow keys to nudge it (hold <kbd>Shift</kbd> to move 10 px).")}</li>
  <li>${loc.p("Right-click a handle for its exact anchor and offsets, the frame it's anchored to, its scale and opacity, and whether it matches another frame's width or height.")}</li>
  <li>${loc.p("When you're done, click <strong>{save}</strong> on the bar at the top of the screen, or type <code>/vg lock</code>. <strong>{exit}</strong> puts every frame back where it was when you unlocked.", { save: lab("Save and lock"), exit: lab("Exit without saving") })}</li>
</ol>
<p>${loc.p("While you're moving frames, a grid shows behind them (<code>/vg grid [size|on|off]</code>, 8 to 256 px) and a dragged frame snaps to nearby frame edges and the middle of the screen (<code>/vg snap on|off</code>). <code>/vg frames</code> lists the frames you can move, and <code>/vg reset &lt;frame|all&gt;</code> puts one frame (or all of them) back. You can't unlock frames during combat.")}</p>`;
}

// The accent swatches, and keeping the game's version of a part.
function startAccentModules(model, read, loc) {
  const { next } = model;
  const presets = next.theme.presetOrder.map((k) => [k, next.theme.presets[k]]).filter((x) => x[1]);
  const O = read.next("Core/Options.lua");
  const offLine = "A module that's off builds nothing and costs nothing.";
  says(O, "Core/Options.lua", offLine);
  const accent = `<p>${loc.p("Click a swatch under <strong>/vg → {general} → {look}</strong>, or type <code>/vg accent &lt;name&gt;</code> with one of these names (or any color as six hex digits, like <code>ffcc00</code>). <code>/vg accent class</code> makes the accent follow your class color, and <code>/vg accent reset</code> puts the default back.", pageNames(loc))}</p>
<ul class="swatches">${presets.map(([k, hex], i) => `<li class="swatch"><i style="background:${esc(hex)}"></i><span><strong>${esc(k)}</strong>${i === 0 ? ` ${loc.p("(default)")}` : ""} <span class="small">${esc(hex)}</span></span></li>`).join("")}</ul>`;
  const modules = `<p>${loc.p(`Every part of Vanguard is a module you can turn off under <strong>/vg → {modules}</strong> (or type <code>/vg disable &lt;module&gt;</code>, then <code>/reload</code>). The options say: “{line}” The list is on <a href="/features/">Features</a>.`, { modules: esc(loc.addon("Modules")), line: esc(loc.addon(offLine)) })}</p>`;
  return { accent, modules };
}

export function startPage(model, read, loc = EN) {
  const { rel, next } = model;
  const { accent, modules } = startAccentModules(model, read, loc);
  return {
    path: "/start/",
    title: "Getting started",
    description: loc.p("Open the Vanguard options, run the setup wizard, move your frames and pick an accent."),
    translated: true,
    body: `${pageHero(loc.t("title./start/"), loc.p(`After you <a href="/install/">install</a> Vanguard and log in, its frames replace the game's. Here's how to find the options and put things where you want them.`))}
${startGlance(rel, next, loc)}
${disclosure({ id: "options", title: loc.p("Open the options"), open: "always", body: startOptions(model, read, loc) })}
${wizardSection(rel.setup, next.setup, read, loc)}
${disclosure({ id: "move", title: loc.p("Move your frames"), open: "always", body: startMove(model, read, loc) })}
${disclosure({ id: "accent", title: loc.p("Pick an accent color"), open: "always", body: accent })}
${disclosure({ id: "modules", title: loc.p("Keep the game's version of something"), body: modules })}`,
  };
}

// ------------------------------------------------------------------ Features

// True when the addon says a module starts off: its own switches (O.MODULE_LINKS, else on/enabled, else every
// switch in its defaults) are off and its own description says so ("off until", "switch it on").
export function startsOff(m, model) {
  const d = model.next.modules.find((x) => x.name === m.key)?.defaults || {};
  const own = model.next.moduleLinks?.[m.key]?.keys || [["on", "enabled"].find((k) => typeof d[k] === "boolean")];
  const master = own.filter((k) => typeof d[k] === "boolean");
  const flags = master.length ? master.map((k) => d[k]) : Object.values(d).filter((v) => typeof v === "boolean");
  return flags.length > 0 && flags.every((v) => !v) && /off until|switch it on/i.test(m.desc);
}

// The module's longer description, while the README still says what it's written from: { text, current },
// current when the release's README says it too (otherwise it describes the next release only). null when none.
function moreOf(m, model) {
  const entry = MORE[m.key];
  if (!entry || !entry.check.every((c) => readmeSays(model.next.readme, c))) return null;
  return { text: entry.more, current: entry.check.every((c) => readmeSays(model.rel.readme, c)) };
}

// The More paragraph: the release's own, or the next release's behind the Next release badge.
function moreParagraph(more, loc) {
  if (!more) return "";
  if (more.current) return `<p class="mod-more">${esc(loc.p(more.text))}</p>`;
  return nextOnly(`<p class="mod-more">${esc(loc.p(more.text))} ${nextBadge(loc)}</p>`, "div");
}

// The longer paragraph under a module: each sentence the release's README doesn't back is hidden, with the
// Next release badge, until the reader asks for what's coming. "" when the module has none.
function longerParagraph(m, model, loc) {
  const rows = longerRows(m.key, model.rel.readme, model.same);
  if (!rows.length) return "";
  const text = rows.map((r, i) => (r.current ? `${i ? " " : ""}${esc(loc.p(r.s))}` : nextOnly(` ${esc(loc.p(r.s))} ${nextBadge(loc)}`))).join("");
  const body = `<p class="mod-longer">${text}</p>`;
  return rows.some((r) => r.current) ? body : nextOnly(body, "div");
}

// One help line's text in the page's language: the addon translates either the whole line
// (older sources, "frames   list the movable frames") or only its text (newer, with the syntax apart).
function ownHelp(l, loc) {
  if (loc.english || !l.line) return l.text || "";
  const whole = loc.addon(l.line);
  return (whole !== l.line && splitHelp(whole).text) || loc.addon(l.text || "");
}

// A command's help text as the release prints it, in the page's language; the next release's own words
// follow behind the Next release badge when they differ. A command only the next release has is tagged as a whole.
function helpText(model, id, loc) {
  const e = model.commands.entries.find((x) => x.id === id);
  const line = (e?.relLines || e?.nextLines || [])[0] || {};
  const now = ownHelp(line, loc);
  const coming = e?.changed ? ownHelp(e.nextLines[0], loc) : now;
  const next = coming === now ? "" : nextOnly(` ${esc(coming)} ${nextBadge(loc)}`);
  return `${esc(now)}${next}`;
}

// The "Settings / Commands / Turn it off" lines under a module.
function featureFacts(m, model, loc) {
  const rows = [];
  if (m.pages.length) rows.push([loc.p("Settings"), m.pages.map((p) => `<a href="/settings/#${p.id}">${esc(loc.addon(p.title))}</a>`).join(", ")]);
  for (const c of m.commands) rows.push([loc.p("Command"), `<a href="/commands/#cmd-${esc(c)}"><code>/vg ${esc(c)}</code></a> ${helpText(model, c, loc)}`, model.commands.entries.find((x) => x.id === c)?.inRel === false]);
  const where = { modules: esc(loc.addon("Modules")) };
  rows.push([loc.p("Turn it off"), m.live ? loc.p("<strong>/vg → {modules}</strong>", where) : loc.p("<strong>/vg → {modules}</strong>, then reload", where)]);
  const only = (next) => (next ? ' data-avail="next"' : "");
  return `<dl class="facts">${rows.map(([k, v, next]) => `<dt${only(next)}>${k}</dt><dd${only(next)}>${v}</dd>`).join("")}</dl>`;
}

// Where a card's words come from, in plain words (no file names).
function featureSource(m, more, loc) {
  const parts = [loc.p("Vanguard's own Modules page"), m.pages.length && loc.p("its options"), m.commands.length && loc.p("its commands"), more && loc.p("the addon's own feature list")].filter(Boolean);
  return `<p class="small mod-src">${loc.p("Source: {list}.", { list: loc.list(parts) })}</p>`;
}

const FEATURE_SHOTS = {
  UnitFrames: ["01-hud-overview"], Bags: ["10-bags"], MenuStrip: ["11-bag-menu-bar"], Windows: ["12-game-windows"],
  Merchant: ["14-merchant"], AuctionHelper: ["13-auction-house"], QuestDialog: ["15-quest-dialog"], QuestLog: ["16-quest-log"], QuestTracker: ["17-quest-tracker"],
  Errands: ["18-trainer-train-all", "37-flight-timer"], RaidFrames: ["21-raid-preview-25"], PartyExtras: ["20-party-preview"],
  ClickCast: ["22-click-casting"], Nameplates: ["32d-nameplates-enemies", "32e-nameplates-cast"], Meter: ["35-vanguard-meter-dps"],
  CooldownGaps: ["36-cooldown-gaps"],
};

// One module as a card: name, badges, the addon's one-liner, more, and its facts.
function featureCard(m, model, loc) {
  const off = startsOff(m, model) ? ` <span class="badge plain">${loc.t("feat.offBadge")}</span>` : "";
  const more = moreOf(m, model);
  const name = esc(loc.addon(m.name));
  return `<article class="card mod" id="${m.id}" data-module="${esc(m.key)}" data-count${m.inRel ? "" : ' data-avail="next"'}>
  <h3>${name} ${badge(m.inRel, m.inNext, model.version, loc)}${off}</h3>
  ${m.desc ? `<p>${esc(loc.addon(m.desc))}</p>` : ""}
  <details class="mod-details"><summary>${loc.p("More<span class=\"visually-hidden\"> about {name}</span>", { name })}</summary>
  ${(FEATURE_SHOTS[m.key] || []).map((f) => shotFigure(shotByFile(f), { loc })).join("")}
  ${moreParagraph(more, loc)}${longerParagraph(m, model, loc)}
  ${featureFacts(m, model, loc)}
  ${featureSource(m, more, loc)}
  </details>
</article>`;
}

// The feature areas that have modules, in the plan's order, then "Other".
function featureAreas(model) {
  const names = [...AREAS.map(([a]) => a), "Other"];
  return names.map((area) => [area, model.modules.filter((m) => m.area === area)]).filter(([, list]) => list.length);
}

// One area: its heading and its module cards.
function areaSection([area, list], model, loc) {
  const rel = list.filter((m) => m.inRel).length;
  const mods = (n) => loc.pn({ one: "{n} module", other: "{n} modules" }, n);
  const meta = rel === list.length ? mods(rel) : `${mods(rel)}${nextOnly(` ${loc.p("+ {n} next release", { n: list.length - rel })}`)}`;
  const page = `<p class="small area-page"><a href="${areaPath(area)}">${loc.p("Open the {area} page", { area: esc(loc.t(`area.${area}`)) })}</a></p>`;
  return disclosure({ id: `area-${slug(area)}`, title: esc(loc.t(`area.${area}`)), meta, next: rel === 0, cls: "area", body: `${page}\n<div class="mods">${list.map((m) => featureCard(m, model, loc)).join("\n")}</div>` });
}

// An area's own page's path, under Features.
function areaPath(area) {
  return `/features/${slug(area)}/`;
}

// One feature area as a page of its own (/features/unit-frames/): every module card in it, open,
// for a link to just that part of Vanguard. The cards are the same as on Features.
function areaPage([area, list], model, loc) {
  const name = esc(loc.t(`area.${area}`));
  const rel = list.filter((m) => m.inRel).length;
  const facts = [loc.pn({ one: "{n} module", other: "{n} modules" }, rel), rel < list.length ? nextOnly(loc.p("+ {n} next release", { n: list.length - rel })) : "", loc.p(`<a href="/features/">Every area is on Features</a>`)];
  return {
    path: areaPath(area),
    title: loc.t(`area.${area}`),
    description: loc.p("Vanguard's {area} modules: what each one does, and its settings and commands.", { area: loc.t(`area.${area}`) }),
    translated: true,
    body: `${pageHero(name, loc.p("Every module in this part of Vanguard, in the addon's own words. Open <strong>More</strong> on a card for its settings and commands."))}
${glance(facts)}
<div class="mods">${list.map((m) => featureCard(m, model, loc)).join("\n")}</div>`,
  };
}

// Every feature area's own page.
export function areaPages(model, loc = EN) {
  return featureAreas(model).map((g) => areaPage(g, model, loc));
}

// The Features lede, shown in the page hero.
function featuresLede(loc) {
  return loc.t("feat.lede", { modules: esc(loc.addon("Modules")) });
}
// The facts strip under the page hero: the counts, and what the tags mean.
function featuresIntro(model, loc) {
  const count = (f) => model.modules.filter(f).length;
  const more = count((m) => m.inNext && !m.inRel);
  const off = `<span class="badge plain">${loc.t("feat.offBadge")}</span>`;
  return glance([loc.n("feat.inRelease", count((m) => m.inRel), { version: esc(model.version) }), more ? nextOnly(loc.t("glance.more", { n: more })) : "", loc.t("feat.everyOn", { badge: off })]);
}

// The search box over the module cards (site.js, the same one as Commands and Settings).
// It reads each card's whole text, the folded More included, and opens the areas with a match.
function featureSearchBox(model, loc) {
  return `<div class="search" data-target="#mod-list" data-items=".mod" data-groups=".area" data-noun="modules" data-noun-one="module">
  <label for="mod-q" class="search-label visually-hidden">${loc.t("feat.search")}</label>
  <input id="mod-q" type="search" placeholder="${esc(loc.text("feat.placeholder"))}" autocomplete="off">
  ${model.same ? "" : `<div class="filters"><label class="switch"><input type="checkbox" data-filter="next" checked> <span>${loc.t("nextSwitch")}</span></label></div>`}
  <p class="count" aria-live="polite" role="status"></p>
</div>`;
}

// The other addons Vanguard notices at login (Modules/Coexist.lua): what the Coexist module says it does, and what
// happens then. The addons themselves are not named: the site names no other addon (Cliff, 2026-12-03).
function otherAddons(model, loc) {
  const info = model.modules.find((m) => m.key === "Coexist");
  if (!info || !model.overlaps.length) return "";
  return disclosure({ id: "other-addons", title: esc(loc.addon(info.name)), cls: "area", body: `<p>${esc(loc.addon(info.desc))}</p>
<p>${loc.p("When it finds one, Vanguard says so once in chat, and <strong>/vg → {modules}</strong> offers to turn Vanguard's part off or keep both. Nothing changes until you choose.", { modules: esc(loc.addon("Modules")) })}</p>
${sourceNote(loc, ["Modules/Coexist.lua (CX.OVERLAPS)"])}` });
}

// The Features page: one card per module, grouped by area, in the page's language
// (the names and first lines are the addon's own, from its Modules page).
export function featuresPage(model, loc = EN) {
  const groups = featureAreas(model);
  const tail = model.same
    ? loc.p(`The name and first line of each module are the ones the addon shows on its Modules page. The longer text under <strong>More</strong> describes the module as it is in the newest version; <a href="/settings/">Settings</a> shows exactly which options each release has.`)
    : loc.p(`The name and first line of each module are the ones the addon shows on its Modules page. The longer text under <strong>More</strong> describes the module as it is in the newest version, so v{version} may not have every detail yet; <a href="/settings/">Settings</a> shows exactly which options each release has.`, { version: esc(model.version) });
  const body = [pageHero(loc.t("title./features/"), featuresLede(loc)), featuresIntro(model, loc), featureSearchBox(model, loc), `<div id="mod-list" class="dis-grid">${groups.map((g) => areaSection(g, model, loc)).join("\n")}\n${otherAddons(model, loc)}</div>`,
    `<p class="small">${tail}</p>`];
  return { path: "/features/", title: "Features", description: loc.text("feat.description"), body: body.join("\n"), translated: true };
}

// ------------------------------------------------------------------ Commands

// The visible lines of one command entry. A help line's text is the addon's,
// in the page's language; its syntax stays as typed.
function cmdLines(e, loc) {
  const show = (lines) => lines.map((l) => `<p class="cmd-text"><span class="cmd-line">/vg ${esc(l.syntax)}</span><br>${esc(ownHelp(l, loc))}</p>`).join("");
  if (e.relLines && !e.changed) return show(e.relLines);
  if (e.relLines && e.changed) return `${show(e.relLines)}${nextOnly(`<p class="cmd-meta">${loc.t("cmd.nextReads")}</p>${show(e.nextLines)}`, "div")}`;
  if (e.nextLines) return show(e.nextLines);
  return "";
}

// The other ways to open the options window, without repeating /vg itself.
function fuiAliases(slashes, keys, loc) {
  const alts = [...slashes.filter((s) => s !== "/vg"), ...keys.map((k) => `/vg ${k}`)];
  return alts.length ? ` ${loc.t("cmd.also", { list: loc.list(alts.map((a) => `<code>${esc(a)}</code>`)) })}` : "";
}

// The command as shown in its row: every word it accepts.
function cmdTyped(e) {
  if (e.special === "fui") return "/vg";
  if (e.special === "help") return "/vg help";
  return `/vg ${e.keys.join(" | ")}`;
}

// What the Copy button copies: the command with its first word.
function cmdCopy(e) {
  if (e.special === "fui") return "/vg";
  if (e.special === "help") return "/vg help";
  return `/vg ${e.keys[0] || ""}`.trim();
}

// What a command does: the addon's help lines, or a plain note for /vg and /vg help.
function cmdWhat(e, c, loc) {
  if (e.special === "fui") return `<p class="cmd-text">${loc.t("cmd.opens")}${fuiAliases(c.slashes, e.keys, loc)} ${loc.t("cmd.firstLine", { text: esc(loc.addon(c.relIntro)) })}</p>`;
  if (e.special === "help") return `<p class="cmd-text">${loc.t("cmd.helpPrints")}</p>`;
  return cmdLines(e, loc);
}

// Links to the Features sections of the modules a command needs.
function cmdModules(e, model, loc) {
  return e.modules.map((m) => {
    const mm = model.modules.find((x) => x.key === m);
    return `<a href="/features/#${mm ? mm.id : slug(m)}">${esc(loc.addon(mm ? mm.name : m))}</a>`;
  }).join(", ");
}

// The words the search box matches for a command: its words and help lines,
// in English and in the page's language.
function cmdSearch(e, loc) {
  const all = [...(e.relLines || []), ...(e.nextLines || [])];
  const lines = all.map((l) => l.line);
  const own = loc.english ? [] : all.map((l) => ownHelp(l, loc)).filter((t) => !all.some((l) => l.text === t));
  return [e.keys.join(" "), ...lines, ...own, e.special || ""].join(" ");
}

// The row header: an anchor for each word, the command, its Copy button and its version tag.
function cmdHead(e, version, loc) {
  const anchors = e.keys.map((k) => `<span id="cmd-${esc(k)}" data-command="${esc(k)}"></span>`).join("");
  const copy = esc(cmdCopy(e));
  const b = badge(e.inRel, e.inNext, version, loc);
  return `<th scope="row" class="cmd-cap">${anchors}<div class="cmd-head"><code class="cmd-syntax">${esc(cmdTyped(e))}</code> <button class="copy" type="button" data-copy="${copy}" aria-label="${esc(loc.text("copy.label", { text: cmdCopy(e) }))}">${loc.t("copy")}</button>${b ? ` ${b}` : ""}</div></th>`;
}

// One command as a table row (a card on narrow screens): the command, then what it does and which module it needs.
function cmdRow(e, model, loc) {
  const mods = cmdModules(e, model, loc);
  const what = `${cmdWhat(e, model.commands, loc)}${mods ? `<p class="cmd-meta">${loc.t("cmd.needs", { modules: mods })}</p>` : ""}`;
  return `<tr class="cmd opt-item" id="entry-${esc(e.id)}" data-count data-avail="${avail(e.inRel, e.inNext)}" data-search="${esc(cmdSearch(e, loc))}">${cmdHead(e, model.version, loc)}<td data-label="${loc.t("cmd.col.what")}">${what}</td></tr>`;
}

// The commands grouped by the feature area of the module they need (the Features page's areas;
// General for those that need none or whose module has no area, so a dropped module adds no group),
// General first, then the areas in the Features page's order.
function cmdGroups(model) {
  const order = ["General", ...AREAS.map(([a]) => a)];
  const groups = new Map(order.map((name) => [name, { name, id: slug(name), entries: [] }]));
  for (const e of model.commands.entries) {
    const area = model.modules.find((x) => x.key === e.modules[0])?.area;
    groups.get(groups.has(area) ? area : "General").entries.push(e);
  }
  return [...groups.values()].filter((g) => g.entries.length);
}

// A command group's count: "12 commands", "+ 2 next release" behind the next-release switch.
function cmdGroupMeta(g, loc) {
  const rel = g.entries.filter((e) => e.inRel).length;
  const more = g.entries.length - rel;
  return `${rel ? loc.n("cmd.count", rel) : ""}${more ? nextOnly(`${rel ? " + " : ""}${loc.t("group.moreNext", { n: more })}`) : ""}`;
}

// Every command in one table, in folded groups (a heading row with a button opens each).
function cmdTable(model, loc) {
  const cols = [loc.t("cmd.col.command"), loc.t("cmd.col.what")];
  const head = `<thead class="visually-hidden"><tr>${cols.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>`;
  const groups = cmdGroups(model).map((g) => {
    const rel = g.entries.some((e) => e.inRel);
    const heading = `<tr class="opt-row h"><th scope="rowgroup" colspan="${cols.length}"><button type="button" class="group-toggle" aria-expanded="false">${loc.t(`area.${g.name}`)}<span class="dis-meta">${cmdGroupMeta(g, loc)}</span></button></th></tr>`;
    return `<tbody class="cmd-group collapsed" data-group="${esc(g.id)}"${rel ? "" : ' data-avail="next"'}>${heading}\n${g.entries.map((e) => cmdRow(e, model, loc)).join("\n")}</tbody>`;
  });
  return `<table class="opt-table cmd-table" id="cmd-list"><caption>${loc.t("cmd.caption")}</caption>${head}\n${groups.join("\n")}\n</table>`;
}

// The search box's switches: each only when some command needs it (one the next release adds, one it drops).
function cmdFilters(c, version, loc) {
  const next = [...c.nextKeys].some((k) => !c.relKeys.has(k)) ? `<label class="switch"><input type="checkbox" data-filter="next" checked> <span>${loc.t("nextSwitch")}</span></label>` : "";
  const old = [...c.relKeys].some((k) => !c.nextKeys.has(k)) ? `<label><input type="checkbox" data-filter="old" checked> ${loc.t("cmd.showOld", { version: esc(version) })}</label>` : "";
  return next || old ? `<div class="filters">${next}${old}</div>` : "";
}

// The search box over the commands, with its switches and a live count.
function cmdSearchBox(c, version, loc) {
  return `<div class="search" data-target="#cmd-list" data-items=".cmd" data-groups=".cmd-group" data-noun="commands" data-noun-one="command">
  <label for="cmd-q" class="search-label">${loc.t("cmd.search")}</label>
  <input id="cmd-q" type="search" placeholder="${esc(loc.text("cmd.placeholder"))}" autocomplete="off">
  ${cmdFilters(c, version, loc)}
  <p class="count" aria-live="polite" role="status"></p>
</div>`;
}

// The Commands page body: the counts, the search and the grouped table.
function commandsBody(model, loc) {
  const { commands: c, version } = model;
  const more = [...c.nextKeys].filter((k) => !c.relKeys.has(k)).length;
  const hero = pageHero(loc.t("title./commands/"), loc.t("cmd.lede"));
  const unknown = esc(loc.addon(c.unknown || "Unknown command. /vg help"));
  const counts = glance([loc.n("cmd.words", c.relKeys.size, { version: esc(version) }), more ? nextOnly(loc.t("glance.more", { n: more })) : "", loc.t("cmd.unknown", { text: unknown })]);
  return [hero, counts, cmdSearchBox(c, version, loc), cmdTable(model, loc), sourceNote(loc, ["Core/Slash.lua (HELP, COMMANDS, SLASH_VANGUARD1/2)"])].join("\n");
}

// The Commands page.
export function commandsPage(model, loc = EN) {
  return { path: "/commands/", title: "Commands", description: loc.text("cmd.description"), body: commandsBody(model, loc), translated: true };
}

// ------------------------------------------------------------------ Settings

// The columns of a settings table (string keys); the first is each row's header.
const COLS = ["set.col.setting", "set.col.values", "set.col.default"];

// The kinds of row the site names (kind.<kind>).
const KINDS = ["check", "cycle", "slider", "button", "visibility"];

// A default as the page's language says it: a switch's On or Off is the site's
// word, a choice is the addon's label, a number stays a number.
function defaultWord(r, value, loc) {
  if (r.kind === "check") return loc.text(value === "On" ? "set.on" : "set.off");
  return r.kind === "cycle" ? loc.addon(value) : value;
}

// Text for a row's default across versions.
function defaultText(r, loc) {
  const a = r.relDefault && defaultWord(r, r.relDefault, loc);
  const b = r.nextDefault && defaultWord(r, r.nextDefault, loc);
  if (r.inRel && r.inNext && a && b && a !== b) return `${esc(a)}${nextOnly(` ${loc.t("set.defaultNext", { value: esc(b) })}`)}`;
  return a || b ? esc(a || b) : "";
}

// A row's range cell: the release's range, then " → next" when the next release changes it. When the release's
// bound is not a literal (no text), a range only the next release can read shows on its own, tagged.
function rangeCell(r, loc) {
  const range = r.inRel && r.relRange ? r.relRange : r.range;
  const shown = range ? rangeText(range, loc) : "";
  const next = r.range ? rangeText(r.range, loc) : "";
  if (shown) return shown + (range !== r.range && next && next !== shown ? nextOnly(` → ${next}`) : "");
  return range !== r.range && next ? nextOnly(next) : "";
}

// A row's choices and range, as one line ("" when it has neither).
export function valuesText(r, loc) {
  const out = [];
  const choices = r.inRel && r.relChoices ? r.relChoices : r.choices;
  if (choices && choices.length) out.push(choicesText(choices, r.inRel && r.relChoices ? r.choices : null, loc));
  const cell = rangeCell(r, loc);
  if (cell) out.push(cell);
  return out.join("; ");
}

// A row's choices as the release has them; the ones only the next release adds (nextChoices) follow, tagged.
function choicesText(choices, nextChoices, loc) {
  const shown = (c) => esc(loc.addon(c[1]));
  const added = (nextChoices || []).filter((c) => !choices.some((o) => o[0] === c[0]));
  return choices.map(shown).join(" / ") + added.map((c) => nextOnly(` / ${shown(c)}`)).join("");
}

// A slider's range as text: its two ends, "" when the code does not give both as numbers.
function rangeText(range, loc) {
  if (range.min === null || range.max === null) return "";
  const f = (x) => (range.percent && range.max <= 2 ? `${Math.round(x * 100)}%` : String(x));
  return loc.t("set.range", { min: esc(f(range.min)), max: esc(f(range.max)) });
}

// A unique id for a row's anchor: the page id plus the caption's slug.
function rowId(pageId, caption, used) {
  const base = `${pageId}-${slug(caption) || "row"}`;
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
}

// A heading row that spans the table and opens a new row group.
function groupRow(html, attrs) {
  return `</tbody><tbody><tr class="opt-row h" ${attrs}><th scope="rowgroup" colspan="${COLS.length}">${html}</th></tr>`;
}

// The kinds of row that are a setting with a value (the window gives them the Needs reload tag).
const SETTING_KINDS = ["check", "cycle", "slider"];

// A row's caption in the page's language, as plain text. A ns.Format caption is looked up by its
// {slot} text, as the game does, and its slots show as <slot>.
function rowCaption(r, loc) {
  const text = r.key ? showSlots(loc.addon(r.key)) : loc.addon(r.caption);
  return SETTING_KINDS.includes(r.kind) ? withoutReloadWords(r.caption, text) : text;
}

// A heading or note row from the addon, spanning the table.
function wideRow(r, attrs, version, loc) {
  const b = r.inRel && r.inNext ? "" : ` ${badge(r.inRel, r.inNext, version, loc)}`;
  if (r.kind === "header") return groupRow(`${esc(rowCaption(r, loc))}${b}`, attrs);
  return `<tr class="opt-row t opt-item" ${attrs}><td colspan="${COLS.length}">${esc(rowCaption(r, loc))}${b}</td></tr>`;
}

// The words the search box matches for a row: its page, caption and choices,
// in English and in the page's language, and the tag's words when the row wears it (as the game's own search does).
function rowSearch(r, pageTitle, loc) {
  const caption = SETTING_KINDS.includes(r.kind) ? withoutReloadWords(r.caption, r.caption) : r.caption;
  const tip = r.tip ? withoutReloadWords(r.tip, r.tip) : "";
  const words = [pageTitle, caption, ...(tip ? [tip] : []), ...(r.choices || []).map((c) => c[1])];
  const translated = [pageTitle, r.caption, ...(r.tip ? [r.tip] : []), ...(r.choices || []).map((c) => c[1])].map((w) => withoutReloadWords(w, loc.addon(w)));
  const own = loc.english ? [] : [...translated, rowCaption(r, loc)].filter((w) => !words.includes(w));
  const tag = r.reload ? ` reload${loc.english ? "" : ` ${loc.t("badge.reload")}`}` : "";
  return `${pageTitle} ${caption}${tip ? ` ${tip}` : ""} ${(r.choices || []).map((c) => c[1]).join(" ")}${own.length ? ` ${own.join(" ")}` : ""}${tag}`;
}

// A row's tip under its name, in the page's language, without the reload bracket the old caption carried (the
// Needs reload tag says that); "" when it has none.
function rowTip(r, loc) {
  if (!r.tip) return "";
  const text = loc.addon(r.tip);
  return `<span class="opt-tip">${esc(withoutReloadWords(r.tip, text))}</span>`;
}

// Whether a row is one setting to count: not a heading or note, and not the Retail wording of a switch that is
// already listed under its Forever name.
function countsAsSetting(r) {
  return r.kind !== "header" && r.kind !== "text" && !r.retailName;
}

// One setting as a table row: the caption is the row header, with its reload and release tags
// beside it; each other cell carries its card label.
function optRow(r, version, pageTitle, id, loc) {
  const attrs = `data-avail="${avail(r.inRel, r.inNext)}" data-search="${esc(rowSearch(r, pageTitle, loc))}"`;
  if (r.kind === "header" || r.kind === "text") return wideRow(r, attrs, version, loc);
  const loop = r.loop ? ` <span class="small">(${esc(r.loop.variable)} = ${loc.t("set.range", { min: r.loop.from, max: r.loop.to })})</span>` : "";
  const tags = [r.reload ? reloadBadge(loc) : "", clientBadge(r.clientOnly, loc), badge(r.inRel, r.inNext, version, loc)].filter(Boolean).join(" ");
  const kind = KINDS.includes(r.kind) ? ` <span class="opt-kind">${loc.t(`kind.${r.kind}`)}</span>` : "";
  const cells = [valuesText(r, loc), defaultText(r, loc)].map((h, i) => `<td data-label="${loc.t(COLS[i + 1])}">${h}</td>`);
  return `<tr class="opt-row opt-item" id="${id}"${countsAsSetting(r) ? " data-count" : ""} ${attrs}><th scope="row" class="opt-cap">${esc(rowCaption(r, loc))}${loop}${tags ? ` ${tags}` : ""}${kind}${rowTip(r, loc)}</th>${cells.join("")}</tr>`;
}

// The heading over rows the options window repeats, e.g. "The rows below repeat for each n from 1 to 8".
function repeatHeading(rep, loc) {
  if (rep.variable) return loc.t("set.repeatEach", { variable: esc(`<${rep.variable}>`), from: rep.from, to: rep.to });
  return loc.t("set.repeatOf", { from: rep.from, to: rep.to });
}

// A page's table rows, with a heading before rows repeated for every bar.
function pageRows(p, version, used, loc) {
  const out = [];
  let inRepeat = null;
  for (const r of p.rows) {
    const rep = r.repeated ? JSON.stringify(r.repeated) : null;
    if (rep && rep !== inRepeat) out.push(groupRow(repeatHeading(r.repeated, loc), `data-search="${esc(p.title)} each"`));
    inRepeat = rep;
    out.push(optRow(r, version, p.title, rowId(p.id, r.caption, used), loc));
  }
  return out.join("\n");
}

// The Modules page's closing note: one switch per module.
function modulesRow(p, model, loc) {
  if (p.key !== "modules") return "";
  const link = (m) => `<a href="/features/#${m.id}">${esc(loc.addon(m.name))}</a>`;
  const current = model.modules.filter((m) => m.inRel).map(link).join(", ");
  const coming = model.modules.filter((m) => !m.inRel).map((m) => nextOnly(`, ${link(m)} ${loc.t("set.moduleNext")}`)).join("");
  const mods = current + coming;
  return `<tr class="opt-row t"><td colspan="${COLS.length}">${loc.t("set.modulesRow", { modules: mods })}</td></tr>`;
}

// A page's setting count: the settings the release has, and "+ n next release" behind the next-release switch for the
// ones only the next release adds (a page of a release behind the source would otherwise count what it does not list).
function pageCount(p, loc) {
  const settings = p.rows.filter(countsAsSetting);
  const rel = settings.filter((r) => r.inRel).length;
  const more = settings.length - rel;
  return `${rel ? loc.n("set.count", rel) : ""}${more ? nextOnly(`${rel ? " + " : ""}${loc.t("group.moreNext", { n: more })}`) : ""}`;
}

// The "Retail only" or "WoW Forever only" badge for a row or page that only one client has ("" for both).
function clientBadge(only, loc) {
  const key = { retail: "badge.retailOnly", forever: "badge.foreverOnly" }[only];
  return key ? `<span class="badge plain">${loc.t(key)}</span>` : "";
}

// One options page, folded: its heading opens a table of its settings (one card per row on narrow screens).
function pageSection(p, model, used, loc) {
  const head = `<thead><tr>${COLS.map((c) => `<th scope="col">${loc.t(c)}</th>`).join("")}</tr></thead>`;
  const b = badge(p.inRel, p.inNext, model.version, loc);
  return `<details class="opt-page disclosure" data-page="${esc(p.key)}"${p.inRel ? "" : ' data-avail="next"'}>
<summary><h2 id="${p.id}">${esc(loc.addon(p.title))}</h2><span class="dis-meta">${pageCount(p, loc)}${[clientBadge(p.clientOnly, loc), b].filter(Boolean).map((x) => ` ${x}`).join("")}</span></summary>
<div class="dis-body">
<table class="opt-table" aria-labelledby="${p.id}">${head}<tbody>
${pageRows(p, model.version, used, loc)}
${modulesRow(p, model, loc)}
</tbody></table>
</div>
</details>`;
}

// What a Reload button built during a fight prints instead of reloading (Core/Dialog.lua), or null.
function combatReloadLine(dialogLua) {
  return (dialogLua || "").match(/ns\.Chat\("(Type \/reload in chat[^"]*)"\)/)?.[1] || null;
}

// The addon's reload words the notes quote, in the page's language.
function reloadWords(loc) {
  return { prompt: esc(loc.addon("Some changes need a reload")), reloadNow: esc(loc.addon("Reload now")), reload: esc(loc.addon("Reload")) };
}

// The note on Reload buttons built during a fight, read from Core/Dialog.lua ("" when the addon has none).
function combatReloadNote(read, loc) {
  const line = combatReloadLine(read.next("Core/Dialog.lua"));
  if (!line) return "";
  const b = combatReloadLine(read.rel("Core/Dialog.lua")) ? "" : `${nextBadge(loc)} `;
  return `<div class="notice info" id="reload-in-combat"><p>${b}${loc.t("set.combatReload", { ...reloadWords(loc), line: esc(loc.addon(line)) })}</p></div>`;
}

// The search box over the settings, with its version switches and a live count.
function settingsSearchBox(model, loc) {
  return `<div class="search" data-target="#opt-list" data-items=".opt-row" data-groups=".opt-page" data-noun="settings" data-noun-one="setting">
  <label for="opt-q" class="search-label">${loc.t("set.search")}</label>
  <input id="opt-q" type="search" placeholder="${esc(loc.text("set.placeholder"))}" autocomplete="off">
  ${model.same ? "" : `<div class="filters">
    <label class="switch"><input type="checkbox" data-filter="next" checked> <span>${loc.t("nextSwitch")}</span></label>
    <label><input type="checkbox" data-filter="old" checked> ${loc.t("set.showOld", { version: esc(model.version) })}</label>
  </div>`}
  <p class="count" aria-live="polite" role="status"></p>
</div>`;
}

// The counts line: settings in the release (and the next one), and pages.
function settingsCounts(model, loc) {
  const { pages, version } = model;
  const count = (f) => pages.reduce((n, p) => n + p.rows.filter((r) => countsAsSetting(r) && f(r)).length, 0);
  const release = loc.n("set.inRelease", count((r) => r.inRel), { version: esc(version) });
  const differs = pages.some((p) => p.rows.some((r) => r.inRel !== r.inNext));
  const next = model.same || !differs ? "" : nextOnly(` · ${loc.t("set.inNext", { n: count((r) => r.inNext) })}`);
  return `<p class="counts">${loc.t("set.countsLine", { parts: `${release}${next} · ${loc.n("set.pages", pages.length)}` })}</p>`;
}

// The files the Settings page is read from.
const SETTINGS_SOURCES = ["Core/Options.lua (PAGES and row builders)", "Modules/RaidHealing.lua", "Modules/ClickCastOptions.lua", "Modules/Nameplates.lua", "Modules/Situations.lua", "Core/Visibility.lua", "Core/Dialog.lua (ns.ReloadButton)", "module defaults tables"];

// The folded row above the settings: reloads, defaults and what isn't listed, with the page's source note.
function settingsAside(read, loc) {
  return disclosure({ id: "reloads", title: loc.t("set.aboutTitle"), cls: "aside", body: `<p>${loc.t("set.aboutReload", { badge: reloadBadge(loc), ...reloadWords(loc) })}</p>
${combatReloadNote(read, loc)}
<p class="small">${loc.t("set.aboutClients")}</p>
${sourceNote(loc, SETTINGS_SOURCES)}` });
}

export function settingsPage(model, read, loc = EN) {
  const used = new Set(model.pages.map((p) => p.id));
  return {
    path: "/settings/",
    title: "Settings",
    description: loc.text("set.description"),
    translated: true,
    body: `${pageHero(loc.t("title./settings/"), loc.t("set.lede"))}
${settingsCounts(model, loc)}
${settingsSearchBox(model, loc)}
${settingsAside(read, loc)}
<div id="opt-list" class="dis-grid pages">
${model.pages.map((p) => pageSection(p, model, used, loc)).join("\n")}
</div>`,
  };
}

// ------------------------------------------------------------------ Tooltips

// Pages that spell out every command or module beside its name (Commands, and Features with its
// area pages, by prefix in withTips) and Feedback, whose steps and template are copied as typed,
// get no tooltips.
const NO_TIPS = new Set(["/commands/", "/feedback/"]);

// What a tooltip says for each `/vg` word and each module card the release has, in the page's
// language: the first help line that starts with that word and the module's line, both the addon's
// own words. A word with no line of its own (lock, beside unlock's line) gets no tooltip.
function tipTexts(model, loc) {
  const commands = new Map();
  for (const l of model.commands.entries.filter((x) => x.inRel && x.relLines?.length).flatMap((x) => x.relLines)) {
    const word = /^([a-z]+)/i.exec(l.syntax || "")?.[1]?.toLowerCase();
    const text = word && !commands.has(word) && ownHelp(l, loc);
    if (text) commands.set(word, text);
  }
  const modules = new Map(model.modules.filter((m) => m.inRel && m.desc).map((m) => [m.id, loc.addon(m.desc)]));
  return { commands, modules };
}

// A page with its `/vg` commands and module links marked for the game-style tooltip (assets/site.js):
// a plain <code>/vg word …</code> and a plain link to a module's card carry the addon's line for it
// in data-tip. The first code for each word can take focus, so a keyboard reaches each tooltip once
// without a tab stop on every repeat. Only a link whose href is its first and only attribute is
// marked: the tour and the role picker, which print the line beside the link, put class first.
// Attributes only: the words stay as they were.
export function withTips(page, model, loc) {
  if (NO_TIPS.has(page.path) || page.path.startsWith("/features/")) return page;
  const { commands, modules } = tipTexts(model, loc);
  const focusable = new Set();
  const codeTip = (word, text) => `<code class="tip"${focusable.has(word) ? "" : (focusable.add(word), ' tabindex="0"')} data-tip="${esc(commands.get(word))}">${text}</code>`;
  const body = page.body
    .replace(/<code>(\/vg ([a-z]+)[^<]*)<\/code>/gi, (all, text, word) => (commands.has(word.toLowerCase()) ? codeTip(word.toLowerCase(), text) : all))
    .replace(/<a href="(\/features\/(?:[a-z-]+\/)?#([a-z0-9-]+))">/g, (all, href, id) => (modules.has(id) ? `<a href="${href}" class="tip" data-tip="${esc(modules.get(id))}">` : all));
  return { ...page, body };
}
