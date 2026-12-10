// The Home page's role picker: for each way of playing, the modules that matter most for it and one
// picture. Hand-picked (Cliff approved this as a hand-written place on 2026-12-10, website thread):
// the role names are the site's words, and everything said about a module is the addon's own name
// and line for it, so a role list makes no claim of its own. A module the release lacks drops out of
// its list, as does one with no line of its own; a `shot` is a file in shots-content.mjs and drops
// out while it waits on a retake.
export const ROLES = [
  { id: "healer", name: "Healer", shot: "22-click-casting", modules: ["RaidFrames", "ClickCast", "RaidHealing", "RaidAuras", "PartyExtras"] },
  { id: "tank", name: "Tank", shot: "20-party-preview", modules: ["GroupThreat", "Nameplates", "MainTanks", "UnitExtras"] },
  { id: "damage", name: "Damage", shot: "01b-hud-standards", modules: ["SwingTimer", "CooldownGaps", "Meter", "ComboPoints", "PowerTicks"] },
  { id: "levelling", name: "Levelling", shot: "17-quest-tracker", modules: ["QuestArrow", "QuestAuto", "QuestGuide", "SpellRanks", "Upgrades"] },
  { id: "raid-lead", name: "Raid lead", shot: "21-raid-preview-25", modules: ["RaidTools", "InstancePrep", "Rolls", "OfficerLoot"] },
  { id: "gold", name: "Gold maker", shot: "13-auction-house", modules: ["AuctionHelper", "CraftQueue", "VendorMemory", "MailTools", "Merchant"] },
];
