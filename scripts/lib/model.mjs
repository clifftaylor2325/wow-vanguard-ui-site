// Merges two extractions into what the site shows: `rel` is the current
// release, `next` is the newer source (what the next release
// will hold). Every command, module and setting carries where it exists, so
// the pages can say "In v0.3.0", "Next release" or "v0.3.0 only".
import { slug } from "./html.mjs";
import { defaultLabel } from "./extract.mjs";

// Feature areas for grouping the Features page (plan §3.2). A module that
// isn't listed still shows, under "Other".
export const AREAS = [
  ["Unit frames", ["UnitFrames", "CastBars", "FrameAuras", "PlayerAuras", "ComboPoints", "ClassBars", "PowerTicks", "SwingTimer", "UnitExtras", "PartyExtras", "WatchList"]],
  ["Raid and group", ["RaidFrames", "RaidAuras", "RaidHealing", "RaidStatus", "MainTanks", "RaidTools", "ClickCast", "GroupThreat", "Rolls", "OfficerLoot", "GroupBoard"]],
  ["Action bars", ["ActionBars", "SpecialBars", "DataBars", "CooldownGaps", "CooldownGlow", "CooldownKeys", "SpellRanks", "SmartButtons", "AfterTrainer"]],
  ["Map and HUD", ["Minimap", "MinimapButtons", "InfoStrip", "MenuStrip", "BrokerStrip", "HudText", "Waypoints", "MapLayers"]],
  ["Chat", ["Chat", "ChatExtras", "ChatWatch", "ChatFilter", "ChatBubbles", "ChatHistory", "ChatWindows"]],
  ["Items and money", ["Bags", "Merchant", "VendorMemory", "AuctionHelper", "Errands", "Inventory", "Upgrades", "CraftQueue", "MailTools", "CharacterExtras", "TownRun", "BestUse", "LevelUpCard", "FairTrade", "Places", "NeverFull", "Wanted"]],
  ["Quests", ["QuestDialog", "QuestTracker", "QuestLog", "QuestAuto", "QuestHistory", "QuestGuide", "QuestArrow", "QuestMinimap", "Path", "Plan"]],
  ["Comfort and more", ["AfkScreen", "AutoAccept", "GameAlerts", "GameTools", "FightHistory", "InstancePrep", "Windows", "Tooltips", "Nameplates", "Situations", "Quiet", "TalentPlanner", "Meter", "Coexist", "WhatsThis", "ChangeHistory", "Postcard", "Noticed", "MoveIn", "PointBack"]],
];

// Help-line entries for one extraction: [{ keys, lines }] in help order.
function entriesOf(cmds) {
  const out = [];
  cmds.lines.forEach((l, i) => {
    if (i === 0) return;
    const keys = cmds.commands.filter((c) => c.helpIndex === i).map((c) => c.key);
    const first = l.syntax.split(/\s+/)[0];
    const owner = !keys.length && out.find((e) => e.keys.includes(first));
    if (owner) owner.lines.push(l);
    else out.push({ keys, lines: [l] });
  });
  return out;
}

// The merged command list.
function mergeCommands(rel, next) {
  const relKeys = new Set(rel.commands.commands.map((c) => c.key));
  const nextKeys = new Set(next.commands.commands.map((c) => c.key));
  const relEntries = entriesOf(rel.commands);
  const nextEntries = entriesOf(next.commands);
  const all = [];
  const lead = ["options", "config", "help"];
  all.push({ id: "fui", keys: ["options", "config"].filter((k) => relKeys.has(k) || nextKeys.has(k)), special: "fui" });
  all.push({ id: "help", keys: ["help"], special: "help" });
  for (const e of nextEntries) {
    const r = relEntries.find((x) => x.keys.some((k) => e.keys.includes(k)));
    all.push({ id: e.keys[0] || slug(e.lines[0].syntax), keys: e.keys, nextLines: e.lines, relLines: r ? r.lines : null });
  }
  for (const r of relEntries) {
    if (all.some((e) => e.keys.some((k) => r.keys.includes(k)))) continue;
    all.push({ id: r.keys[0] || slug(r.lines[0].syntax), keys: r.keys, nextLines: null, relLines: r.lines });
  }
  const covered = new Set(all.flatMap((e) => e.keys));
  for (const k of [...nextKeys, ...relKeys]) {
    if (covered.has(k) || lead.includes(k)) continue;
    all.push({ id: k, keys: [k], nextLines: null, relLines: null });
    covered.add(k);
  }
  const moduleOf = new Map([...rel.commands.commands, ...next.commands.commands].filter((c) => c.module).map((c) => [c.key, c.module]));
  for (const e of all) {
    e.inRel = e.keys.length ? e.keys.every((k) => relKeys.has(k)) : !!e.relLines;
    e.inNext = e.keys.length ? e.keys.every((k) => nextKeys.has(k)) : !!e.nextLines;
    e.modules = [...new Set(e.keys.map((k) => moduleOf.get(k)).filter(Boolean))];
    e.changed = !!(e.relLines && e.nextLines && e.relLines.map((l) => l.line).join("\n") !== e.nextLines.map((l) => l.line).join("\n"));
  }
  return { entries: all, relKeys, nextKeys, slashes: next.commands.slashes, relSlashes: rel.commands.slashes, intro: next.commands.help[0], relIntro: rel.commands.help[0], unknown: next.commands.unknown };
}

// The release's default for a row in the words of the row's own (next release) choices, so it is one of its
// Values and the addon translates it; the release's own label when the row has no such choice.
function releaseDefault(row, old) {
  return defaultLabel({ ...row, default: old.default }) ?? defaultLabel(old);
}

// A next-release row with its tip (the longer caption it was renamed from, or a game setting's note) and the
// release's caption for it: its own, or that old caption when the release still used it.
function withTip(r, tips) {
  const name = r.caption.replace(/ \(reload\)$/, "");
  const was = tips?.renamed?.get(name);
  const tip = was || tips?.game?.get(name);
  return tip ? { ...r, tip, was: was || null } : r;
}

// Merged options pages, rows tagged with where they exist and their defaults per version. A row the next release
// renamed (O.RENAMED) is one row: the new name, the old caption as its tip, in both releases.
function mergePages(rel, next) {
  const pages = [];
  const relByKey = new Map(rel.pages.map((p) => [p.key, p]));
  const rowKey = (r) => `${r.kind}|${r.caption}`;
  for (const np of next.pages) {
    const rp = relByKey.get(np.key);
    const relRows = new Map((rp?.rows || []).map((r) => [rowKey(r), r]));
    const nextRows = np.rows.map((r) => withTip(r, next.rowTips));
    const relKey = (r) => (r.was && relRows.has(`${r.kind}|${r.was}`) ? `${r.kind}|${r.was}` : rowKey(r));
    const rows = nextRows.map((r) => {
      const old = relRows.get(relKey(r));
      const restart = r.ref?.restart && old?.ref?.restart;
      return { ...r, reload: restart ? old.reload : r.reload || !!old?.reload, appliesLive: restart ? !!old.appliesLive : r.appliesLive, inNext: true, inRel: !!old, relDefault: old ? releaseDefault(r, old) : null, nextDefault: defaultLabel(r), relChoices: old?.choices, relRange: old?.range };
    });
    const matched = new Set(nextRows.map(relKey));
    for (const r of rp?.rows || []) {
      if (!matched.has(rowKey(r))) rows.push({ ...r, inNext: false, inRel: true, relDefault: defaultLabel(r), nextDefault: null });
    }
    pages.push({ key: np.key, title: np.title, id: slug(np.title), inRel: !!rp, inNext: true, clientOnly: np.clientOnly, rows, relTitle: rp?.title });
  }
  for (const rp of rel.pages) {
    if (pages.some((p) => p.key === rp.key)) continue;
    pages.push({ key: rp.key, title: rp.title, id: slug(rp.title), inRel: true, inNext: false, clientOnly: rp.clientOnly, rows: rp.rows.map((r) => ({ ...r, inRel: true, inNext: false, relDefault: defaultLabel(r), nextDefault: null })) });
  }
  return pages;
}

// Section ids on Features that are published links and stay theirs (the overlaps table's heading), so a module of the same name takes another.
const SECTION_IDS = new Set(["other-addons"]);

// The card id of a module: its name as an id, unless a section of the page already owns it.
function cardId(name) {
  const id = slug(name);
  return SECTION_IDS.has(id) ? `${id}-module` : id;
}

// Merged modules with their display name, description, area, settings pages and commands.
function mergeModules(rel, next, pages, commands) {
  const relNames = new Set(rel.modules.map((m) => m.name));
  const nextNames = new Set(next.modules.map((m) => m.name));
  const keys = [...new Set([...Object.keys(next.moduleInfo), ...next.modules.map((m) => m.name), ...rel.modules.map((m) => m.name)])];
  return keys.map((key) => {
    const info = next.moduleInfo[key] || rel.moduleInfo[key] || [key, ""];
    const area = (AREAS.find(([, list]) => list.includes(key)) || ["Other"])[0];
    const onPages = pages.filter((p) => p.rows.some((r) => r.ref?.scope === key)).map((p) => ({ title: p.title, id: p.id }));
    const cmds = commands.entries.filter((e) => e.modules.includes(key)).map((e) => e.id);
    const live = (rel.modules.find((x) => x.name === key) || next.modules.find((x) => x.name === key))?.live === true;
    return { key, name: info[0], desc: info[1], id: cardId(info[0]), area, live, inRel: relNames.has(key), inNext: nextNames.has(key) || key in next.moduleInfo, pages: onPages, commands: cmds };
  });
}

// The other addons Vanguard notices (Modules/Coexist.lua), by folder name: the newer source's
// row where it has one, with where each exists.
function mergeOverlaps(rel, next) {
  const relNames = new Set(rel.overlaps.map((o) => o.addon));
  const nextNames = new Set(next.overlaps.map((o) => o.addon));
  const rows = [...next.overlaps, ...rel.overlaps.filter((o) => !nextNames.has(o.addon))];
  return rows.map((o) => ({ ...o, inRel: relNames.has(o.addon), inNext: nextNames.has(o.addon) }));
}

// The model every page is rendered from.
export function buildModel({ rel, next, release, releases }) {
  const commands = mergeCommands(rel, next);
  const pages = mergePages(rel, next);
  const modules = mergeModules(rel, next, pages, commands);
  const overlaps = mergeOverlaps(rel, next);
  return { rel, next, release, releases, commands, pages, modules, overlaps, version: rel.meta.Version, same: rel.commit === next.commit };
}
