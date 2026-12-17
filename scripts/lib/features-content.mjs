// The Features page's longer words for each module, in player language.
// Each `more` is written from the addon's README ("What's in it"), named in
// `from`. `check` lists README phrases, one or more for every fact in `more`,
// that the README must still contain at build time: if one is gone, that
// module's `more` is dropped and only the addon's own one-line description
// shows. `from` is never shown on the site.
export const MORE = {
  UnitFrames: { more: "Player, target, target of target, focus, focus target and party frames, plus up to five boss frames in a column from the top-left corner, each shown while its boss is in the fight. On WoW Forever they show levels colored by difficulty and health as a percent, and a diamond marks elite, rare and boss targets.",
    check: ["player, target, target of target, focus, focus target and party frames", "boss frames (up to five, in a column from the top-left corner", "each shown while its boss is in the fight", "levels (colored by difficulty) and health as a percent", "a diamond marks elite, rare and boss targets"], from: "Unit frames" },
  CastBars: { more: "Cast bars for you, your target and your focus, with a spark, the seconds left, your latency at the end of your own cast, and a gray edge on a cast you can't interrupt.",
    check: ["Cast bars for you, your target and your focus, with a spark, the seconds left, your latency at the end of your own cast, and a gray edge on a cast you can't interrupt"], from: "Unit frames (cast bars)" },
  FrameAuras: { more: "Debuffs sit under the target and focus frames: a crowd-control slot first, then yours, soonest to expire first. Turn \"{ui:Only your debuffs}\" off to see everyone else's too, dimmed. The target's buffs sit above its frame.",
    check: ["Target and focus auras: debuffs under the frame", "a crowd-control slot, then yours soonest-first, then others' dimmed if you turn \"Only your debuffs\" off", "the target's buffs above it"], from: "Unit frames (target and focus auras)" },
  PlayerAuras: { more: "Your buffs sit in rows left of the minimap with timers, and your debuffs on a row under them, edged in their type's color. Right-click a buff to cancel it. Weapon enchants (poisons, stones, oils and a shaman's imbues) sit in front of the buffs.",
    check: ["buffs in rows left of the minimap with timers", "your debuffs on a new row under them (edged in their type's color)", "right-click a buff to cancel it", "Weapon enchants (poisons, stones, oils, and a shaman's imbues", "sit in front of the buffs"], from: "Your buffs and debuffs" },
  ComboPoints: { more: "Combo points for rogues and druids, above the player frame.",
    check: ["Combo points for rogues and druids above the player frame"], from: "Unit frames" },
  ClassBars: { more: "Shamans get their totems above the player frame (icon and time left; right-click one to destroy it), and druids their mana under it while bear or cat form shows rage or energy.",
    check: ["Above it (clear of", "shamans get their totems (icon and time left; right-click one to destroy it", "under it, druids get their mana", "while bear or cat form shows rage or energy"], from: "Unit frames" },
  PowerTicks: { more: "A spark on your power bar counts down the five-second rule after each mana spell, or crosses the bar with every two-second energy tick.",
    check: ["a spark counts down the five-second rule after each mana spell, or crosses the bar with every two-second energy tick"], from: "Combat timers" },
  SwingTimer: { more: "One row per hand: main hand, off hand, and ranged for a hunter's Auto Shot. It's on for warriors, rogues, hunters, paladins, shamans and druids, dims while your target is out of reach, and can be set to always or never.",
    check: ["a swing timer with a row per hand (main hand, off hand, and ranged for a hunter's Auto Shot)", "on for warriors, rogues, hunters, paladins, shamans and druids", "and can be set to always or never", "A row dims to 40% while your target is out of that hand's reach"], from: "Combat timers" },
  UnitExtras: { more: "Your threat on your target as a percent above the target frame, in the threat colors once you have aggro, and a glyph on the pet frame for a hunter pet's happiness: a green check happy, an amber triangle content, a red cross unhappy.",
    check: ["your threat on your target as a percent above the target frame (in the threat colors once you have aggro)", "a glyph on the pet frame for a hunter pet's happiness: a green check happy, an amber triangle content, a red cross unhappy"], from: "Readouts" },
  RaidFrames: { more: "Tiles laid out in zones that never overlap: the name at the top, missing health under it, Dead, Ghost or Offline as a whole word in the middle, and the power bar along the bottom. By default, class colors are softened into the panel color so tiles read at a glance. A raid of more than 10 is drawn smaller so all 40 fit, and groups can be laid out as columns or as rows, so a big healing raid is wide and short.",
    check: ["Laid out in zones that never overlap: name at the top, the missing health under it, Dead, Ghost or Offline said whole in the middle of the tile", "the power bar along the bottom", "Readable at a glance: class colors softened into the panel color by default", "A raid of more than 10 is also drawn smaller (80%, or 72% above 25) so all 40 fit", "Groups as columns (the default) or rows", "a big healing raid is wide and short"], from: "Raid frames; Centered layout" },
  RaidAuras: { more: "The first debuff you can dispel, then up to two others (boss debuffs included), and your heals over time, lit while they're in their refresh window. A debuff you can dispel colors the tile's edge in its type's color.",
    check: ["the first debuff you can dispel, then up to two others (boss debuffs included)", "your HoTs, lit while they're in their refresh window", "A debuff you can dispel colors the tile's edge in its type's color"], from: "Raid frames (Auras)" },
  RaidHealing: { more: "Incoming heals and shields, an aggro strip, and a mark for a missing buff (hidden while the game hides auras, so it never cries wolf).",
    check: ["incoming heals and shields", "aggro strip, missing-buff marker (on a player who lacks a buff ticked", "hidden while the game hides auras", "so it never cries wolf"], from: "Raid frames (Healing)" },
  RaidStatus: { more: "Players out of range fade, with raid target icons, the ready check (a check, cross or three dots), a resurrection mark, the game's summon icon, a gold crown for the leader and a small diamond for assistants.",
    check: ["range fade, raid target icons", "ready check (a check, cross or three dots", "resurrection marker, the game's summon icon", "a gold crown for the leader and a small diamond for assistants"], from: "Raid frames (Status)" },
  MainTanks: { more: "In a raid, the players marked main tank or main assist get small tiles at the top left, with health in their class color and what each one is targeting beside it. Click one to target them.",
    check: ["in a raid, the players marked main tank or main assist get small tiles at the top left", "with health in their class color", "and what each is targeting written beside it", "Click one to target them"], from: "Main tank frames" },
  PartyExtras: { more: "A small tile for each party member's pet and target, one row per member, above the party frames. They show only in a party.",
    check: ["a small tile for each party member's pet and target, one row per member, above the party frames", "They show only in a party"], from: "Party pets and targets" },
  RaidTools: { more: "For the group's leader and assistants: a ready check, a 10-second pull timer (right-click cancels it), a role check, a button that turns your party into a raid, the eight raid target icons and the eight world markers.",
    check: ["For the group's leader and assistants", "a small bar at the top left with a ready check, a 10-second pull timer (right-click cancels it), a role check and Raid (turns your party into a raid), the eight raid target icons", "the eight world markers"], from: "Raid tools" },
  ClickCast: { more: "Set it up without typing a spell: a grid of mouse buttons and Shift, Ctrl and Alt, filled from your own spellbook or with one click from a starter layout for your class. Add hover keys, try a binding on a sample tile without casting, and share your bindings as a string.",
    check: ["set up without typing a spell", "the **Starter layout...** dropdown at the top of the page", "mouse buttons down the side, No modifier / Shift / Ctrl / Alt across the top", "Click a cell to pick from your own spellbook", "**Hover keys**", "**Try it**: hover the sample tile", "without casting", "Export and Import act on the list you are on"], from: "Click casting" },
  ActionBars: { more: "Eight bars, each with its own number of buttons, buttons per row, button size and visibility: always, on mouseover, in combat, or hidden (a hidden bar's keys still work). Empty slots stay out of sight until you drag a spell or item.",
    check: ["Each bar has its own number of buttons, buttons per row, button size, and visibility: Always, On mouseover", "In combat, Hidden", "Hidden bars keep their keys", "Empty slots stay hidden until you drag a spell or item"], from: "Action bars; Bars" },
  SpecialBars: { more: "Restyled pet, stance and extra action buttons that keep the game's active-stance, attack-flash and auto-cast marks, plus a vehicle exit button. The pet and stance bars get spots of their own at the bottom left, above the chat.",
    check: ["restyled pet, stance and extra action buttons and a vehicle exit button", "the active stance, the pet's attack flash and the auto-cast mark", "The pet and stance buttons sit in spots of their own at the bottom left, above the chat"], from: "Action bars" },
  Minimap: { more: "A square minimap with brass diamonds on its corners. The zone name sits on a see-through band along its top edge and the coordinates on one along its bottom, so both read over bright ground. Tracking, mail, dungeon difficulty and the group finder eye move onto its corners.",
    check: ["on a see-through band along its top edge and the coordinates on one along its bottom", "so both read over bright ground", "brass diamonds on its corners", "Tracking, mail, dungeon difficulty, the addon compartment and the group finder eye", "move onto the square minimap's corners"], from: "Everything else; The game's extras, tidied" },
  InfoStrip: { more: "Two columns of plain figures: durability beside free bag slots, gold on its own row, fps and latency beside ammo or soul shards, and the time with the day and date beside a calendar button. While you level, more rows add your XP per hour, the time to your next level and your gold per hour. A row can show your DPS in the last fight (off until you turn it on). Each part can be turned off.",
    check: ["two columns of plain figures, one pair a row", "Durability (\"100% durability\"; orange at 25% or less, red at 10% or less) beside your free bag slots", "gold on its own row", "ammo (for any class whose ranged weapon needs it, where the game says so, else hunters, warriors and rogues; red at none) (soul shards for warlocks", "with a calendar button at its right end", "While you level, a fifth row adds your XP per hour this session beside the time to your next level at that pace, and a sixth your gold per hour", "A seventh row can show your DPS in the last fight", "(off until you turn it on;", "Each part can be turned off"], from: "Strip under the minimap" },
  AfkScreen: { more: "While you're away, a painted scene for your faction fills the screen, with your name in your class color, your level and class, the zone, how long you've been away, the time and your XP bar. Moving or a fight brings everything back.",
    check: ["a painted scene for your faction fills the screen", "with your name in your class color, level and class, the zone", "the time and your XP bar", "Moving or a fight brings everything back"], from: "AFK screen" },
  MenuStrip: { more: "The game's bag and menu buttons share one bar in the bottom-right corner, each on its own framed slot, with a thin bar showing how full each bag is. The game's double XP bar, durability figure and clock are hidden while Vanguard shows its own.",
    check: ["The bag buttons and the micro menu share one bar in the bottom-right corner", "Every button sits on a slot 24 pixels wide", "Each bag's slot has a thin bar along its bottom showing how full that bag is", "no more double XP bar", "and so are the clock and calendar button while the info strip shows them", "the armoured-man durability figure whenever the info strip is on"], from: "The game's extras, tidied" },
  Chat: { more: "Vanguard's skin on the chat, which starts in a spot at the bottom left under the frames. Chat has its own Small, Medium or Large text size on top of Vanguard's text size.",
    check: ["chat skin", "Chat starts in a bottom-left spot under the frames", "Chat has its own Small, Medium or Large on top"], from: "Everything else; Centered layout; Text size" },
  Bags: { more: "One combined bag of cards you fold by their title: fresh loot, your own groups, quest items, equipment and consumables on the left, trade goods, other, junk and free space on the right. It has a Sort button and items bordered in their quality color, and new loot waits on {ui:Fresh loot} until you press {ui:Put away}. The bank gets the same look.",
    check: ["combined bag", "click a card's title to fold it", "(fresh loot, your own groups, quest items, equipment, consumables)", "(trade goods, other, junk and free space)", "with a Sort button beside the search box", "item slots bordered in each item's quality color", "kept there until you press its **Put away** button", "the bank in the same look"], from: "Everything else" },
  Merchant: { more: "Repairs with your own gold and sells your gray items. The error line drops what the action bar already shows (ability not ready, not enough rage or energy, no target). Each part can be turned off.",
    check: ["repairs with your own gold and sells your gray items", "The error line drops what the action bar already shows (ability not ready, not enough rage or energy, no target", "Each can be turned off"], from: "At a merchant" },
  ChatExtras: { more: "Web addresses in chat become links you can click to copy. A Copy button (or /vg copy) opens the shown tab's recent chat as plain text. {ui:Short channel names} are on by default, and Ctrl + mouse wheel jumps to the top or bottom of a chat window.",
    check: ["web addresses in chat become links", "click one and it opens selected, ready to copy", "(or `/vg copy`) opens the recent chat of the tab you are looking at as plain text", "Short channel names (on by default", "Ctrl + wheel jumps to the top or the bottom"], from: "Chat extras" },
  ChatWatch: { more: "Add phrases (for example \"LFM\") and pick the channels to watch. When someone says one, the whisper sound plays and a small toast shows who said it; click it to whisper them. Your own lines never ring.",
    check: ["phrases that ring a sound and show a toast you can click to whisper the sender", "Add phrases (\"LFM\"", "tick the channels to watch", "the whisper sound plays and a small accent-edged toast", "for 8 seconds; click it to whisper them", "your own lines (your name, alone or with your realm) never ring"], from: "Chat watch" },
  MinimapButtons: { more: "Other addons' round minimap buttons are gathered into a drawer beside the map. The small \"...\" button on the map's left edge opens it.",
    check: ["other addons' round minimap buttons are gathered into a drawer beside the map", "the small \"...\" button on the map's left edge opens and closes it"], from: "Minimap drawer" },
  AutoAccept: { more: "Accept summons (one offered in a fight is taken when it ends), accept resurrections, and loot faster. Each one is off until you switch it on.",
    check: ["each off until you switch it on, under Game windows", "accept summons (one offered in a fight is taken when the fight ends", "accept resurrections", "and faster auto-loot"], from: "Auto-accept" },
  Waypoints: { more: "Type /way with coordinates, such as /way 45.2 61.8, to put a waypoint on the map you're on, and the game's own navigation arrow points to it. While the world map is open, a line along its bottom shows your coordinates and the cursor's.",
    check: ["`/way 45.2 61.8` puts a waypoint on the map you're on and the game's own navigation arrow points to it", "While the world map is open, a line along its bottom shows your coordinates and the cursor's"], from: "Waypoints" },
  Inventory: { more: "Vanguard remembers what each of your characters on a realm and side carries and keeps in the bank, and an item's tooltip lists who else has it under the count of your own.",
    check: ["Vanguard remembers what each of your characters on a realm and side (and ruleset, where the game names one) carries and keeps in the bank, and an item's tooltip lists who else has it under the count of your own"], from: "Other characters' items" },
  Upgrades: { more: "An item's tooltip says how it compares with what you wear, such as \"Upgrade +12% (estimate)\" (an estimate because the default weights are not simulated values), an arrow marks upgrades in the combined bag, and another marks quest rewards that are upgrades. Items are scored by stat weights for your class and role.",
    check: ["an item's tooltip says how it compares with what you wear (\"Upgrade +12% (estimate) vs", "an arrow marks upgrades in the combined bag, and another marks quest rewards that are upgrades", "Items are scored by stat weights for your class and role"], from: "Gear upgrades" },
  BrokerStrip: { more: "Other addons' data feeds, the kind info-bar addons show (gold trackers, durability, guild counts and so on), in a thin strip along the top edge of the screen. Pick up to four.",
    check: ["the kind info-bar addons show: gold trackers, durability, guild counts and so on) in a thin strip along the top edge of the screen", "(up to four, in the order picked)"], from: "Broker strip" },
  QuestDialog: { more: "Talking to a quest giver opens Vanguard's own dialog instead of the game's quest and gossip windows: the NPC's portrait and name, the text, numbered lines, reward cards and the money and XP you'll get. Press a number to pick, Space or Enter for the main button and Escape to say goodbye.",
    check: ["talking to a quest giver opens Vanguard's own dialog", "instead of the game's quest and gossip windows", "the NPC's portrait", "numbered lines for quests", "reward cards with quality borders", "and the money and XP you'll get", "Press a number to pick a line or a reward, Space or Enter for the main button", "Escape to say goodbye"], from: "Quest dialog" },
  QuestTracker: { more: "Each quest you watch, with its level in its difficulty color, its objectives as rows (muted gray with a check when done) or \"{ui:Ready to turn in}\", and its quest item as a button beside it. Left-click a quest to open it, Shift-click to point the arrow at it, right-click to stop watching it, and order it as the game does or nearest first.",
    check: ["each quest you watch as \"[12] Title\" in its difficulty color", "its objectives as rows like the quest log's", "once done it turns muted gray with a check before it) or \"Ready to turn in\"", "its usable quest item as a button beside it", "Left-click a quest to open it", "Shift-click to point the arrow at it", "right-click to stop watching it", "order it as the game does", "or nearest first"], from: "Quest tracker" },
  QuestLog: { more: "Your quests under their zones (click a zone to fold it), with the chosen quest's text, objectives and rewards, and {ui:Track}, {ui:Share}, {ui:Abandon} and {ui:Map} buttons. The game's quest log key and /vg quests open it.",
    check: ["your quests under their zones", "each zone a small-capitals header with a chevron: click it to fold the zone", "the chosen quest's text, its objectives as rows", "Track/Untrack", "Share (in a group) and Map", "along the right, and Abandon", "the game's quest log key", "`/vg quests`) open Vanguard's own"], from: "Quest log" },
  QuestAuto: { more: "Accept quests (and quests a party member shares with you, on its own switch), turn in finished ones and skip the chatter when an NPC has just one quest for you. It never picks a reward for you unless you also switch on taking the one that sells for most. Hold Shift while talking to skip it.",
    check: ["accept quests a party member shares with you (its own switch", "turn in finished ones (it never chooses among rewards for you, unless you also switch on \"take the one that sells for most\"", "skip the chatter when an NPC has just one quest for you", "hold Shift while talking to skip it"], from: "Quest automation" },
  GameAlerts: { more: "Loss of control and the talking head on flat panels (or the talking head hidden). On a Hardcore realm, death notices take the theme's font and red. If you like, a rare that shows up on your minimap is announced once, out of combat.",
    check: ["Loss of control (stunned, feared...) shows on a flat panel", "the talking head on one at the top left", "under the raid tools", "on a Hardcore realm the game's death notices there take the theme's title font and its red", "a rare that shows up on your minimap is announced", "out of combat and once per rare"], from: "Game windows" },
  Errands: { more: "A {ui:Train all} button on the trainer's window shows how many skills your gold covers and learns them in one click. {ui:Keep stocked} tops up items you name from merchants who sell them, while you can pay. The flight timer counts down to landing on routes you've flown before.",
    check: ["a **Train all** button on the trainer's window shows how many one click learns (the skills your gold covers", "learns them in one click", "**Keep stocked**", "a merchant who sells it tops you up", "while you can pay", "The **flight timer** saves each flight's time by route", "and the next flight on that route shows a bar (movable) counting down to landing"], from: "Errands" },
  InstancePrep: { more: "Stepping into a dungeon or raid, a card lists what you're short of: ammo, soul shards, your class's reagents, food and drink, bandages, potions, worn gear and your stocked items. A ready check or /vg prep always shows it, saying \"{ui:Everything's packed.}\" when nothing is short.",
    check: ["a card at the door listing what you're short of", "Stepping into a dungeon or raid, it lists what is low", "ammo (hunters), soul shards (warlocks), your class's reagents", "food and drink, bandages, potions, durability under 50%, and anything on your Keep-stocked list", "A ready check (or `/vg prep`) always shows it, saying \"Everything's packed.\" when nothing is short"], from: "Instance prep" },
  GameTools: { more: "The game's Cooldown Manager gets square icons and the theme's font, with its rows between the player and target frames. The game's damage meter gets a flat panel above the bag and menu bar.",
    check: ["the game's Cooldown Manager", "gets square icons in thin borders", "with the theme font", "its rows sit between the player and target frames", "The game's damage meter gets a flat panel with theme bars and text", "above the bag and menu bar"], from: "The game's tools" },
  FightHistory: { more: "A row of bars under the damage meter, one per fight, as tall as its share of your best. Hover it for each fight's length, your DPS and your place in a group; /vg fights prints the same. Fights are forgotten when you log out.",
    check: ["a sparkline of your DPS over the last 20 fights", "under the damage meter", "Each fight is one bar, as tall as its share of your best", "with its length, your DPS and, in a group, your place", "`/vg fights` prints the same", "when you log out"], from: "Fight history" },
  Windows: { more: "Character, merchant, mail, trade, loot and roll windows, the game menu, the ready check, popups, the spellbook, the breath bar and more get a flat Vanguard panel, title and buttons, and so do the windows that load later, like the auction house and professions.",
    check: [", merchant, mail", "trade, loot and roll windows, the game menu, the ready check, popups and the spellbook get a flat Vanguard panel reaching a little past the window", "the breath and fatigue bars sit on an opaque HUD panel", "the windows that load later (auction house, professions"], from: "Game windows" },
  DataBars: { more: "Thin experience and reputation bars under the action bars. The game's own XP bar is hidden while Vanguard's shows.",
    check: ["three bars of 38 px buttons under them over thin XP and reputation bars", "no more double XP bar"], from: "Centered layout; The game's extras, tidied" },
  Tooltips: { more: "Themed tooltips with class colors and a target line. Item tooltips show what the stack sells for and how many you have in your bags and bank, with an optional item ID line.",
    check: ["themed tooltips with class colors and a Target line", "Item tooltips show what the stack sells for", "how many you have, bags and bank, with an optional item ID line"], from: "Everything else; At a merchant" },
  VendorMemory: { more: "Once you've visited a merchant, item tooltips say who sells an item and where, for example \"Sold by Thomas Miller (Elwynn Forest, Goldshire)\", with \"{ui:limited stock}\" when they carry only a few. It's remembered for every character on the account.",
    check: ["tooltips say which merchant sells an item (and where) once you've visited one", "\"Sold by Thomas Miller (Elwynn Forest, Goldshire)\"", "with \"limited stock\" when the merchant carries only a few", "What merchants sell is remembered for every character on the account"], from: "Vendor memory" },
  AuctionHelper: { more: "Three pages of its own sit beside the auction house window's tabs, which stay where they are. {ui:Search}: a name, level and category search that pages through a busy category and shows item level and an item's suffix, beside your shopping lists with Recent, Deals, {ui:Vendor finds} and Upgrades, searched one item at a time. {ui:Posting}: suggests a price just under the cheapest, posts a whole lot or a multisell in one press, and marks your auctions someone undercut, each with a Cancel button; {ui:Posting run} offers what your bags can sell, one item at a time. {ui:Ledger}: your auction records by day or by item. Scan: prices from your scans in item tooltips. A first buy takes two presses, {ui:Buy} then {ui:Confirm}.",
    check: ["a row of three Vanguard tabs", "sits beside the game's own Buy, Sell and Auctions tabs, which stay where they are", "A busy category is paged", "item level (**iLvl**)", "gear shows its full name where the link carries a suffix", "the pane lists your named shopping lists with how many items each holds, then Recent, Deals, Vendor finds and Upgrades", "searches each item in turn (one search at a time", "1 silver under the cheapest", "one press posts all of it", "one press posts them all as a multisell", "marks with a red square each auction someone else asks less for per unit", "row has a **Cancel** button", "is one press that queues the ticked rows of the Bags card", "**The Ledger page** (the third tab at the auction house) shows those records: **By day** or **By item**", "**Scan the auction house**", "item tooltips everywhere say \"AH: ", "never buys a first listing without two presses of yours", "**Confirm** is the second press"], from: "Auction helper" },
  TalentPlanner: { more: "Plan where your talent points will go before you have them, on the game's own talents window. With Plan on, clicking a talent sets the rank you want instead of buying it: the planned rank sits on the talent as a badge and the next point to buy is ringed. {ui:Spend planned} buys the next picks in a legal order.",
    check: ["plan where your talent points will go before you have them, on the game's own talents window", "With Plan on, clicking a talent sets the rank you want instead of buying it", "the planned rank sits on the talent as a badge in your accent, the next point to buy wears an accent ring", "Spend planned (or `/vg talents spend`) buys the next picks in a legal order"], from: "Talent planner" },
  Nameplates: { more: "Class, reaction and threat colors, the name in outlined text with the level, your debuffs with timers and your crowd control, casts, the raid icon, an accent border and diamond on your target, and a gold \"!\" by units your quests need.",
    check: ["the name in outlined text with the level", "your debuffs (soonest to expire first, with timers) and your crowd control", "raid icon, an accent border", "a diamond on your target", "a gold quest \"!\" (Vanguard's own mark) by the name of units your quests need"], from: "Nameplates" },
  Situations: { more: "Record a different layout and settings for raids, PvP, instances or resting: pick what to record for, move frames and change settings, then save. They apply out of combat as you move between them, and leaving puts your own layout back.",
    check: ["record a different layout and settings for raids, PvP, instances or resting; they apply out of combat as you move between them", "**Record for: Raid**", "move frames with `/vg unlock`", "change settings as usual, then **Stop recording and save**", "Leaving the situation puts your own layout back"], from: "Situations" },
};

// v1.1: a few more sentences per module, beyond `more`, still in player
// language (clifftaylor2325/wow-vanguard-ui#107). Each sentence carries its
// source: `readme` lists phrases the addon's README must still contain (the
// build stops with an error if one is gone, so the page can't drift from the
// README), or `code` names the addon file and lines the sentence was checked
// against where the README says less (test/features.test.mjs checks those).
// Sources are never shown on the site.
const R = (s, ...readme) => ({ s, readme });
const C = (s, file, ...has) => ({ s, code: { file, has } });
// Both: README phrases (checked at build time) and the code that settles the rest.
const RC = (s, readme, file, ...has) => ({ s, readme, code: { file, has } });

export const LONGER = {
  UnitFrames: [
    R("The game's own boss frames are hidden.", "the game's own boss frames are hidden"),
    R("The {ui:HUD look} sets the frames' shape: {ui:Shield}, the default, makes each one a shield pointing away from your character, its bars filling toward you; {ui:Hairline} leaves a name row over thin bars closed by a brass line; {ui:Rimmed} rounds them inside a brass rim; {ui:Tabs} puts each name on a tab over its frame; and {ui:Plain} keeps the flat frames.", "Shield by default", "**Shield**: every unit frame is a shield pointing away from your character", "Every health and power bar fills from the frame's inner edge toward your character", "**Hairline**: the quiet look. The unit frames lose their plates", "closed by one brass hairline along the bottom", "**Rimmed**: every unit frame and tool (the cast bars, the bar backing) rounds four pixels and carries a two-line rim", "moves onto a tab over its outer top corner", "**Plain**: the flat frames as before 0.9.5"),
    R("{ui:HUD layout} decides where they stand: {ui:Centered} by default, {ui:The keep} on one wall at the foot of the screen with your cast bar in its gatehouse, or {ui:Standards}, with your frame and your target's as tall banners either side of you.", "Centered by default", "**The keep**: one wall at the foot of the screen", "the bars in the middle under a gatehouse holding your cast bar", "**Standards**: your frame and your target's stand as 46 x 192 banners either side of your character"),
    R("Player and target sit either side of your character, with your cast bar and swing timer between them, the target of target outside the target, the pet over the player frame's right end and the focus above the player.", "Player and target sit either side of your character with your cast bar and swing timer between them", "the target of target outside the target, the pet over the player frame's right end", "the focus above the player"),
  ],
  CastBars: [
    R("Your own cast bar sits between the player and target frames, with the swing timer.", "with your cast bar and swing timer between them"),
    R("Like every Vanguard frame, each cast bar can be moved with /vg unlock.", "Every frame can be moved in unlock mode (`/vg unlock`)"),
  ],
  FrameAuras: [
    R("Each row wraps at the frame's width.", "each row wrapping at the frame's width"),
    R("Timer numbers are off by default, since the dark sweep shows the time left, and can be turned on.", "Timer numbers are off by default (the dark sweep shows time left) and can be turned on"),
  ],
  PlayerAuras: [
    R("They replace the game's buff frame, and you can move them with /vg unlock.", "replace the game's buff frame", "Move them with `/vg unlock`."),
    R("On WoW Forever a shaman's imbues show here too, which the game's own enchant cells miss.", "a shaman's imbues on WoW Forever, which the game's own enchant cells miss"),
  ],
  ComboPoints: [
    C("Five small pips light up in the energy color, and the row shows only while you have points on your target.", "Modules/ComboPoints.lua", "CP.MAX = 5", "\"energy\")", "CP.bar:SetShown(count > 0)"),
    C("Other classes don't get the row.", "Modules/ComboPoints.lua", "local CLASSES = { ROGUE = true, DRUID = true }", "not CLASSES[class] then return end"),
  ],
  ClassBars: [
    R("The game keeps totems and a druid's mana inside its own player frame, which Vanguard replaces, so they get bars of their own.", "the game keeps both inside its own player frame, which Vanguard replaces"),
    C("The druid mana bar is a thin bar in the mana color just under the player frame, shown only while you're in a form.", "Modules/ClassBars.lua", "-- The thin mana bar just under the player frame, in the mana color.", "CB.manaHolder:SetShown(CB.InForm())"),
    C("Each class gets only its own bar.", "Modules/ClassBars.lua", "if class == \"SHAMAN\" and settings.totems then", "if CB.MANA_CLASSES[class] and settings.druidMana then"),
  ],
  PowerTicks: [
    C("The mana spark is timed from your spells, not your mana: only a spell that costs mana starts the five seconds again.", "Modules/PowerTicks.lua", "-- One of your spells went off: a mana spell starts the five seconds again.", "PT.CostsMana(spellID) then PT.Start() end"),
    C("The energy spark starts again each time your energy goes up, so it stays in step with the energy ticks.", "Modules/PowerTicks.lua", "-- Your power changed: energy going up is a server tick, and the sweep restarts from it.", "if now and PT.last and now > PT.last then PT.Start() end"),
    C("When a druid changes form, the spark switches to the new kind of power.", "Modules/PowerTicks.lua", "-- Your power type may have changed (a druid's form): a new kind starts with no spark."),
  ],
  SwingTimer: [
    R("It runs on WoW Forever's own swing events.", "from WoW Forever's own swing events"),
    R("It sits between the player and target frames, with your cast bar.", "with your cast bar and swing timer between them"),
  ],
  UnitExtras: [
    R("Each one shows only where your client answers.", "Each shows only where the client answers"),
    C("The threat number sits above the target frame, toward its top-right corner, and the mood glyph in the pet frame's top-right corner.", "Modules/UnitExtras.lua", "-- The threat text above the target frame, clear of its corner diamond;", "UX.threat:SetPoint(\"BOTTOMRIGHT\", UF.Crown(target), \"TOPRIGHT\"", "-- The mood glyph in the pet frame's top-right corner;", "UX.happy:SetPoint(\"TOPRIGHT\", pet, \"TOPRIGHT\""),
  ],
  PartyExtras: [
    R("Switch it on under {ui:Unit frames} in /vg.", "off until you turn it on under Unit frames"),
    R("Each tile shows only while its unit exists.", "each while its unit exists"),
  ],
  RaidFrames: [
    R("A party or a raid of 10 grows up from just above your player frame, centered on it. A bigger raid (25 or 40) moves to the left of your character and stacks its groups as rows.", "A party or a raid of 10 grows up from just above your player frame, centered on it", "A bigger raid (25 or 40) moves to the left of your character"),
    R("A strip in the full class color runs down the left edge of each health bar, so close colors like shaman and mage blues still tell apart; you can also pick dark bars with class-colored names, or bright class colors.", "down the health bar's left edge) in the full class color so close colors (shaman and mage blues, rogue and paladin yellows) still tell apart", "or dark bars with class-colored names, or bright class colors"),
    R("The {ui:HUD look} shapes the tiles: {ui:Shield} cuts their two left corners so the whole grid points one way, {ui:Rimmed} rounds them, and the other looks keep them square.", "under Shield the tiles' two left corners are cut, so the whole grid points one way", "under Rimmed they round; under Hairline, Tabs and Plain they stay square"),
    R("Tanks get a small shield and healers a cross before the name, and the raid's main tank gets the shield in your accent color.", "a small shield for tanks and a cross for healers before the name", "The raid's main tank gets the shield in your accent color"),
  ],
  RaidAuras: [
    R("These small icons have no timer numbers.", "no timer numbers on these small icons"),
    R("A debuff you can dispel colors the tile's edge in its type's color, with no wash over the bar.", "colors the tile's edge in its type's color, with no wash over the bar"),
  ],
  RaidHealing: [
    R("Click casting and hover keys work on the tiles, and a hover key can carry Shift, Ctrl or Alt: with the pointer over a player, Shift-Q casts on them.", "a hover key can carry Shift, Ctrl or Alt: while the pointer is over a frame, Shift-Q casts on that player"),
    R("Your target gets an accent ring just outside its tile, and the tile under the mouse a faint wash.", "an accent ring one pixel outside your target's tile", "a faint wash under the mouse"),
  ],
  RaidStatus: [
    R("The ready check, a summon or the resurrection mark shows big in the middle of the tile, and the missing-health text steps aside while they do.", "the ready check, a summon or the resurrection big in the center", "the missing-health text steps aside"),
    R("The ready check marks are drawn in the theme colors.", "a check, cross or three dots in the theme colors"),
  ],
  MainTanks: [
    R("They sit beside the raid tools.", "(beside the raid tools)"),
    R("Move them with /vg unlock, or turn them off under Modules.", "Move them with `/vg unlock`; turn them off under Modules"),
  ],
  RaidTools: [
    R("Click a raid target icon to mark your target; the last button clears it.", "click to mark your target; the last button clears it"),
    R("Click a world marker to place or remove it and right-click to clear it; the last button clears them all.", "click to place or remove one; right-click clears it; the last button clears them all"),
    R("The bar shows and hides out of combat.", "It shows and hides out of combat"),
  ],
  ClickCast: [
    R("Starter layouts bind each spell under the name your client gives it, so they work in every client language.", "Each layout lists its spells by id, best first, and binds the name your client gives each, so it works in every client language"),
    R("A spell with ranks binds at its highest rank unless you open its ranks and pick one; the cell then says \"Flash Heal (Rank 3)\".", "A spell with ranks binds as its highest rank unless you open its ranks and pick one", "Flash Heal (Rank 3)"),
    R("Each talent group (on WoW Forever) or spec keeps its own list, and Export and Import act on the list you are on.", "Export and Import act on the list you are on (this talent group's, or this spec's)"),
    R("Where your client has its own click casting, a switch at the bottom of the page (off by default) uses the game's bindings instead.", "(where the client has its own click casting)", "a switch at the bottom of the page, off by default, uses the game's instead"),
  ],
  ActionBars: [
    R("The bottom bars stack with bar 1 on top, and a bar with bigger buttons or more rows pushes the ones above it up.", "The bottom bars stack with bar 1 on top", "pushes the ones above it up"),
    R("In keybind mode (/vg keybind), hover a button and press a key, the middle or a side mouse button, or roll the wheel to bind it. Backspace or Delete clears a button's keys, and chat says when a key is taken from something else. It works out of combat only.", "Keybind mode (`/vg keybind`", "and press a key, the middle or a side mouse button, or roll the wheel", "Backspace or Delete clears them", "chat says from what", "It works out of combat only"),
    R("In a vehicle, the game's own vehicle bar is hidden, so the vehicle's abilities show once, on bar 1, beside Vanguard's exit button.", "so a vehicle shows its abilities once, on bar 1, beside Vanguard's exit button"),
    R("The right-edge bars (4 and 5) start off, and show on mouseover once you turn them on.", "The right-edge bars (4 and 5) start off; turned on, they show on mouseover"),
  ],
  SpecialBars: [
    R("They get their own spots because the game's spot for them lies over the bar stack.", "(the game's own spot for them lies over the bar stack)"),
    R("Move them with /vg unlock, or turn that off under {ui:Action bars} to leave them to the game's Edit Mode, where your client has it.", "or turn that off under Action bars to leave them to Edit Mode"),
  ],
  DataBars: [
    RC("Hover a bar to see its numbers: your level, XP and rested XP, or the watched faction's name and progress.", ["over thin XP and reputation bars", "hover the XP bar for what is left in the level"], "Modules/DataBars.lua", "text = \"hover\"", "\"Level {level}  {cur} / {max} ({percent}%)\"", "-- Shows the bar's text only while hovered (text = \"hover\"), or always."),
    RC("The XP bar shows rested XP as a lighter strip and hides at the level cap; the reputation bar takes its standing's color and shows only while you watch a faction.", ["over thin XP and reputation bars", "hover the XP bar for what is left in the level"], "Modules/DataBars.lua", "-- The rested overlay: a lighter strip from the left edge", "-- Fills the XP bar", "or hides it at max level", "-- Fills the reputation bar in its standing color, or hides it with no watched"),
    R("They're always shown unless you pick another visibility ({ui:On mouseover}, In combat, Hidden or the action bars' row of conditions), one setting for both.", "On mouseover, In combat, Hidden or the action bars' row of conditions", "so are the XP and reputation bars, which share one setting"),
  ],
  QuestHistory: [
    R("A quest you meet again says in a muted line where and when it was done, such as “{ui:Done on this character}”.", "A quest you meet again says so in a muted line", "(\"Done on this character\" for one you did here"),
    R("It remembers, for the whole account, which character last turned in each quest, up to 1000 quests, and its {ui:List latest turn-ins} button or /vg quests history lists the latest.", "Vanguard remembers for the whole account which of your characters last turned in each quest and when", "`/vg quests history [n]` list the latest turn-ins"),
    R("With no turn-in remembered, a quest the game itself flags as done on this character reads \"{ui:Done on this character}\", so quests finished before Vanguard count too.", "With no turn-in remembered, a quest the game itself flags as done on this character reads \"Done on this character\" (so quests finished before Vanguard count too"),
  ],
  CooldownKeys: [
    R("It decorates the game's own icon and copies nothing.", "It decorates the game's own icon and copies nothing"),
    R("A spell that is not on a Vanguard bar, or an icon whose spell the client will not name, shows no text and raises no error.", "A spell that is not on a Vanguard bar", "shows no text and raises no error"),
    R("It follows your bars and bindings as you change them, in combat too, and has no fades or sounds.", "It follows your bars and bindings as you change them, in combat too, and has no fades or sounds"),
  ],
  ChatWindows: [
    R("The main chat window (docked tabs share its size) and each floating window that is showing have a Width and a Height slider, set instead of dragging its corner.", "the main window (docked tabs share its size) and each floating window that is showing have a Width and a Height slider (set instead of dragging its corner"),
    R("{ui:Lock chat windows} is the game's own lock for all of them.", "Lock chat windows is the game's lock for all of them"),
  ],
  QuestArrow: [
    R("A small panel at the top centre shows an arrow in your accent that turns toward the nearest unfinished objective among the quests you watch, with the quest's title and the distance in yards.", "an arrow in your accent that turns toward the nearest unfinished objective among the quests you watch, the quest's title and the distance in yards"),
    R("Shift-click a quest in the tracker to hold the arrow on it until it leaves your log.", "Shift-click a quest in the tracker to hold the arrow on it until it leaves your log"),
    R("A quest with no spot says “{ui:No spot from the game}”, and you can move the panel with /vg unlock.", "a quest with no spot says `No spot from the game`", "Move it with `/vg unlock`"),
  ],
  QuestMinimap: [
    R("A small dot in your accent on the minimap shows where each quest in your log has its spot, and a gold ? once it is ready to turn in, drawn over the dots.", "a small dot in your accent on the minimap where each quest in your log has its spot on the map you're on, and a gold `?` once it's ready to turn in, drawn over the dots"),
    R("A spot farther than the minimap shows sits faint on its edge, in its direction, and the marks turn with the minimap when it rotates.", "A spot farther than the minimap shows sits faint on its edge, in its direction", "the marks turn with the minimap when it rotates"),
    R("Without the client's quest spots or minimap scale, no marks are drawn.", "without them, or without the client's minimap scale, no marks are drawn"),
  ],
  CharacterExtras: [
    R("Each gear slot of the character pane shows its item level along the top edge, and durability stays along the bottom.", "each gear slot of the character pane shows its item level along the top edge","durability stays along the bottom"),
    R("A switch, off until you turn it on, marks a worn piece with a ! when its slot can take an enchant and it has none.", "a switch (off until you turn it on) marks a worn piece of uncommon quality or better with a `!` when its slot can take an enchant"),
    R("/vg gear prints your average item level, your melee damage per second and swing time from the game's own figures, and the pieces missing an enchant.", "`/vg gear` (or the \"Show my gear summary in chat\" button) prints your average item level, your melee damage per second (the character sheet's figure) and swing time from the game's own figures, and the pieces missing an enchant"),
  ],
  ChatHistory: [
    R("The lines in your chat windows come back after a /reload or the next login, each in its own tab and in the colour it had.", "The lines in your chat windows come back after a `/reload` or the next login, each in its own tab and in the colour it had"),
    R("The lines are saved for this character only, never in a profile or a profile export, and whispers are not kept unless you tick {ui:Keep whispers}.", "The lines are saved for this character only, in its own file, never in a profile or a profile export", "Whispers are not kept unless you tick Keep whispers"),
    R("Where the game hides chat from addons (dungeons, raids, encounters), a line is not read and is not kept.", "Where the game hides chat from addons (dungeons, raids, encounters) a line is not read and is not kept"),
  ],
  ChatBubbles: [
    R("Inside instances the game keeps its own bubbles, because the engine does not let addons touch them there.", "inside instances the game keeps its own bubbles (the engine does not let addons touch them there)"),
    R("Chat bubbles can be turned off under Modules (a reload applies it).", "`/vg` → Modules → Chat bubbles turns it off (reload)"),
  ],
  HudText: [
    C("The game's red error line and the zone and subzone names shown as you enter a place are drawn in Vanguard's font, with the theme's drop shadow in place of the game's thick outline.", "Modules/HudText.lua", "T.FontObjects(T.FONT_OBJECTS.hud)", "-- The HUD text in the theme font, with the theme's drop shadow in place of the game's", "-- thick outline so it reads over the world."),
    C("The game's scrolling combat text, when you turn it on in the game's options, takes the theme font too.", "Modules/HudText.lua", "T.FontObjects(T.FONT_OBJECTS.combatText)", "-- The scrolling combat text in the theme font"),
    C("The floating damage numbers over your target follow, unless the theme font is the game's own.", "Modules/HudText.lua", "DAMAGE_TEXT_FONT = path", "path == STANDARD_TEXT_FONT"),
  ],
  Quiet: [
    R("Each switch is off until you turn it on, under {ui:Game windows}.", "each off until you switch it on, under Game windows"),
    R("It can decline guild invites, group invites from strangers and Battle.net friend requests, saying in chat what it did.", "decline guild invites (the game's invite window closes)", "decline group invites from people who are not friends, Battle.net friends or guildmates", "decline Battle.net friend requests (each decline says in chat what it did"),
    R("It can also release your spirit at once in a battleground, hide the red error line and the zone names that fade in, and zoom the camera further out.", "release your spirit at once when you die in a battleground", "hide the red error line", "a furthest camera zoom of 1.5, 2 or 2.6 times"),
  ],
  ChatFilter: [
    R("Each line in the {ui:Filtered} tab starts with why it was caught, and clicking the sender's name lets their lines through again until you log out.", "Each line there starts with why it was caught", "clicking the sender's name lets their lines through again until you log out"),
    R("Whispers, guild, party and raid lines, and your own, are never filtered.", "Whispers, guild, party and raid lines, and your own, are never filtered"),
    R("Where the game hides chat from addons (dungeons, raids, encounters), a line is not read and passes through.", "Where the game hides chat from addons (dungeons, raids, encounters) a line is not read and passes through"),
  ],
  Minimap: [
    R("The addon compartment moves onto a corner too, and the expansion button, which has nothing to show in vanilla content, is put away.", "the addon compartment and the group finder eye", "the expansion button (nothing to show in vanilla content) is put away"),
    R("The game's emptied minimap frame at the top right stops taking mouse clicks.", "the game's emptied minimap frame at the top right stops taking mouse clicks"),
    R("The brass corner diamonds take your accent color.", "brass diamonds on its corners, in your accent"),
  ],
  InfoStrip: [
    R("Durability turns orange at 25% or less and red at 10% or less; ammo shows for any class whose ranged weapon needs it where the game says so (otherwise hunters, warriors and rogues), and soul shards for warlocks.", "orange at 25% or less, red at 10% or less", "ammo (for any class whose ranged weapon needs it, where the game says so, else hunters, warriors and rogues; red at none) (soul shards for warlocks"),
    R("The leveling row waits a minute for the numbers to settle, and the XP figures hide at the level cap.", "they wait a minute for the numbers to settle", "the XP ones hide at the level cap"),
    R("In a group, the fourth row can also show your place in the last fight's DPS (\"#2 of 5\"), also off until you turn it on.", "in a group, your place in that fight's DPS", "also off until you turn it on"),
    R("The strip is always shown unless you pick another visibility for it, like {ui:On mouseover} or In combat.", "The strip is always shown unless you pick another visibility for it"),
  ],
  MenuStrip: [
    R("The bags sit in a row centered over the menu buttons, with the key ring too where your client has one.", "in a row centered over the menu buttons", "the key ring too, where the client has one"),
    R("A bag's bar turns red when it's full (a soul bag or quiver counts only its own slots), and the backpack shows how many slots your bags have free.", "red when it is full; a soul bag or quiver counts only its own slots", "the backpack shows how many slots your bags have free"),
    R("Vanguard's line icons stand in for the game's menu icons; a switch brings the game's own back.", "Vanguard's line icons stand in for the game's menu icons", "on by default; the switch under Bars and bags brings the game's own back"),
    R("The bar is always shown, or you can pick {ui:On mouseover}, {ui:Auto-hide after 10 s}, In combat or Hidden under {ui:Bars and bags}.", "Auto-hide after 10 s", "In combat, Hidden or the same row of conditions as the action bars instead, under Bars and bags"),
  ],
  MinimapButtons: [
    R("The \"...\" button only shows once there's a button to gather.", "it only shows once there's a button to gather"),
    C("Click \"...\" again to close the drawer.", "Modules/MinimapButtons.lua", "MB.drawer:SetShown(not MB.drawer:IsShown())"),
    C("Buttons that other addons make late are gathered too: the drawer looks again a few seconds after you log in.", "Modules/MinimapButtons.lua", "MB.RESCAN_AFTER = 3", "C_Timer.After(MB.RESCAN_AFTER, ns.Guard("),
  ],
  Chat: [
    R("Chat is sized once in its spot; after you move it with /vg unlock, the game's own layout and your resizing are left alone.", "sized once; move it with `/vg unlock`", "the game's own layout and your resizing are left alone after that"),
    R("You can switch the spot off under Chat.", "or switch the spot off under Chat"),
    R("If you prefer, chat keeps the game's own chat size instead.", "or keeps the game's own chat size if you prefer"),
    R("/vg status shows how many pixels tall chat text draws on your screen.", "how many pixels tall chat text draws on your screen"),
  ],
  ChatExtras: [
    R("{ui:Short channel names} are on by default: [2. Trade - City] shows as [2] and [Guild] as [G], and clicking the short tag still opens the channel.", "Short channel names (on by default", "`[2. Trade - City]` as `[2]`", "`[Guild]` as `[G]`", "clicking the short tag still opens the channel"),
    R("The game's own chat timestamps and class-colored names can be set from /vg too, under Chat.", "The game's own chat timestamps and class-colored names can be set under"),
    R("Chat the game hides from addons in instances is left untouched, never shortened, and left out of the copy.", "Chat the game hides from addons (in instances) is left untouched, never shortened, and out of the copy"),
  ],
  ChatWatch: [
    R("Add phrases under {ui:Chat} → {ui:Chat watch} or with /vg watch add LFM; numbered channels such as Trade and LFG, and yell, are watched by default.", "with `/vg watch add LFM`", "numbered channels such as Trade and LFG, and yell, by default"),
    R("A match ignores case and works on item links too; the toast stays for 8 seconds, and right-click dismisses it.", "any case, item links included", "for 8 seconds", "right-click to dismiss"),
    R("There's one alert per sender and phrase every 30 seconds, for up to 20 phrases of 40 characters.", "One alert per sender and phrase every 30 seconds", "Up to 20 phrases of 40 characters"),
    R("In dungeons, raids and encounters, where the game hides chat from addons, nothing matches.", "In dungeons, raids and encounters, where the game hides chat from addons, nothing matches"),
  ],
  Bags: [
    R("One switch under {ui:Bars and bags} gives back the plain grid at once.", "one switch under Bars and bags gives back the plain grid at once"),
    R("The herb pouch in the fifth bag slot and the keyring are cards of their own at the foot of the left column.", "the fifth bag slot (a herb pouch) and the keyring, are cards of their own at the foot of the left column"),
    R("A meter on the money line fills as your bags do, and its tooltip says what came into your bags this session and what it sells for.", "a meter on the money line fills as your general bags do", "what came into your bags this session and what it sells for"),
    R("A moment after a burst of loot, a ribbon beside the bag lists what came in, never in a fight; {ui:Gained ribbon beside the bag} turns it off.", "lists a burst of loot, icons and names with how many, a moment after it ends", "never in a fight, and **Gained ribbon beside the bag** under Bars and bags turns it off"),
  ],
  Merchant: [
    R("Selling is tried again a few times, since the server limits how fast items sell.", "tried again a few times, since the server limits how fast items sell"),
    R("Errors you can act on stay, shown by the game's own error line.", "errors you can act on stay, shown by the game's own error line"),
  ],
  Errands: [
    R("{ui:Train all} says what it cost, and nothing is read or changed in combat.", "and says what it cost", "nothing is read or changed in combat"),
    R("Type /vg stock, shift-click an item and add a number (say 20) to keep that many in your bags; ammo comes 200 at a time.", "`/vg stock <shift-click an item> 20` keeps 20 in your bags", "ammo comes 200 at a time"),
    R("The flight timer's bar can be moved.", "shows a bar (movable) counting down to landing"),
      ],
  LevelUpCard: [
    R("A couple of seconds after a level, a card lists the spells at your trainer and their cost, gear you or your other characters hold that you can now wear, unspent talent points with your plan's next pick, the dungeons now in range and an empty bag slot.", "a couple of seconds after the level", "the spells at your trainer now and what they cost", "on your other characters", "your unspent talent points, with your talent plan's next pick under them", "the dungeons whose level range starts at this level", "an empty bag slot among the four beside your backpack"),
    R("A level gained in a fight waits for the fight to end, and with nothing to say there is no card.", "a level gained in a fight waits for the fight to end", "With nothing to say there is no card"),
  ],
  Noticed: [
    R("When you do by hand a job one of Vanguard's switches can do, such as repairing, selling grays or declining a duel, it offers that switch once, on a card after the fight.", "When Vanguard sees you do by hand a job one of its switches can do for you, it offers that switch once", "repairing at a merchant", "declining a duel you were asked to fight", "so it waits for a fight to end"),
    R("It keeps counts only, with no chat text and no names, makes at most one offer a session, and never acts by itself.", "it keeps counts only, account-wide, no chat text and no names", "At most one offer a session", "It never acts by itself"),
  ],
  MoveIn: [
    R("Start it with its button under {ui:General} → {ui:Layout} or /vg movein, point at a frame of your old UI and pick which Vanguard piece it is: that piece takes the old frame's place and, if it can grow, its size.", "Start it with the **Move in** button under General → Layout or `/vg movein`", "the one you click takes the old frame's place", "A piece that can grow"),
    R("{ui:Put back} returns the last piece to where it was, your old frame is untouched, and it reads only where a frame is and how big, never another addon's settings.", "**Put back** returns the last piece to the spot, scale and anchor it had", "Your old frame is untouched", "It reads only where a frame is and how big, never another addon's settings"),
  ],
  PointBack: [
    R("Hover a row in Vanguard's options and the frames it changes light up on your screen, an accent outline round each.", "Hover a row in Vanguard's options and the frames it changes light up on your screen, an accent outline round each"),
    R("Only frames on screen light, nothing lights in a fight, and it changes nothing.", "Only frames on screen light", "nothing lights in a fight", "It changes nothing"),
  ],
  FairTrade: [
    R("One line under the game's trade window says what each side gives at your own auction prices, else at what a merchant pays, with the gold each side put in.", "hangs one line under the game's trade window while you trade with another player", "Each side's items count at your own auction price for them", "else at what a merchant pays", "the gold each side put in counts as it is"),
    R("For five seconds after the other player changes an item or their gold, a mark under the line says so, and it never clicks Trade or puts anything in.", "for five seconds after the other player changes an item or their gold", "it never clicks Trade or puts anything in"),
  ],
  AfterTrainer: [
    R("When you close a trainer, a notice says how many new spells or ranks you got, and its card says where each one went.", "says where each new spell or rank went when you close a trainer", "posts a notice in the notice lane"),
    R("{ui:Swap} puts a new rank on the button that still holds the old one and {ui:Place} puts a new spell on the first empty button, both once a fight is over.", "with **Swap**, which puts the new rank on that button", "with **Place**, which puts it on the first empty button of your bars", "Swap and Place wait for the end of a fight"),
  ],
  MapLayers: [
    R("A {ui:Layers} button at the world map's bottom left has a switch for each kind of pin: flight points, dungeon doors, your places and the herbs, ore and chests you found.", "A **Layers** button at the world map's bottom left opens one menu with a switch for each", "**Flight points**", "**Dungeon doors**", "**Your places**", "**Your finds**"),
    R("A flight point you have not found yet is drawn faint, and the same marks can show on the minimap.", "one you have not found yet is drawn faint", "**On the minimap too**"),
  ],
  NeverFull: [
    R("When your bags are full, a card names the cheapest stack you carry and what it fetches, with {ui:Drop it} and {ui:Not now}.", "names the cheapest stack you carry and what it fetches", "with **Drop it** and **Not now**"),
    R("A quest item, an item with no sell price and an item on your lists are never offered, and nothing is dropped in a fight or without your press.", "Never offered: a quest item, an item with no sell price", "an item on your lists", "Nothing is dropped in a fight, or without your press"),
  ],
  Path: [
    R("{ui:Where next} at the top of the quest log opens a card with up to four zones on your continent whose level range fits you, each with the quests you hold and can pick up there.", "**Where next** at the top of the quest log", "It lists up to four zones on your continent whose level range", "the quests you hold there", "the quests to pick up there"),
    R("{ui:Take me} points the game's arrow at the nearest camp's first pick-up.", "**Take me** points the game's arrow at the nearest camp's first pick-up"),
  ],
  Places: [
    R("It remembers where you stood when a merchant, trainer, banker, auctioneer or flight master opened their window, or when you opened a mailbox.", "remembers where you stood when a merchant, trainer, banker, auctioneer or flight master opened their window, or when you opened a mailbox"),
    R("Wherever Vanguard names one of them, a {ui:Show} link or button puts the game's waypoint on that spot, and nothing is noted in a fight.", "Wherever Vanguard names one of them it adds a **Show** link or button that puts the game's waypoint on that spot", "Nothing is noted in a fight"),
  ],
  Plan: [
    R("It runs a plan written as plain lines, by you, a friend or an assistant: paste it into the import box and a movable card shows the step you are on.", "runs a plan written as plain lines, by you, a friend or an assistant", "a movable card", "shows the step you are on"),
    R("Each step says whether the game ticks it or you do, and the card says that Vanguard didn't write the plan.", "\"The game ticks this one.\"", "\"You tick this one: the game can't show it.\"", "Vanguard didn't write this plan"),
  ],
  SmartButtons: [
    R("A row of six buttons at the top of the screen fills itself from your bags and spells: food, drink, two kinds of potion, a bandage and a mount or travel form.", "a row of six buttons at the top of the screen", "fill themselves from your bags and spells"),
    R("Each holds the best of its kind you can use, and among equals one you conjured before one you bought.", "Each item button holds the best of its kind you can use", "among equals one you conjured (it has no sell price) before one you bought"),
  ],
  Wanted: [
    R("Point at any item and press its key to put it on your list, up to 100 for each character; the same key takes it off again.", "keeps the items you want, for each character, up to 100", "Point at any item, so its tooltip shows", "the same key takes it off again"),
    R("Its tooltip, its loot roll and the dungeon card then say so, and trade chat rings when someone links it.", "its tooltip says \"On your wanted list\", in green", "a loot roll for it says so first on Best use's roll line", "the dungeon card counts the wanted items that drop where you stand", "a line on a numbered channel (trade chat) that links it rings"),
  ],
  WatchList: [
    R("A few icons up and right of your character follow the buffs you care about, greyed with a red \"!\" while one you keep up is gone.", "puts a few icons up and right of your character", "for the buffs you care about", "while it is gone its icon shows greyed with a red \"!\""),
    R("It can also follow a proc the game lights, a cooldown and your debuff on your target; it shows and tells, and never casts.", "a spell the game has lit on its buttons", "a spell you cast that went on a cooldown longer than the global one", "a debuff you put on a target", "It shows and tells; it never casts"),
  ],
  TownRun: [
    R("It weighs what Vanguard already remembers of your play: spells waiting at your trainer, grays to sell, worn gear, stock you are short of, auction mail and quests ready to turn in.", "works out, from what Vanguard already remembers of your play, whether it is worth going to town yet", "spells waiting at your trainer", "worn gear", "quests in your log ready to turn in"),
    R("The count shows on the info strip beside your gold, and its tooltip lists the reasons.", "The count shows on the info strip", "its tooltip lists the reasons"),
  ],
  BestUse: [
    R("One verdict goes on an item's tooltip, in your bags, on a quest's reward and over a loot roll: keep it, wear it, auction it, disenchant it or sell it to a merchant.", "puts one verdict on an item's tooltip, so in your bags, on a quest's reward and over a loot roll's item", "keep it, in white", "wear it, in green"),
    R("A bound item is never offered for auction, an item you wear gets no verdict, and nothing is sent, sold or posted for you.", "so that choice is left out for it", "An item you wear gets none, and nothing is sent, sold or posted for you"),
  ],
  WhatsThis: [
    R("Start it with its button under General, a key you bind or /vg what, then point at a frame: an outline goes round it and a card says what it is and which part of Vanguard draws it.", "Start it with the **What's this?** button under General → Layout", "an accent outline goes round it", "\"Drawn by Vanguard: <part>\""),
    R("It works out of combat only, and a fight that starts while you point ends it.", "Out of combat only", "a fight that starts while pointing ends it at once"),
  ],
  ChangeHistory: [
    R("Every setting you change goes on a list, wherever you change it: the options window, a /vg command, setup or an import.", "Every setting you change in the profile in use goes on a list", "wherever you change it: the options window, a `/vg` command, setup or an import"),
    R("{ui:Undo} puts one setting back, and {ui:Back to here} undoes that line and every change after it; /vg changes lists them all.", "**Undo** on a line puts that setting back", "**Back to here** asks first, then undoes that line and every change after it", "`/vg changes` lists them all in chat"),
  ],
  Postcard: [
    R("{ui:Take a postcard} takes the UI out of the shot for a moment and lays a slim caption with your name, level, class, zone and the date along the bottom.", "takes the whole UI out of the shot for that moment", "your name, level and class, the zone and the date"),
    R("{ui:Clean UI shot} keeps your UI but blanks the chat, your gold and the names on unit frames and raid tiles, and everything comes back at once when a fight starts.", "keeps your UI under the same caption but blanks the chat windows", "and at once when a fight starts"),
  ],
  VendorMemory: [
    R("Up to three merchants show per item, the one you saw last first.", "for up to three merchants per item, the one you saw last first"),
    R("The {ui:Keep stocked} list (/vg stock) says where to buy each item too.", "The Keep stocked list (`/vg stock`) says where to buy each item too"),
    R("/vg vendors says how many merchants are remembered, and /vg vendors clear forgets them.", "`/vg vendors` says how many merchants are remembered and `/vg vendors clear` forgets them"),
  ],
  AuctionHelper: [
    R("The asking price is 1 silver under the cheapest (or 1 copper, 1 %, or the same price), or under your 7-day low when nothing is up.", "1 silver under the cheapest (or 1 copper, 1 %, or the same price", "else under the 7-day low when nothing is up"),
    R("A full scan is allowed once every 15 minutes, the game's own limit, and after one, item tooltips everywhere show the price, like \"AH: 1s 0c · market 1s 50c (today)\".", "one scan every 15 minutes for the whole account, the game's own limit", "AH: 1s 0c · market 1s 50c (today)"),
    R("{ui:Restock} fills a shopping list with what you're short of, your class's reagents and your {ui:Keep stocked} items, and each press of {ui:Buy next} offers the cheapest listing of the next one, still bought in two presses.", "makes the shopping list Restock from what you're short of", "your class's reagents for your level", "each press takes the next item that Instance prep and Keep stocked say is still short", "with the same two presses"),
    R("The {ui:Upgrades list} shows the armor and weapons your scans and searches saw that beat what you wear, the biggest gain first; click one and the game's own list shows it, to buy there.", "lists the armor and weapons your scans and item searches saw that beat what you wear", "the biggest gain first", "Click one and the game's own list shows that item, to buy there; nothing is bought for you"),
  ],
  QuestDialog: [
    R("It sits just above the frames around your character, clear of the cast bars, and can be moved with /vg unlock.", "just above the frames around your character (clear of the cast bars)", "Movable with `/vg unlock`"),
    R("Long text scrolls with the mouse wheel or a thin scroll thumb once the dialog reaches its greatest height.", "scrolls with the mouse wheel or a slim scroll thumb in its own track"),
    R("Hiding the whole UI with Alt-Z hides the dialog with it and keeps the conversation open.", "hiding the whole UI with Alt-Z hides the dialog with it and keeps the conversation open"),
    R("Switch it off under /vg → Quests to get the game's windows back.", "switch it off under `/vg` → Quests to get the game's windows back"),
  ],
  QuestTracker: [
    R("A quest item's button shows its cooldown, and a red tint while the target is out of range.", "with its cooldown (none while the client hides its numbers), a red tint while the target is out of range"),
    R("In combat the counts and text keep updating, and the item buttons take their new places when combat ends.", "In combat the counts and text keep updating", "they take their new places when combat ends"),
    R("The game's tracker is hidden while it shows; switch it off to get the game's back, in Vanguard's look.", "The game's tracker is hidden while it shows", "switch it off to get the game's back (in Vanguard's look"),
  ],
  QuestLog: [
    R("The quest log button on the bag and menu bar opens it too, and clicking a quest in the tracker opens it here.", "the quest log button on the bag and menu bar", "Clicking a quest in the tracker opens it here"),
    R("A quest ready to turn in gets a check, {ui:Abandon} goes through the game's own confirmation, and Ctrl-click marks several quests to abandon at once.", "with a green check when ready to turn in", "Abandon (through the game's own confirmation", "alone at the far left", "Ctrl-click quests to mark several"),
    R("A long list and a long quest text scroll with the mouse wheel.", "a long list, and a long quest text, scroll with the mouse wheel"),
    R("Switch it off under /vg → Quests to keep the game's.", "Switch it off under `/vg` → Quests to keep the game's"),
  ],
  QuestAuto: [
    R("Each part is off until you switch it on, under /vg → Quests.", "each off until you switch it on, under `/vg` → Quests"),
    R("Accepting and turning in say in chat what they did.", "Accepting and turning in say in chat what they did"),
  ],
  AfkScreen: [
    R("It shows when you type /afk or the game marks you idle.", "(`/afk`, or the game marks you idle)"),
    R("Under the card, with the faction look on, your faction's passage sits in its heading font: Varian's last letter to Anduin for the Alliance, the Blood Oath of the Horde for the Horde.", "your faction's passage sits in its heading font and crest color", "Varian's last letter to Anduin for the Alliance, the Blood Oath of the Horde for the Horde"),
    R("A click or a key puts it away until you're next away.", "a click or a key puts it away until you're next away"),
    R("It only shows out of combat and never hides the game's own frames.", "It only shows out of combat and never hides the game's own frames"),
  ],
  AutoAccept: [
    R("Turn each one on under {ui:Game windows}.", "(each off until you switch it on, under Game windows"),
    R("Accepting a resurrection closes the game's prompt, whichever kind it was.", "the game's prompt closes whichever kind it was"),
    R("{ui:Faster auto-loot} works while the game is auto-looting and takes every slot at once; an item still being rolled for stays in the loot window, and a bind-on-pickup item still asks first.", "when the game is auto-looting (its Auto Loot setting, or its auto-loot key held), every slot is taken at once instead of one by one", "a slot the game has locked (an item still being rolled for) stays in the loot window, and a bind-on-pickup item still asks first"),
  ],
  Waypoints: [
    R("Name a zone (as your game names it) and a title too, as in /way Elwynn Forest 42 65 Inn, and /way clear removes the waypoint.", "`/way Elwynn Forest 42 65 Inn` names a zone", "`/way clear` removes it"),
    R("All three are on by default, under Map.", "All three are on by default, under Map."),
  ],
  Inventory: [
    R("Each character gets one line, with the name in their class color and a count such as \"5 (bank 3)\", up to six, then \"+N more\" and the total.", "one line per character (the name in their class color, \"5 (bank 3)\"), at most six, then \"+N more\" and the total"),
    R("The bank is read only while it's open, so each character's bank is as it was on their last visit.", "the bank only while it's open, so each character's bank is as it was on their last visit"),
    R("/vg inventory lists the characters remembered, and /vg inventory forget or /vg inventory clear drops one or all of them.", "`/vg inventory` lists the characters remembered", "`/vg inventory forget <name>` drops one and `/vg inventory clear` forgets them all"),
  ],
  Upgrades: [
    R("Rings and trinkets compare with the weaker of the two you wear, a two-hander with both hands, and an empty slot is always an upgrade, except the off hand while you wear a two-hander; gear you can't wear is left alone.", "rings and trinkets compare with the weaker of the two you wear", "a two-hander with both hands", "an empty slot is always an upgrade, except the off hand while you wear a two-hander", "gear you can't wear left alone"),
    R("The default weights are a starting point for Forever's vanilla-style stats, not simulated values.", "The default weights are a starting point for Forever's vanilla-style stats, not simulated values"),
    R("/vg weights shows the weights in use, /vg weights set changes one, and export and import share them as a string; each profile keeps its own.", "`/vg weights` shows the ones in use", "`/vg weights set AGI 1.2` changes one", "`export`/`import` share them as a string. Each profile keeps its own"),
    R("The auction house's {ui:Upgrades list}, under {ui:Auction helper}, judges listings by the same weights.", "auction house's Upgrades list (under Auction helper) judges listings by the same weights"),
  ],
  BrokerStrip: [
    R("Each feed shows its icon and text, its own tooltip on hover, and takes your clicks.", "each shows its icon", "its own tooltip on hover", "and takes your clicks"),
    R("Pick the feeds under {ui:Map} → {ui:Data from other addons}, and move the strip with /vg unlock.", "Pick the feeds under Map → Data from other addons", "movable with `/vg unlock`"),
    R("The addons that share feeds bring what the strip needs, so with none of them installed it stays hidden.", "the addons that share feeds load it, so with none of them the strip stays hidden"),
  ],
  GameAlerts: [
    R("Loss of control (stunned, feared...) shows a little above your character and the talking head at the top left, under the raid tools; hiding the talking head is your choice under {ui:Combat tools}.", "Loss of control (stunned, feared...) shows on a flat panel a little above your character", "the talking head on one at the top left", "under the raid tools", "your choice under Combat tools;"),
    R("The rare announcement is off until you switch it on under {ui:Combat tools}; it plays the raid warning sound with one chat line, out of combat and once per rare.", "(off until you switch it on, under Combat tools), a rare", "with the raid warning sound and one chat line, out of combat and once per rare"),
  ],
  InstancePrep: [
    R("Each item you're short of gets a red mark and \"have / want\", and the reagents are your class's for your level.", "each with a red mark and \"have / want\"", "your class's reagents for your level"),
    R("With nothing short it stays away.", "with nothing short it stays away"),
    R("The card fades after 20 s or on its close button, never checks in combat, and moves with /vg unlock.", "It fades after 20 s or on its close button, never checks in combat"),
    R("/vg prep want food 30 sets how many to carry.", "`/vg prep want food 30` sets one amount directly"),
  ],
  GameTools: [
    R("Turn the Cooldown Manager on in the game's Options (Gameplay Enhancements), or with Vanguard's switch \"{ui:Show the game's manager}\" on the Cooldowns page.", "Options, Gameplay Enhancements", "Show the game's manager"),
    R("With the damage meter there, the tooltip corner moves just above it.", "the tooltip corner moves just above it"),
    RC("Move them with /vg unlock; where your client has Edit Mode, Vanguard stands aside while it's open, and one switch leaves placing them to Edit Mode.", ["Move them with `/vg unlock`; while Edit Mode is open, Vanguard stands aside", "One switch leaves placing them to Edit Mode"], "Core/Movers.lua", "local edit = _G.EditModeManagerFrame", "if type(edit) ~= \"table\" or not edit.HookScript then return end"),
  ],
  FightHistory: [
    R("Switch it on under {ui:Combat tools}.", "(off until you turn it on under Combat tools)"),
    R("The latest fight is in your accent color, and a fight whose figure the game kept hidden leaves an empty slot.", "the latest in your accent color; a fight whose figure the game kept hidden leaves an empty slot"),
    R("Fights are kept even while the strip is off, and it has its own visibility and moves with /vg unlock.", "Fights are kept even while the strip is off", "It has its own visibility"),
  ],
  Windows: [
    R("Friends, the dressing room, the flight map, books and letters get the same look, with pages in light text on the dark panel.", "Friends, the dressing room, the flight map, books and letters (their pages in light text on the dark panel)"),
    R("Tabs become flat tiles with the selected one raised and the others sunk, scroll bars trade the game's track and arrows for a slim rounded track with a rounded thumb inside it, and right-click menus, dropdowns and more of the game's tooltips match the main tooltip's flat panel.", "becomes a flat dark tile that keeps its text and icon, with the selected one raised and the others sunk", "lose the game's track art and arrows and get a slim recessed track with round ends and a soft edge, with a rounded thumb inside it", "every right-click menu and dropdown", "opens on a flat Vanguard panel with a soft shadow", "The other tooltips (item comparison from chat links, the game's buff and party buff tooltips"),
    R("Corners are rounded by default, by size: 8 pixels on windows, 6 on cards, menus and tooltips, 4 on controls; {ui:Square} under {ui:Corners} squares the panels again.", "Rounded is the default, with the radius by size", "4 pixels on controls, tabs and HUD frames, 6 on cards, wells, menus and tooltips, 8 on windows and dialogs", "Square gives the panels, tabs and HUD frames square corners again"),
    R("The character pane shows each worn item's durability on its slot, colored like the info strip's.", "The character pane shows each worn item's durability on its slot, colored like the info strip's"),
  ],
  Tooltips: [
    R("Vanguard's text size slider (under General, 70% to 130%) sizes tooltip text too.", "slider (/vg > General, 70% to 130%) sizes all of Vanguard's text, chat and tooltips included"),
    R("The sell price is left out where the game already shows a price.", "(unless the game already shows a price)"),
  ],
  TalentPlanner: [
    R("A rank the plan can never reach, because a talent it hangs from or its row's points are missing from the plan, is marked red.", "a rank the plan can never reach (a talent it hangs from, or its row's points, missing from the plan", "is marked red"),
    R("At a level-up, chat names the next pick, and \"{ui:Spend planned points at a level-up}\" (off until you tick it) buys them without asking.", "At a level-up chat names the next pick", "\"Spend planned points at a level-up\" (under `/vg` → Talents, off until you tick it) buys and applies them without asking"),
    R("Plans are kept per character and spec, and /vg talents export and import share one as a string for your class.", "Plans are kept per character and spec (Primary, Secondary)", "`export` and `import` share it as a string (for your class only"),
  ],
  Nameplates: [
    R("The level is colored by how hard the unit is for you, and your target also gets a 2-pixel accent glow.", "the level (colored by how hard the unit is for you)", "a 2-pixel accent glow"),
    R("The quest \"!\" shows when the game says so plainly or the unit's tooltip data lists a quest of yours, and a switch turns it off.", "when the game says so plainly, or when the unit's tooltip data from the client lists a quest title or objective of yours"),
    R("Players' plates show their big defensives and important buffs, and the buffs you cast on friendly players, right of the bar; the plate under the mouse gets a faint wash, so you can see which one a click will hit.", "Players' plates show their buffs right of the bar: big and external defensives and important buffs (immunities, major cooldowns) on friend and foe", "the buffs you cast on friendly players", "The plate under the mouse gets a faint wash, so you can see which one a click will hit"),
    R("A plate first drawn during a fight uses Vanguard's own icons, and switches to the game's when the fight ends.", "A plate first drawn during a fight uses Vanguard's own icons", "switches to the client's once the fight ends"),
  ],
  Situations: [
    R("One situation holds at a time: the first of PvP, Instance, Raid, Party, Resting and Solo.", "One situation holds at a time, the first of PvP"),
    R("/vg situation record raid starts recording, and /vg situation stop saves it.", "`/vg situation record raid`", "**Stop recording and save** (`/vg situation stop`"),
    R("Only what you changed is kept, and only frames' spot, scale, opacity and anchors, the info strip, menu bar and XP bar visibility, the info strip's parts and the nameplates' levels, threat colors, target border and quest marks, and the {ui:Calm HUD} can be recorded.", "only what you changed is kept", "An override can hold any frame's spot, scale and opacity", "the nameplates' levels, threat colors, target border and quest marks, and the Calm HUD, and the Situations page lists them; nothing else is recorded"),
    R("Your profile is always saved and exported with your own values, and profiles carry their situations.", "your profile is always saved and exported with your own values", "Profiles carry their overrides"),
  ],
};

// A module's longer sentences, in order (empty when none).
export function longerOf(key) {
  return (LONGER[key] || []).map((x) => x.s);
}

// A module's longer sentences with whether the release's README backs each one: { s, current }. A
// sentence pinned only to the addon's code counts as current only while the release is the pinned source
// (same), since the code at the release is not read at build time.
export function longerRows(key, releaseReadme, same) {
  return (LONGER[key] || []).map((x) => ({ s: x.s, current: x.readme?.length ? x.readme.every((p) => readmeSays(releaseReadme, p)) : same }));
}

// A phrase as the addon's feature pages may start a paragraph with it: capitalised.
export const capitalised = (phrase) => phrase.charAt(0).toUpperCase() + phrase.slice(1);

// Whether the README says a phrase. Since the docs split a README bullet's text
// opens a paragraph on its feature page, so its first letter may be a capital.
export function readmeSays(readme, phrase) {
  return readme.includes(phrase) || readme.includes(capitalised(phrase));
}

// README phrases the longer text needs that the README no longer has, as "Module: phrase".
export function longerGaps(readme) {
  const gaps = [];
  for (const [key, list] of Object.entries(LONGER)) for (const x of list) for (const p of x.readme || []) if (!readmeSays(readme, p)) gaps.push(`${key}: ${p}`);
  return gaps;
}

// Modules new since v0.5.0, written from the README at the pinned source: their longer text and
// the sentences under them. Same rules as above; every phrase is checked against the README.
Object.assign(MORE, {
  GroupThreat: { more: "A small movable panel lists up to five members of your party or raid by their threat on your target, highest first, in the threat colors once a member has aggro. It shows only in a group with a hostile target, and hides itself when the game hides threat values.",
    check: ["a small movable panel (`/vg unlock`", "listing up to five members of your party or raid by their threat on your target, highest first", "(in the threat colors once a member has aggro)", "It shows only in a group with a hostile target", "the panel hides itself and never compares or adds up a hidden value"], from: "Group threat" },
  CooldownGaps: { more: "A small, display-only row of icons for what the game's Cooldown Manager misses: the on-use trinkets you wear, items and spells you choose, your pet's abilities and totems you have down. It adds to the game's manager and never replaces it. Off until you switch it on; it applies at once, or when the fight ends.",
    check: ["a small, display-only row of icons for what the game's Cooldown Manager misses", "off until you tick \"Gaps row\" on the Cooldowns page (it applies at once, or when the fight ends", "It adds to the game's manager and never replaces it", "It shows the on-use trinkets you wear", "your pet's abilities from the pet bar, and totems you have down"], from: "Cooldown gaps" },
  CooldownGlow: { more: "A Cooldown Manager icon whose aura is in the last part of its time gets the accent glow ring, for spells that lack the game's own pandemic flag, heal-over-time spells especially. Off until you switch it on, and you choose the share.",
    check: ["a Cooldown Manager icon whose aura has less than that share of its time left gets the accent glow ring, for spells that lack the game's own pandemic flag", "(off until switched on:", "heal-over-time spells especially"], from: "Cooldown Manager glow" },
  CraftQueue: { more: "A list of crafts to make, shown in a small panel beside the profession window and kept for each character. Queue the recipe on display in a profession window, see the reagents you're still short of, and open the next recipe with its count shown in the cost panel and in chat; you type it in the profession window and press Create. It also notes profession cooldowns and ranks the recipes that pay best. Nothing is bought, posted or crafted for you.",
    check: ["a list of crafts to make, shown in a small panel", "beside the profession window", "each character's own whatever profile it uses", "`/vg craft add [n]` queues n (up to 999) of the recipe on display", "`/vg craft next` opens the first recipe, puts its count in the cost panel's Crafts box and says in chat how many to make", "you set that count in the profession window's own box (Vanguard never writes it) and press Create", "It also notes each profession cooldown it sees", "ranks the recipes you know whose prices are all known", "Nothing is bought, posted or crafted for you"], from: "Craft queue" },
  MailTools: { more: "A panel beside the mail window, with a search box and a filter (All, Money, Items, Sales), lists the inbox mails that hold the words you typed, with a Take button for each one's money and first item. Presets fill the Send Mail tab for your alts. Nothing is taken, attached or sent without your click.",
    check: ["a panel with a search box and a filter button (All, Money, Items, Sales) lists the inbox mails that hold every word you typed", "takes a mail's money and its first item, one click each", "Presets send items to your alts", "Nothing is taken, attached or sent without your click"], from: "Mail tools" },
  Rolls: { more: "A small panel lists the group's /roll results, highest first, with the top roll in your accent color. Where the client has the loot history, it also lists the last four items the group rolled for, with each member's choice and roll. Nothing rolls for you.",
    check: ["a small panel, movable with `/vg unlock`, listing the group's `/roll` results, highest first, with the top roll (or rolls, on a tie) in your accent color", "the panel also lists the last four items the group rolled for", "Nothing rolls for you"], from: "Roll tracker" },
  Meter: { more: "A small flat, movable panel shows the top lines of the game's damage meter for the current fight, each a bar in the player's class color with a rank, a name and a per-second figure (yours in the accent). Click the title to step through the kinds (damage and healing per second, damage and healing done, damage taken, interrupts, dispels, deaths). Off until you turn it on.",
    check: ["a small flat, movable panel with the top lines of the game's damage meter for the current fight", "each a theme bar in the player's class color with a rank, a name and a per-second figure (yours in the accent)", "Click the title to step through the kinds (damage and healing per second, damage and healing done, damage taken, interrupts, dispels, deaths", "off until you turn it on under Combat tools → Vanguard meter"], from: "Vanguard meter" },
  SpellRanks: { more: "Two switches, both off until you tick them. {ui:Notice older ranks on bars} says in chat when a bar button holds an older rank of a spell you know a higher rank of, and /vg ranks swap puts the newest rank there. {ui:Remember what trainers teach} remembers what each trainer you open teaches, and /vg trainers next lists what the next levels bring.",
    check: ["both switches start off, under Town and gear", "(the bar notice) says in chat, once and out of combat", "`/vg ranks swap` puts the newest rank on them", "(trainer memory) remembers", "`/vg trainers next` lists what the next five levels bring and where to learn it"], from: "Spell ranks" },
  QuestGuide: { more: "Quest help from the client's own data only, never a community quest database: a {ui:New} mark on quests new in WoW Forever when the client flags them, quest-start pins on the world map, and an arrow that follows the quest you Shift-click in the tracker.",
    check: ["from the client's own data only, never a community quest database", "a **New** mark in your accent", "after the title of quests new in WoW Forever", "**quest-start pins** on the world map, a small gold \"!\"", "Shift-click a quest in the tracker and the game's own quest marker follows it"], from: "Quest guidance" },
  OfficerLoot: { more: "For a raid leader or officer: a soft-reserve list kept on this character. A roll by a player who reserved the item being rolled for is marked [SR] in the roll tracker. Nothing is synced or sent for you.",
    check: ["for a raid leader or officer, a soft-reserve list", "The list is kept on this character (not in the profile, not synced)", "a roll by a player who reserved the item being rolled for is marked \"[SR]\" in front of their name", "off until switched on: `/vg loot on`"], from: "Officer loot tools" },
  Coexist: { more: "At login Vanguard notices addons that do a job one of its modules also does (bag, nameplate, action bar and unit frame addons among them), and says so once in chat. The Modules page then offers Turn off or {ui:Keep both} for each.",
    check: ["at login Vanguard notices addons that do a job one of its modules also does", "(bag, nameplate, action bar, unit frame", "says so once in chat", "**Turn off** or **Keep both** for each", "an answer isn't asked again in that profile"], from: "Other addons" },
  GroupBoard: { more: "Experimental: it has not been seen working in the game yet, so the board may stay empty. WoW Forever has no Dungeon Finder, so groups form in chat. The board lists each player's latest looking-for-more or looking-for-group post from the numbered channels and yell: the dungeon with its level range, the roles it names, who posted it and how long ago. Click a row to open a whisper; nothing is ever sent for you.",
    check: ["WoW Forever has no Dungeon Finder, so groups form in chat", "lists each player's latest looking-for-more or looking-for-group post on a board, newest first", "Click a row and the chat box opens a whisper to them with a message filled in", "Nothing is ever sent for you"], from: "Group board" },
});

Object.assign(LONGER, {
  GroupThreat: [
    R("It is off until you turn it on under {ui:Unit frames}, and the switch applies at once, or when the fight ends.", "off until you turn it on under Unit frames; the switch, and its row, apply at once, or when the fight ends"),
    R("Each line is a name and a percentage, such as “Name 87%”.", "as \"Name  87%\""),
    R("It updates in combat, since nothing in it is protected.", "updates in combat since nothing in it is protected"),
  ],
  CooldownGaps: [
    R("Choose items with /vg gaps add and spells with /vg gaps spell add, each by link or by name.", "`/vg gaps add <item>`: a link, an ID or a name", "`/vg gaps spell add <spell>`: a link, an ID or a name"),
    R("A switch also draws the Cooldown Manager's essential and utility cooldowns there, as Vanguard icons.", "\"Add the manager's cooldowns\" ticked"),
    R("Where the client hides a cooldown's numbers, the icon shows nothing rather than a guess.", "where the client hides a cooldown's numbers the icon shows nothing rather than a guess"),
    R("Nothing on it is clickable, and it works the same in combat.", "Nothing on it is clickable, and it works the same in combat"),
  ],
  CooldownGlow: [
    R("The share is a slider, 30% by default and from 10 to 60; /vg cdmglow sets it from chat.", "30 % by default, 10 to 60", "`/vg cdmglow [on|off|<percent>]`"),
    R("It decorates the game's own icon and never copies it.", "It decorates the game's own icon and never copies it"),
    R("Where the client hides the time, or which aura an icon tracks, the glow stays off with no error; the glow itself is static, with no fade.", "when the time is hidden, or the game hides which aura an icon tracks, the glow stays off with no error", "The glow is static (no fade)"),
  ],
  CraftQueue: [
    R("It is off until you turn it on under {ui:Town and gear} → {ui:Craft queue}.", "off until you turn it on under Town and gear → Craft queue"),
    R("/vg craft lists the queue and the reagents you are still short of, and /vg craft stock raises {ui:Keep stocked} to what the queue still needs in your bags.", "`/vg craft` lists the queue and the reagents you are still short of", "`/vg craft stock` raises Keep stocked to what the queue still needs in your bags"),
    R("A craft you finish comes off the queue; done takes one off and clear empties it.", "a craft you finish (your own cast, out of combat) comes off the queue", "`done` takes one off and `clear` empties it"),
    R("/vg craft cd lists every character's profession cooldowns, and /vg craft top ranks the best five recipes by profit.", "`/vg craft cd` lists every character's", "`/vg craft top`: the best five"),
  ],
  MailTools: [
    R("It is off until you turn it on under {ui:Town and gear} → {ui:Mail tools}.", "off until you turn it on under Town and gear → Mail tools"),
    R("/vg mail followed by words prints the same matches in chat.", "`/vg mail <words>` prints the same matches in chat"),
    R("A preset is made with /vg mail preset add <name> <character> [words]; its button types the character in and attaches the matching items, up to the game's 12.", "`/vg mail preset add <name> <character> [words]`", "up to the game's 12"),
    R("Attaching happens out of combat, and you press Send.", "out of combat and never while a spell waits for its target", "; you press Send"),
  ],
  Rolls: [
    R("It is on by default, with its switches under {ui:Combat tools}.", "on by default; switches under Combat tools"),
    R("A round is the rolls in one range (1-100, 1-6...) within 30 seconds of each other, and the panel goes 30 seconds after the last roll.", "A round is the rolls in one range (1-100, 1-6...) within 30 seconds of each other", "goes 30 seconds after the last roll"),
    R("/vg rolls lists the session's rolls, newest first, and /vg rolls clear forgets them.", "Up to 40 rolls are kept this session", "`/vg rolls` lists them, newest first, and `/vg rolls clear` forgets them"),
    R("Where the client lacks the loot history, that part stays off and the /roll list still works.", "where it doesn't, or the history holds nothing for a roll, that part stays empty with no error and the `/roll` list still works"),
  ],
  Meter: [
    R("It shows three to ten lines, eight by default.", "up to ten (three to ten, eight by default)"),
    R("It reads the game's meter every half second, in combat too, and never counts, compares or sorts the figures itself.", "It reads the game's meter every half second, in combat too", "never counted, compared or sorted by Vanguard"),
    R("A line the client hides is drawn blank rather than guessed, and a list the client hides shows “{ui:No damage yet this fight}” (or “{ui:No healing yet this fight}”).", "a line the client hides is drawn blank rather than guessed", "a list the client hides shows \"No damage yet this fight\""),
    R("The game's own meter is left alone; turn it off in the game's settings to see only this one.", "the game's own meter is left alone (turn it off in the game's settings to see only this one)"),
  ],
  SpellRanks: [
    R("/vg ranks lists those buttons and what each would become; nothing changes.", "`/vg ranks` lists those buttons", "and what each would become (nothing changes)"),
    R("Swapping works out of combat only, and never with something on your cursor.", "out of combat only and never with something on your cursor"),
    R("Trainer memory is kept for your class and the whole account, and a level-up says what comes next too.", "for your class and side, for the whole account", "a level-up says the same"),
    R("No rank or level table ships with Vanguard: it reads only your spellbook and the trainers' windows.", "no rank or level table ships with Vanguard"),
  ],
  QuestGuide: [
    R("Each part has its own switch under {ui:Quests} → {ui:Finding your way}.", "each part switched under `/vg` → Quests → Finding your way"),
    R("Without a quest flag from the client, nothing is marked.", "without one nothing is marked"),
    R("Hover a pin for the quest, and click it to point the arrow there.", "(hover one for the quest", "click it to point the arrow there"),
  ],
  OfficerLoot: [
    R("/vg loot add <player> <item> adds a reserve, /vg loot list prints them, and /vg loot clear asks first, then forgets them.", "`/vg loot add <player> <item>` adds a reserve", "`/vg loot list` prints them by item and `/vg loot clear`", "asks first, saying how many reserves go", "then forgets those reserves"),
    R("Names are compared without case and without a “-Realm” ending.", "Names are compared without case and without a \"-Realm\" ending"),
    R("The roster lists the group, tanks then healers then damage then the rest.", "listing the group, tanks then healers then damage then the rest"),
    R("/vg loot focus <item> names the item a round of /roll is for, since a /roll line says nothing about it.", "`/vg loot focus <item>` names one yourself", "since a `/roll` line says nothing about its item"),
  ],
  Coexist: [
    R("The Modules page shows an Other addons card with a choice for each.", "an **Other addons** card"),
    R("Nothing changes until you click.", "nothing changes until you click"),
    R("An answer isn't asked again in that profile.", "an answer isn't asked again in that profile"),
  ],
  GroupBoard: [
    R("Open it with /vg lfg, or {ui:Open the group board} under {ui:Chat} → {ui:Group board}.", "`/vg lfg`, or **Open the group board** under Chat → Group board"),
    R("A filter button shows all posts, only looking for more or only looking for a group, and {ui:Only dungeons for my level} is on by default.", "**Only dungeons for my level** (on by default)"),
    R("Posts go after 10 minutes (5 or 20 if you like), and a newer post from the same player replaces the older one.", "Posts go after 10 minutes (5 or 20 if you like)", "a newer post from the same player replaces the older one"),
    R("In dungeons and raids, where the game hides chat from addons, nothing is read.", "In dungeons and raids, where the game hides chat from addons, nothing is read"),
  ],
});
