// The Changelog page's words: each release in player language, newest first.
// Every line names the merged changes it comes from in `from` (addon pull
// request numbers). `from` is never shown on the site; it's there so each
// line can be traced back. No line may describe something that isn't merged.

// The player-language notes for each published release, by tag. A release
// missing here falls back to the titles in its GitHub release notes.
export const RELEASE_NOTES = {
  "v0.3.0": [
    { text: "A new look, Slate & Brass: flat slate panels, a brass accent and crisp one-pixel borders at any UI scale.", from: [19, 25] },
    { text: "Vanguard's own font (Fira Sans Condensed), new artwork and a new logo.", from: [20] },
    { text: "Softer surfaces: a light sheen, soft shadows and one consistent set of text sizes.", from: [21] },
    { text: "A redesigned options window: a header, an icon for each page, settings grouped on cards, and new kinds of controls.", from: [22] },
    { text: "Frames: a choice of bar texture, bars that fill smoothly, a dark style for the raid frames, and glows.", from: [23] },
    { text: "Gentle motion and sounds, flashes on the cast bars, and a small menu on each frame while frames are unlocked.", from: [24] },
  ],
  "v0.2.0": [
    { text: "Cast bars, and buffs and debuffs on your target and focus.", from: [14] },
    { text: "Raid frames: players out of range fade, and raid icons, ready check, resurrection and leader marks show.", from: [15] },
    { text: "Tooltips: a flat look, colored by class or by how friendly the unit is, with a line saying what it targets, in a set spot on screen.", from: [16] },
    { text: "Nameplates: flat bars, threat colors, debuffs, cast bars and a border on your target.", from: [17] },
  ],
  "v0.1.0": [
    { text: "The first release: the Vanguard look, unlock mode for moving frames, and profiles. Other addons can dress their windows in the Vanguard look too.", from: [1] },
    { text: "Unit frames: player, target, target of target, focus, pet and party.", from: [2] },
    { text: "Eight action bars, with bar paging, key bindings and cooldowns.", from: [3] },
    { text: "Minimap, chat and bags in the Vanguard look, with the zone name inside the minimap.", from: [4, 5] },
    { text: "Action buttons are tinted when you're out of range; XP and reputation bars.", from: [6] },
    { text: "Profiles: share settings as a text string, use a profile per specialization, and make, copy or delete profiles.", from: [7] },
    { text: "The options window.", from: [8] },
    { text: "Raid frames, with click casting and hover keys.", from: [9, 10] },
    { text: "Raid frames show debuffs you can remove and your heals over time.", from: [11] },
    { text: "Healer extras: incoming heals, shields, aggro and missing buffs.", from: [12] },
    { text: "Restyled pet, stance and extra action buttons, and a button to leave a vehicle.", from: [13] },
  ],
};

// v0.4.0, the first release named Vanguard: grouped, since it holds everything
// merged from #26 to #124 (the setup wizard, quests, the rename, the auction
// helper, F1-F7 and this batch's fixes).
RELEASE_NOTES["v0.4.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Setup wizard", text: "The first time you log in on an account, a short setup helps you pick a layout (Damage and tanking, Healing, or Like the game's), your screen size, your colors, and where things go. Open it again any time with /vg setup.", from: [40, 71, 80] },
      { label: "{ui:Quests}", text: "Vanguard's own quest dialog, quest tracker and quest log. Pick lines and rewards with the number keys, and press Space to accept, continue or complete.", from: [64, 65, 66, 67] },
      { label: "{ui:Quests}", text: "Quest helpers that can accept quests, turn in finished ones and skip the chatter. Each is off until you switch it on, and holding Shift skips them.", from: [64] },
      { label: "{ui:Click casting}", text: "Set up click casting without typing: pick spells from your spellbook on a grid of mouse buttons and modifier keys, add hover keys, start from a layout for your class, and share or copy your bindings.", from: [78] },
      { label: "{ui:Click casting}", text: "A switch (off until you turn it on) to use the game's own click casting bindings on Vanguard's frames instead.", from: [80] },
      { label: "Groups & raids", text: "Boss frames, and a raid tools bar for leaders and assistants: ready check, pull timer, role check, target icons and world markers.", from: [60] },
      { label: "Groups & raids", text: "Main tank frames that show what each tank is targeting, and small frames for your party's pets and targets (off until you switch them on).", from: [70] },
      { label: "{ui:Fight history}", text: "Your damage per second and your place in each fight this session, as a row of bars under the damage meter. Off until you switch it on.", from: [81] },
      { label: "{ui:Vendor memory}", text: "Vanguard remembers what merchants sell, so item tooltips can say who sells an item and where. /vg stock says where to buy what you keep stocked.", from: [81] },
      { label: "{ui:Instance prep}", text: "At a dungeon or raid door, or on a ready check, a card lists what you're short of: ammo, soul shards, reagents, food and drink, bandages, potions, repairs and your stocked items.", from: [81] },
      { label: "{ui:Chat watch}", text: "Pick words to watch for in chat (for example LFM). When someone says one, you hear a sound and see a note; click it to whisper them.", from: [81] },
      { label: "{ui:Situations}", text: "Record a different layout and settings for solo, party, raid, PvP, instances or resting. They switch on their own, out of combat, as you move between them.", from: [81] },
      { label: "{ui:Auction helper}", text: "A panel beside the auction house: shopping lists, a sell card that suggests a price just under the cheapest, prices from your scans in item tooltips, and a check for auctions of yours that someone undercut. It only posts or cancels when you click.", from: [81] },
      { label: "{ui:Your buffs}", text: "Your buffs and debuffs in Vanguard's look next to the minimap, with weapon enchants in front. Right-click a buff to cancel it.", from: [43] },
      { label: "{ui:Info strip}", text: "A strip under the minimap with durability, free bag slots, frame rate and latency, gold, ammo or soul shards and the time, plus XP and gold per hour while you level and, if you like, your damage per second.", from: [44, 59, 69, 80] },
      { label: "{ui:Errands}", text: "{ui:Train all} at a trainer in one click, keep items stocked from merchants, and a timer for each flight.", from: [59] },
      { label: "At merchants", text: "Repair with your own gold, sell gray items, and fewer repeated error messages.", from: [44] },
      { label: "Combat aids", text: "A swing timer, sparks on your power bar for the five-second rule and energy ticks, your threat on your target, and your pet's happiness.", from: [46, 47] },
      { label: "Class extras", text: "Totem timers for shamans (right-click to destroy a totem) and a mana bar for druids in forms, under the player frame.", from: [41] },
      { label: "{ui:Nameplates}", text: "Levels in difficulty colors, and a gold mark on units your quests need.", from: [47, 69] },
      { label: "Chat and minimap", text: "{ui:Clickable web links in chat}, a Copy button for recent chat, other addons' minimap buttons gathered in a drawer, and optional auto-accept for summons and resurrections (and auto-decline for duels).", from: [63] },
      { label: "{ui:Comfort}", text: "Quality colors on bag items, the bank in Vanguard's look, durability on the character pane, and how many you own and what an item sells for in its tooltip.", from: [59, 62] },
      { label: "{ui:Bags}", text: "A Sort button, and the combined bag grouped into sections such as Quest items, Equipment and Junk.", from: [44, 80] },
      { label: "Away screen", text: "While you're away, the screen dims to a card with your character, zone, time away and XP.", from: [69] },
      { label: "{ui:Faction look}", text: "A crest and a heading font for your faction: crossed swords for the Alliance, crossed axes for the Horde.", from: [73] },
      { label: "{ui:Game windows}", text: "The game's windows, popups, quest tracker, loss of control alert, talking head, Cooldown Manager and damage meter in Vanguard's look.", from: [53, 57, 58, 68] },
      { label: "Moving frames", text: "Every movable frame has its own size and opacity, and bars and strips can show always, on mouseover, in combat, or not at all.", from: [34, 80] },
      { label: "Key bindings", text: "Keybind mode: type /vg keybind, hover an action button and press a key.", from: [80] },
      { label: "{ui:Other addons}", text: "Fonts and bar textures shared by other addons show in Vanguard's pickers, and button-skinning addons can skin Vanguard's buttons.", from: [80] },
      { label: "Alerts", text: "An optional alert when a rare is nearby, and restyled Hardcore death notices.", from: [80] },
      { label: "Renamed", text: "ForeverUI is now Vanguard, because another, unrelated addon is published as ForeverUI. The commands are /vg and /vanguard. Settings don't move over by themselves: type /fui export before you update and /vg import after (old ForeverUI strings import fine), then delete the old ForeverUI folder.", from: [110, 111, 121] },
      { label: "{ui:Gear upgrades}", text: "An item's tooltip says how it compares with what you wear (for example “Upgrade +12%”), an arrow marks upgrades in the combined bag and on quest rewards, and /vg weights shows or changes the stat weights for your class and role.", from: [119] },
      { label: "Other characters' items", text: "Item tooltips list which of your other characters on the realm have the item, in their bags or bank. /vg inventory lists the characters remembered.", from: [119] },
      { label: "{ui:Waypoints}", text: "/way with coordinates puts a waypoint on the map you're on, and the game's own arrow points to it. While the world map is open, a line along its bottom shows your coordinates and the cursor's.", from: [119] },
      { label: "{ui:Quest tracker}", text: "When a quest addon Vanguard recognizes is loaded, that addon's tracker shows instead of Vanguard's, so there are never two.", from: [119] },
      { label: "Boss mod docks", text: "Two spots you can move for boss mods' timer bars. /vg dock lines up the bars of the boss mods it can dock, and for the others chat says where to drag their anchors.", from: [119] },
      { label: "{ui:Broker strip}", text: "Other addons' data feeds (gold trackers, durability, guild counts) in a thin strip along the top edge of the screen. Pick up to four.", from: [119] },
      { label: "{ui:Auto-accept}", text: "{ui:Faster auto-loot}: when the game is auto-looting, every slot is taken at once. Items being rolled for and bind-on-pickup items still wait.", from: [119] },
      { label: "{ui:Auction helper}", text: "Selling: a sell card with the quantity, stack size and number of stacks, a price suggested just under the cheapest (never under a vendor's price), a bid and the auction length. Post puts up one stack per click and loads the next, with a running count.", from: [108] },
      { label: "{ui:Auction helper}", text: "Shopping: lists you can rename, duplicate, delete, export and import (lists from another auction addon too), filters per item, every listing of an item sortable by column, and a Recent list of your last 20 searches.", from: [108] },
      { label: "{ui:Auction helper}", text: "Your auctions: each one someone undercut is marked, {ui:Cancel next undercut} cancels them one click at a time, and sold or expired items can be relisted from your bags.", from: [108] },
      { label: "{ui:Auction helper}", text: "Prices are kept per realm and faction. Every scan and search feeds them, with each item's daily low and market value for 30 days.", from: [108] },
      { label: "{ui:Auction helper}", text: "A Deals card of listings priced under a vendor's price or well under market value, price alerts for shopping list items with a max price, and a Restock list made from what you're short of.", from: [109] },
      { label: "{ui:Auction helper}", text: "Beside the profession window: what a recipe's reagents cost, what the item sells for and the profit. A sales ledger of what sold, ran out or was cancelled, and disenchant values in tooltips.", from: [109] },
      { label: "{ui:Auction helper}", text: "Other addons can read Vanguard's auction prices through an API that follows another auction addon's function names. It never posts, buys or cancels.", from: [109] },
      { label: "{ui:Chat watch}", text: "The toast shows the auction price beside a linked item.", from: [109] },
      { label: "Bug reports", text: "/vg report puts everything a bug report needs in one box, ready to copy and paste into the Feedback form on this site.", from: [124] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Auction helper}", text: "A bare number typed in any price box means gold.", from: [123] },
      { label: "Raid and party frames", text: "Easier to read: softer class colors, outlined names, a shield for tanks and a cross for healers, and a set place for each mark so nothing overlaps.", from: [32, 39, 54] },
      { label: "Raid and party frames", text: "They start just above your player frame, big raids are drawn smaller so they fit, and groups can be laid out as rows.", from: [51, 60, 61, 104] },
      { label: "{ui:Action bars}", text: "Empty slots stay hidden until you drag something, each bar has its own number of buttons, buttons per row and size, and bar 1 is the top row.", from: [34, 35] },
      { label: "{ui:Layout}", text: "One centered layout that holds together at any UI scale, with sizes chosen for 1080p screens.", from: [51, 81] },
      { label: "Text", text: "{ui:Text size} changes at once, chat has its own text size, and tooltips use Vanguard's font.", from: [50] },
      { label: "Options", text: "A dot marks each setting you changed (click it to put the default back), every part has a plain description, profiles are managed in the window, search jumps to the setting, and the keyboard and mouse wheel move around the window.", from: [48, 49, 81] },
      { label: "A calmer screen", text: "Frames in the middle of the screen drop their sheen and shadow (a switch brings the shadow back), with a new Soft bar texture.", from: [54] },
      { label: "Menu and bags", text: "The game's menu and bag buttons sit together in one bar in the corner, with Vanguard icons.", from: [52, 55, 57, 58, 81] },
      { label: "Game menu", text: "A Vanguard button at the top of the Escape menu, or just under it where your client's menu can't take new buttons.", from: [59, 75] },
      { label: "{ui:Profiles}", text: "Choosing a profile takes effect at your next reload, a whole profile string can bring its UI scale along, and a profile remembers its Edit Mode layout.", from: [79, 80] },
      { label: "Edit Mode", text: "The game's Edit Mode shows Vanguard's frame handles too, so you can move everything in one place.", from: [69] },
      { label: "{ui:Nameplates}", text: "Your target gets a small diamond and an accent border.", from: [55, 81] },
      { label: "{ui:Quests}", text: "Long quest text and long quest lists scroll with the mouse wheel.", from: [79] },
      { label: "Performance", text: "Less work in big raids and with many nameplates on screen, and /vg perf to see what Vanguard costs.", from: [77] },
      { label: "Bug reports", text: "/vg errors lists what went wrong this session, and a red number on the addons button shows when something did.", from: [42, 75, 80] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Reloading", text: "The Reload buttons now work on WoW Forever.", from: [41] },
      { label: "Loading", text: "Vanguard no longer shows as out of date on WoW Forever, and a problem in one part no longer stops the rest.", from: [39, 75] },
      { label: "Old game builds", text: "/vg status warns when your WoW Forever build is too old to keep addon settings.", from: [56] },
      { label: "Hover keys", text: "When the game can't run the code hover keys need, bar 1 paging and the raid frames keep working, and hover keys now work with Shift or Ctrl held.", from: [76, 79] },
      { label: "{ui:Raid frames}", text: "Names are no longer hidden under incoming heals, no error when the game hides health, and no false missing-buff warnings in instances (any paladin blessing counts).", from: [36, 39, 55] },
      { label: "{ui:Unit frames}", text: "Your level updates when you level up, and frame shadows sit evenly.", from: [45] },
      { label: "{ui:Game windows}", text: "No more errors when mail arrives or when you open Edit Mode, and quest and gossip text is easy to read.", from: [56] },
      { label: "{ui:Action bars}", text: "Tooltips, self-cast and focus-cast work on every button, and hidden empty slots no longer block clicks.", from: [79] },
      { label: "Conversations", text: "Hiding the interface with Alt-Z no longer ends a conversation with an NPC.", from: [79] },
      { label: "Saved settings", text: "A damaged entry in your saved settings no longer stops Vanguard loading, and a bad frame spot in an imported profile no longer loses the unit frames.", from: [81] },
      { label: "Freezes and errors", text: "Unlocking with a grid size of 0 no longer freezes the game, and there's no longer an error at every login, when pressing the minus key in click casting, from /vg stock with Errands off, or on the Healing options page with raid heals off.", from: [81] },
      { label: "Cast bars and swing timer", text: "Channeled spells empty instead of filling, an interrupted channel no longer flashes as finished, and the swing timer starts over after a weapon swap.", from: [81] },
      { label: "Bars and counts", text: "Shift+number bar paging works in a stance, form or stealth, and item and reagent counts show on action buttons on WoW Forever.", from: [81] },
      { label: "Groups", text: "A quick second ready check keeps its answers, and group changes during a fight no longer pile up work for the end of it.", from: [81] },
      { label: "Boss levels", text: "A “??” boss level shows in red instead of gray.", from: [81] },
      { label: "Russian", text: "Russian headings use a font with Cyrillic letters.", from: [81] },
      { label: "{ui:Profiles}", text: "A profile deleted on another character no longer comes back empty: a character that used it moves to Default. {ui:Copy here} while a switch waits for a reload copies into the profile you'll use after it.", from: [124] },
      { label: "Moving frames", text: "Trying to unlock frames during a fight now says “{ui:In combat. Try again once combat ends.}”", from: [124] },
    ] },
  ],
};

// v0.5.0: everything merged from #122 to #182. Not listed: changes only the addon's
// developers see (#122, #125, #126, #127, #128, #160, #163, #168, #172, #173:
// tests, builds, CI, the license and the CurseForge setup), and fixes to things
// that never shipped in a release (#166, #175, #180: the reworked menu bar
// drawing empty or blurred, the new auction tabs failing to build).
RELEASE_NOTES["v0.5.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "{ui:Talent planner}", text: "Plan where your talent points will go before you have them, on the game's own talents window. With Plan on, a click sets the rank you want instead of buying it; the planned ranks show as badges and the next pick is ringed. {ui:Spend planned} (or /vg talents spend) buys them in a legal order, chat names the next pick at each level-up, and plans are kept per character and spec and can be shared as a string.", from: [162] },
      { label: "{ui:Auction house}", text: "Vanguard's auction helper is now two tabs on the game's window, Shopping and Selling, each card in its own bordered box. Shopping lists your shopping lists, Recent, Deals and a new {ui:Upgrades list} (armor and weapons on the auction house that beat what you wear, by Gear upgrades' stat weights) beside one wide table with sortable columns. Selling has the sell card, what's up now and your auctions.", from: [174, 177] },
      { label: "Setup for each character", text: "A new character on an account that has finished setup gets the wizard too, with a Profile step first: share your other characters' profile, or give this one a copy of its own. Closing the wizard early asks again at the next login, {ui:Skip setup} ends it for good, and {ui:Keep my current layout} moves nothing, so running it again with /vg setup or {ui:Run setup} (under General) changes only what you pick.", from: [179] },
      { label: "{ui:Game windows}", text: "Many more of the game's windows get Vanguard's flat panel, close button, title and buttons: mail, guild, channels, friends and guild creation; the hunter's pet stable, the class trainer, separate bag windows, loot and item dialogs, the macro window and the stopwatch; the game's options, the addon list, Edit Mode, keybinding and help windows; and the world map, group finder, calendar and Legacy window. Each group has its own switch under Bars, map, chat.", from: [129, 130, 131, 132, 133] },
      { label: "Menus and tooltips", text: "Right-click menus and dropdowns open on a flat Vanguard panel, and more of the game's tooltips (item comparisons, buff tooltips, keybinding tooltips, whisper name suggestions) match the main tooltip.", from: [134] },
      { label: "Tabs and scroll bars", text: "Tabs on the game's windows become flat tiles with an accent line on the selected one, side tabs on the character pane get the same, and the game's scroll bars get a flat track and a raised thumb. The inside of the character pane (reputation and skill bars, headers, stat boxes, the equipment flyout) is dressed too.", from: [136, 157] },
      { label: "Window controls", text: "Close, maximize and minimize buttons in Vanguard's own look, in the same place on every window: a plain cross and two diagonal arrows on a square tile that turns red behind the close button under the mouse.", from: [157, 161, 181] },
      { label: "Your buffs and the swing timer", text: "The game's own swing timer, its external defensives and deadly debuff frames, the crafting cast bar and the possess bar take Vanguard's look. The game's swing timer is hidden while Vanguard's is on.", from: [135] },
      { label: "Feedback in game", text: "/vg feedback asks the same questions as the Feedback form on this site (bug or feature) and makes one block to copy. Paste it into the form here and it fills the fields. There's a {ui:Feedback} page of its own at the end of the options window, too.", from: [152] },
      { label: "{ui:Healing}", text: "The buffs to watch for are listed for every class, each with its icon and an on/off switch, with yours first, plus your spellbook's other buffs and any names you type.", from: [153] },
      { label: "Away screen", text: "Under the away card, your faction's passage: Varian's last letter to Anduin for the Alliance, the Blood Oath of the Horde for the Horde (with the faction look on).", from: [156] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Minimap}", text: "The zone name sits on a see-through band along the top edge and the coordinates on one along the bottom, so both read over bright ground. Hover the zone name to see the zone, its subzone and whose territory it is; click it to open or close the world map.", from: [154] },
      { label: "Minimap buttons", text: "Tracking and the addon compartment are slot buttons like the menu bar's, on a taller bottom band, and the addon compartment's count is faded instead of hanging off its slot.", from: [157, 161] },
      { label: "{ui:Nameplates}", text: "A click lands on the plate as Vanguard draws it (the name and bar, plus a little around them), friendly players' plates stay clickable with the game's name-only option on, and the plate under the mouse gets a faint wash. Players' plates show their big defensives and important buffs, and the buffs you cast on friendly players, right of the bar.", from: [176] },
      { label: "Menu bar", text: "Vanguard's line icons are on by default for new profiles, and the game's own icons, when you pick them, fill their slots in dark wells. The menu slots are a little taller so each button fits whole, and a slot's accent edge shows only under the mouse.", from: [167, 171, 178] },
      { label: "Icons", text: "New icons for the options window's pages and the minimap's tracking and addon buttons, from game-icons.net.", from: [171] },
      { label: "{ui:Keybind mode}", text: "Bind the middle and side mouse buttons and the mouse wheel as well as keys. A tooltip over the button shows its keys, Backspace or Delete clears them, and chat says when a key is taken from something else.", from: [149] },
      { label: "{ui:Click casting}", text: "The spell picker stays on screen and closes with Escape or a click outside it.", from: [149] },
      { label: "{ui:Game windows}", text: "The friends list (the game's social window on WoW Forever) gets Vanguard's look, the panel reaches past the window so its contents have room, the bag window gets the same look, and the text boxes (copy, report, export, feedback) open above the options window.", from: [157, 161, 164, 182] },
      { label: "Bug reports", text: "/vg frame <name> prints what the game says about one of its frames (add deep for its parts), to paste into a bug report about something that only goes wrong in game.", from: [165] },
      { label: "Options", text: "Notes wrap inside their card, a dropdown's long choice ends in an ellipsis instead of running past its box, and the window's scroll bar can be dragged.", from: [152, 161] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Errors at login", text: "Three errors the game logged at every login are gone: one in the menu bar, one in the bags and one in the scroll bars of skinned windows.", from: [158] },
      { label: "Menu bar", text: "The bags and menu buttons no longer vanish, leaving an empty bar, after the game switches between mouse and gamepad.", from: [151] },
      { label: "{ui:Game windows}", text: "One window's skin failing no longer stops the others from being dressed, the flight map keeps its map art, and the quest log's close button shows.", from: [155, 157, 161] },
      { label: "{ui:Chat}", text: "Copy (and every copy and export box) works again.", from: [157] },
    ] },
] };

// v0.6.0: its notes are keyed by tag and show on the Changelog now that the
// release exists, written from the addon's docs/CHANGELOG.md and the merged PRs.
// Everything merged from #205 to #383 that a player can see, in the addon's own words where
// Core/WhatsNewNotes.lua has them. Not listed: changes only the addon's developers see (#185,
// #241, #242, #277, #283, #292, #293, #295, #296, #322, #345: tests, builds, CI, docs and
// tooling), and #362 (a light look that was added and removed before any release).
RELEASE_NOTES["v0.6.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Looks", text: "Seven more looks under {ui:General} → {ui:Look}: {ui:High contrast} (opaque panels, white text, a thicker accent ring), {ui:Vellum and ink} (a warm dark with cream text), {ui:Classic look} (dark leather and bronze), {ui:Midnight}, {ui:Obsidian}, {ui:Moss}, and {ui:Ash and ember}. Slate and brass stays the default. A Corners setting rounds the corners of windows, frames, tooltips and buttons on any look (square stays the default), and a {ui:Window ornaments} switch adds a thin brass rule under the options window's header and corner brackets on setup and the quest log.", from: [321, 328, 352, 325, 355, 361] },
      { label: "Role layouts", text: "Setup's Healing and Damage and tanking layouts now set the raid frame, raid aura and nameplate settings of the Healer and Damage presets, so the two look different. Vanguard's Healer, Damage and Tank presets also apply from the Profiles page (or /vg preset) after a question and a backup.", from: [348, 306] },
      { label: "{ui:Raid frames}", text: "A raid of 25 or 40 now starts at the left of your character, its groups stacked as rows, where healers keep it. A party or a raid of 10 stays over your player frame, and {ui:Stack big raids at the left} turns the change off.", from: [331, 335] },
      { label: "{ui:What's new}", text: "After an update, the first login shows what changed in this version, grouped by part. Click a line to open its setting. /vg whatsnew opens it again.", from: [274] },
      { label: "Settings guard", text: "At each logout Vanguard keeps a backup of your profile. If your saved settings come back blank at the next login, chat says so and offers to restore them.", from: [272] },
      { label: "{ui:Profiles}", text: "A profile can be exported in parts, such as layout only or one module, and a partial string merges into your profile without touching the rest. Your profile is backed up before any import, and large strings import without freezing the game. Other addons can offer presets, and open the options window on a page.", from: [278, 306] },
      { label: "Moving frames", text: "A frame can be anchored to another frame's side, and a bar can match another frame's width or height. {ui:Exit without saving} puts every frame back as it was when you unlocked.", from: [279] },
      { label: "{ui:Situations}", text: "While you record a situation, a banner says which one you are editing and what it changes, with a button to stop and save. Settings a situation can't hold are left out of it.", from: [276] },
      { label: "{ui:Game windows}", text: "The spellbook gets the flat Vanguard panel, and the calendar and more than a dozen other game windows can be dragged by their top edge.", from: [274, 313] },
      { label: "{ui:Info strip}", text: "The strip is in two columns now, with the day, date and time on one row and a calendar button that opens the game's calendar.", from: [302, 314, 374] },
      { label: "{ui:Group threat}", text: "A panel lists who in your group has the most threat on your target. It starts off, and hides itself while the game hides threat values.", from: [311] },
      { label: "Group board (experimental)", text: "Not yet seen working in the game, so it may show no posts. /vg lfg lists the looking-for-more and looking-for-group posts it reads from chat, by dungeon, role and level. A click opens a whisper that you send yourself.", from: [270, 363] },
      { label: "{ui:Quest guidance}", text: "Quest-start pins on the world map, from the game's own quest data, and a {ui:New} mark on quests the game flags as new. Shift-click a quest in the tracker to point the arrow at its next step.", from: [270] },
      { label: "{ui:Other addons}", text: "When another addon does a job a Vanguard module also does, chat says so once and the Modules page lets you pick which one does it.", from: [270] },
      { label: "{ui:Spell ranks}", text: "Chat can say when a bar button holds an older rank of a spell you know a higher rank of, and /vg ranks swap puts the newest rank there. Trainers you visit are remembered: /vg trainers next lists what comes in the next levels and where to learn it. Both start off.", from: [305] },
      { label: "{ui:Cooldowns}", text: "A row of icons for what the game's Cooldown Manager misses: on-use trinkets, items and spells you choose, your pet's abilities and totems. A Cooldown Manager buff icon can also glow when its aura is in its last part. Both start off.", from: [317, 318] },
      { label: "{ui:Vanguard meter}", text: "A damage and healing meter in the Vanguard look (/vg meter): the top lines of the game's own meter as class-colored bars, per second, in combat too. It starts off, and the game's own meter stays until you turn it off in the game's settings.", from: [329, 337, 351, 375] },
      { label: "Fight recap", text: "/vg recap shows the last fight's interrupts, dispels, damage taken and deaths from the game's damage meter, and sends them to a channel on request. A recap in your own chat after each fight starts off.", from: [315] },
      { label: "{ui:Roll tracker}", text: "A small panel lists the group's /roll results with the top roll in your accent color, and, where the game has it, the items the group rolled for and each member's choice.", from: [289] },
      { label: "{ui:Officer loot tools}", text: "A soft-reserve list (/vg loot) flags a roll on a reserved item in the roll tracker, and a roster panel lists the group by role. Nothing is synced or sent for you. Both start off.", from: [324] },
      { label: "{ui:Upgrades}", text: "A wizard sets your stat weights stat by stat, with a slider and an exact-value box for each. /vg weights wizard opens it.", from: [370, 376] },
      { label: "{ui:Instance prep}", text: "A dungeon card on the checklist shows the dungeon's level range, your own quests for it and the keys you carry. Buff checks add flask, food, weapon oil and raid buff rows to the ready-check card, and a wizard sets how many of each supply you want (/vg prep setup).", from: [304, 316, 372] },
      { label: "{ui:Craft queue}", text: "A craft queue for your professions (/vg craft): queue the recipe on display, open the next one, raise {ui:Keep stocked} to fit, see profession cooldowns across your characters and rank the recipes that pay best. Nothing is crafted or bought for you. It starts off.", from: [303] },
      { label: "{ui:Mail tools}", text: "A panel beside the mail window searches and filters your inbox, and presets fill the Send Mail tab for your alts (/vg mail). You click Take and Send yourself. It starts off.", from: [320, 381] },
      { label: "{ui:Errands}", text: "A boat and zeppelin timer learns each ride's time and counts down the next one. It starts off.", from: [307] },
      { label: "Legacy", text: "/vg legacy probe lists what the game has for the Legacy system, and a perk planner keeps a list of perks within the tree's 16 points. The planner starts off.", from: [323] },
      { label: "{ui:Levelling}", text: "Quest XP in the tracker and quest log, XP bar tooltips and a warning when a supply you keep stocked runs low.", from: [288] },
      { label: "{ui:Nameplates}", text: "/vg plates says whether the game shows enemy nameplates and turns them on, and the Nameplates page has Enemy and Friendly switches that follow the game's own settings. Enemy plates are on by default, and Vanguard dresses both alike.", from: [382, 384, 387] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Auction helper}", text: "The tabs are now called {ui:Lists} and {ui:Posting} and are sized to their names. Posting shows a step guide ({ui:Item}, {ui:Price}, {ui:Post}, {ui:Listed}) with a line saying what to do next, a price the game asks you to confirm is confirmed with a second click, and a failed post names the auction house's error. Clicking an item in your bags while Posting is open keeps you on Posting.", from: [205, 298, 312, 371] },
      { label: "{ui:Auction helper}", text: "Deals show their market value and full item names, Upgrades no longer repeats an item, and prices, sales and your character list are kept apart by realm, ruleset and faction side.", from: [275, 373] },
      { label: "Options window", text: "The options are split into one page for each part: Unit frames, Raid frames, Healing, Click casting, Talents, Action bars, Nameplates, Quests, Bars and bags, Map, Chat, Game windows, Combat tools and Town and gear. Escape closes the window, switches are larger and captions wrap.", from: [273, 326, 327, 330, 338, 340, 341] },
      { label: "{ui:Quest log}", text: "{ui:Track} and {ui:Untrack} buttons redraw at once, Shift-click tracks a quest, and a zone's header has a chevron to fold it. Hovering a reward card in the quest log shows the item's tooltip.", from: [310, 378, 379, 380] },
      { label: "{ui:Quest tracker}", text: "Click +N more to show up to 10 watched quests, and the choice is remembered. The tracker starts below the info strip so the two don't overlap.", from: [350, 353, 385] },
      { label: "Trainers", text: "{ui:Train all} sits clear of the money line and matches the Train button's height.", from: [354, 358, 360] },
      { label: "{ui:Click casting}", text: "The {ui:Add key} picker and the spell picker stay above everything else, so clicks reach them.", from: [356, 357] },
      { label: "Setup", text: "The setup wizard keeps your current layout unless you pick another. Before it changes anything it backs up your profile, Done ends with a reload, and the last step sits above the frame handles with its title and step centred.", from: [280, 205] },
      { label: "{ui:Game windows}", text: "Window controls sit on a resting tile, the map's close and maximize buttons level with its title, the calendar's filters clear the close button, guild panes' fill goes under their rows, and the spellbook's title and controls sit inside its band.", from: [308, 309, 314, 339, 342] },
      { label: "{ui:Bags}", text: "The Sort button no longer sits under the backpack icon, and items drag again.", from: [300] },
      { label: "Menu bar", text: "A menu bar button takes your click while the game's new indicator shows above it, and the line icons are drawn at the size they show at.", from: [286, 299, 332] },
      { label: "{ui:Raid frames}", text: "A raid tile width the choices don't list shows its value on the Width row.", from: [274, 205] },
      { label: "Theme", text: "Panels and edges are drawn more cleanly: striped fills are one pixel-exact tile, and switching look recolours text that is already on screen.", from: [269, 282, 297, 301, 361] },
      { label: "Brand", text: "Vanguard's crest is the addons-list icon and sits in the options window's header.", from: [343, 344] },
      { label: "Memory", text: "Auction price history keeps seven days instead of thirty, a scan keeps the cheapest link per item, and chat alerts are swept, so Vanguard holds less memory. /vg mem shows what it holds.", from: [334, 383] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Errors", text: "An error in a hook on a game function, a button click or a timer is kept in /vg errors and doesn't stop the others.", from: [277, 274] },
      { label: "{ui:Raid frames}", text: "The grid stays on its spot's side right after a reset or a drag.", from: [335] },
      { label: "Options", text: "The Unit frames icon lines up with the others in the page list.", from: [336] },
      { label: "{ui:Mail tools}", text: "Preset buttons you haven't made stay hidden, the panel says when the inbox is empty or nothing matches, and it sits on the mail window's layer.", from: [381] },
    ] },
] };

// v0.7.0: written from the addon's docs/CHANGELOG.md and the PRs merged from #388 to #537. Not
// listed: changes only the addon's developers see (#478, #486, #502, #505, #526, #536, #537:
// release tooling, tests, checks and docs). Nothing in this release was checked in the game yet.
RELEASE_NOTES["v0.7.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "{ui:Quest arrow}", text: "An on-screen arrow points to the nearest quest objective, and on to a quest on another map. A map click can turn it on, with a recent list and a Clear button.", from: [466, 467, 507, 517] },
      { label: "Questing", text: "Quest spots show on the minimap, quest mobs get a mark on their nameplate, and the quest log shows XP to your next level. Quests can be tracked automatically, and quest history is kept for your whole account. Shared quests can be accepted from your group (off by default).", from: [468, 469, 480, 485] },
      { label: "{ui:Quest log}", text: "Ctrl-click marks quests and {ui:Abandon} takes all the marked ones. Objectives show as rows with a count and progress bar.", from: [469, 504] },
      { label: "{ui:Chat history}", text: "Chat windows can keep their lines across reloads and logins, and gold selling, boosting, recruiting and repeated lines can go to a {ui:Filtered} tab instead of your chat. Both start off.", from: [475, 443, 449] },
      { label: "{ui:Chat}", text: "A Find button and {ui:Find in chat} search the open windows and saved history. The Chat page lets you pick, make, rename and close tabs, choose what each shows, and set window size, lock and floating windows.", from: [508, 516, 520, 523] },
      { label: "{ui:Bags}", text: "Make your own categories in the combined bag, search with words, deposit to the bank, and use Filter and Groups buttons on the search row.", from: [471, 501, 510] },
      { label: "Town", text: "The merchant window has a sell list, Sell all of one item, and {ui:Stack} and {ui:Max} buying. Mail has {ui:Take all} and {ui:Return all}.", from: [471, 451, 454, 456] },
      { label: "Alts", text: "/vg alts shows an overview of your characters, also on the {ui:Game windows} page.", from: [471] },
      { label: "{ui:HUD}", text: "A {ui:Versus deck} can join the player and target frames, with shield corners on unit frames and cast bars. {ui:Calm HUD} dims your frames out of combat, and a low-health screen-edge tint warns you in a fight. All three start off.", from: [420, 421, 444, 446] },
      { label: "Cast bars and frames", text: "A ring at the cursor for the global cooldown and your cast (off by default), an interrupt-ready mark on cast bars, and an eating, drinking and missing-buff chip on your frame (off until you tick it). Raid frames show three indicator icons from the game's aura filters.", from: [487] },
      { label: "Graphics", text: "/vg graphics checks your computer, screen and frame rate and suggests settings. /vg graphics apply sets them and undo puts them back.", from: [451, 458] },
      { label: "Cooldown Manager", text: "The Cooldowns page has the Cooldown Manager's settings and a setup wizard, and key text shows on its icons.", from: [481] },
      { label: "Character sheet", text: "Item level and missing-enchant marks show on the character sheet, and /vg gear lists them. /vg pets and the stable master line read the game's pet stable.", from: [507, 506] },
      { label: "Rolls and info", text: "The roll tracker reads the loot list from Forever's encounter loot history, and the info strip shows ammo when your ranged weapon needs it.", from: [482, 521, 524] },
      { label: "Forever rules", text: "The game rules show in /vg realm, with a note when a rules change moves your saved-data key. The TOC lists the 12.1.5 build, and beta data can be cleared on request.", from: [512, 521] },
      { label: "{ui:Quiet the game}", text: "A {ui:Quiet the game} module can silence invite declines, battleground release, error and zone text and camera zoom.", from: [479] },
      { label: "{ui:Vanguard meter}", text: "Each line shows its share of the total. Kinds and segments, a spell panel, a chat report, a death recap link on the Deaths view, Report and Reset buttons and a width setting.", from: [494, 529, 532, 533, 534] },
      { label: "{ui:Other addons}", text: "Chat says once when another addon does a job a Vanguard module does: unit frames, action bars, nameplates, raid frames, or auction shopping and posting.", from: [484, 492, 519] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Game windows}", text: "Many more game windows are in the Vanguard look: the spellbook, guild, social, map, group finder, Legacy, calendar, Edit Mode, keybindings and the Lua error window. The auction house tabs and panels too, and a failing part no longer stops the rest.", from: [399, 413, 415, 427, 429, 434, 436, 442] },
      { label: "Controls", text: "One selected look and one press state for rows, tabs, sliders, scroll bars and buttons across the options and game windows; buttons light only while the mouse is over them. The game's remaining arrow art is skinned, and /vg errors opens a copy window.", from: [403, 404, 405, 406, 407, 408, 409, 410, 411, 414, 416] },
      { label: "{ui:Classic look}", text: "A flat panel under each action bar and a round minimap option.", from: [500, 522] },
      { label: "Options window", text: "Reload tags, a searchable settings list, a page reset and grouped Modules. Setup has {ui:Larger text (115%)} and readability switches.", from: [509, 519] },
      { label: "{ui:Safer colours}", text: "Dispel types stay apart (on with the game's colour-blind mode), and dispel badges show a corner mark per type.", from: [495, 515] },
      { label: "{ui:Chat tabs}", text: "Chat tabs wear the theme's tab look and the alert glow takes the accent colour, with a bigger default window and a softer backdrop.", from: [535] },
      { label: "Performance", text: "/vg perf reads the game's addon profiler and /vg perf slow names Vanguard's slowest handlers. /vg mem reads memory after a garbage collection.", from: [451, 459, 460] },
      { label: "Saved data", text: "Vanguard trims the oldest price data if the game says the saved file is too large.", from: [477, 503] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Safety", text: "Chat filters skip hidden text, saved click-cast Import checks the whole string first, and values the game may hide are no longer tested in raid roles, heals, threat and health text.", from: [490, 491, 503, 513] },
      { label: "Merchants and mail", text: "The merchant sell list is safer (junk, stock), the mail Take button never takes pay-on-delivery mail, mail runs re-check the whole mail, and the auction house closes safely in combat.", from: [493, 511] },
      { label: "Windows", text: "A stuck window drag ends cleanly, and slash and auction input is parsed more strictly.", from: [530, 531] },
      { label: "{ui:Tooltips}", text: "Tooltip hooks no longer break when another addon covers the same job.", from: [489, 464, 465] },
    ] },
] };

// v0.7.1: written from the addon's docs/CHANGELOG.md and the PRs merged from #538 to #566.
// Not listed: #563 (CLAUDE.md, developers only) and #567 (the version bump).
RELEASE_NOTES["v0.7.1"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Chat}", text: "The chat window is one rounded panel with a tab bar, tabs you can always see and its side buttons stacked.", from: [543, 566] },
      { label: "{ui:Cast bar}", text: "Your cast bar moves up with the action bars instead of sitting under them.", from: [554] },
      { label: "{ui:Versus deck}", text: "The {ui:Versus deck} rounds its corners instead of cutting them.", from: [552] },
      { label: "{ui:Nameplates}", text: "A green check marks mobs you have tagged, on nameplates and unit frames.", from: [551] },
      { label: "Edit Mode", text: "In Edit Mode the window sits over the handles, bars line up with no gap and the default spots are tidier.", from: [544, 565] },
      { label: "{ui:Quest arrow}", text: "The quest arrow sits centred at the top of the screen by default.", from: [540] },
      { label: "{ui:Game windows}", text: "More of the game's art is in the Vanguard look: the world map and its quest panel, the Settings window's Graphics section and its language and microphone rows, and the arrows on dropdowns and steppers.", from: [550, 559, 562, 545] },
      { label: "Mail", text: "You can add and remove presets from the Find mail panel.", from: [560] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "{ui:Game windows}", text: "The calendar's today marker fits its cell, the guild list shows the selected guild's banner, Legacy keeps its challenge icons, and the professions skill bar stays inside its box.", from: [549, 542, 541, 539] },
      { label: "Group finder and setup", text: "The group finder's search box no longer overlaps its button, and the setup wizard's choices rest flat with the picked one on the selected rail.", from: [538, 561, 548] },
      { label: "Mail and bags", text: "The Find mail panel closes with the mailbox, and the bags' Filter and Groups buttons fit their labels.", from: [555, 547] },
      { label: "Escape", text: "Escape closes the meter's spell panel and the Instance prep card.", from: [558] },
      { label: "Safety", text: "The {ui:Cooldown Manager glow} never reads an aura the game hides, and /vg probe never makes a call the game restricts.", from: [556, 553] },
      { label: "Your name", text: "Your own name counts as you when it carries a realm other than the realm's name, in chat watch, the chat filter and the roll tracker.", from: [557] },
    ] },
] };

// v0.7.2: written from the addon's docs/CHANGELOG.md and the PRs merged from #568 to #589.
// Not listed: #582 and #583 (the docs split, developers only) and #591 (the version bump).
RELEASE_NOTES["v0.7.2"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Window buttons", text: "Window buttons (close, minimize, maximize, back) show only their mark at rest; under the mouse a grey rounded tile appears and the close cross turns vermilion.", from: [587] },
      { label: "{ui:Game windows}", text: "The world map's breadcrumbs and their arrows are one control, the inbox Prev and Next captions sit clear of their arrows, and the Spellbook's category icons fill their tiles.", from: [570, 571, 574] },
      { label: "Character and settings", text: "The character pane's tabs, fold chevrons and rows take the theme, and the Settings window's Graphics box sits under its tabs with centred tab labels.", from: [572, 573] },
      { label: "Social", text: "The social window shows status in words with the presence dot centred on the name.", from: [579] },
      { label: "{ui:Chat}", text: "Chat tabs sit over the panel in the tab bar, and the frame, tabs, edit box, text fade, find box and bubbles are polished; the edit box sits under the panel with a rail in the channel's colour.", from: [575, 577] },
      { label: "{ui:Nameplates}", text: "A grey X and a grey nameplate bar mark mobs another player has tagged; mobs you tagged keep the green check.", from: [576] },
      { label: "Action bars and Edit Mode", text: "Scaled action bars touch in the bottom stack, and in Edit Mode the handles keep a dialog's layer and bars stack on whole pixels.", from: [568, 569] },
      { label: "{ui:Minimap}", text: "On a round minimap, quest marks, the zone name and the rim buttons stay on the map.", from: [580] },
      { label: "OpenMap", text: "With OpenMap loaded, Vanguard's map extras step aside: no cursor spot on the coordinates line and no quest-start pins. The Map page says so.", from: [584] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "{ui:Chat}", text: "The Combat Log's filter strip sits in a band under the bar, and the copy box and the find box never stack.", from: [581, 588] },
      { label: "{ui:Game windows}", text: "Reputation rows read their state once the game has filled them. A window drag held as a fight starts ends before the lockdown, popups keep their own layout, Forever's addon list is dressed, and the social side windows are fixed.", from: [578, 585] },
      { label: "{ui:Profiles}", text: "A backup never overwrites another character's profile, swapping back to a spec with no profile undoes the staged switch, and a settings restore reads its backup the way an import does.", from: [589] },
      { label: "Options and {ui:Quiet the game}", text: "Hiding the red error line keeps the yellow info lines, and an options search hit marks its row when the window opens again.", from: [589] },
    ] },
] };

RELEASE_NOTES["v0.7.3"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Options window", text: "The Options window is taller, its changed dot names the default, the Modules page explains modules with their own switch, search finds more, and the addons button explains itself. Buff settings live on the {ui:Unit frames} page.", from: [632, 641] },
      { label: "{ui:Other addons}", text: "The Other addons card lists Forever add-ons and keeps answers you can change later.", from: [608] },
      { label: "Moving frames", text: "The unlock bar explains itself and leads back to the options, Reset puts moved windows back, and five more game windows can be dragged. Situations gets a Your situations card.", from: [627, 611] },
      { label: "Errors and prompts", text: "The errors window has {ui:Report a bug} and Clear buttons, the AFK screen steps aside when something needs you, and a destroy popup shows its confirm button in the danger colour.", from: [631, 620] },
      { label: "Unit frames and plates", text: "Unit frames show tooltips on hover, grey for tapped mobs, a Ghost label, raid marks and quieter threat. The pet has a cast bar, and nameplates can show health numbers.", from: [612, 628] },
      { label: "{ui:Swing timer}", text: "The swing timer dims when you are out of reach and turns on by itself for every class that swings.", from: [622] },
      { label: "Group and raid", text: "Raid tiles in a fight show missing health, summons, tooltips and indicator names. Your role is guarded in a group, with an Automatic whisper role and a {ui:Needs my role} line.", from: [630, 605] },
      { label: "{ui:Damage meter}", text: "The game's damage meter gets the Vanguard look for its header controls and breakdown, and its lines stay flat when the game reuses them.", from: [636, 615] },
      { label: "{ui:Quest tracker}", text: "Tracker objectives are rows, muted when done, with an accent line on the followed quest; the tracker tooltip shows a Failed line, and the arrow says Here and Turn in and has a Pin button.", from: [614, 606] },
      { label: "{ui:Quest windows}", text: "Quest windows show reward captions and the best-reward crown, a needs line, an empty-log message and an honest Accepted. Quest-start pins and /way titles read better, and history follows the game's own flag.", from: [629, 616] },
      { label: "{ui:Minimap}", text: "Minimap objectives are an accent dot under the quest mark, and the followed quest's mark is larger. The drawer takes late buttons, sorts them, closes on Escape and opens on the side with room.", from: [638, 618] },
      { label: "Info strips and bars", text: "Info strips fit their text, follow {ui:Text size}, explain their numbers on hover, open their window on click and keep rates through a reload. The clock follows the game's clock, and the reputation bar names its standing and takes the XP bar's spot at the cap.", from: [619, 624, 609, 626] },
      { label: "{ui:Chat}", text: "Channel tags are numbered, Copy works on the shown tab, and bare and guild links are clickable. The chat filter card says what it caught, and watch words match in any order and are marked.", from: [613, 625, 635] },
      { label: "Invites and errors", text: "A summon that comes in a fight is taken when it ends, declines give one line per sender, and hiding the red error line keeps the four errors you must act on.", from: [633, 640, 637] },
      { label: "Bags and town", text: "Bank search finds more words, bags show the Junk value, and an item can leave its group. Mail scrolls with days left on every letter, the auction scan counts down, and deals survive a trip to the mailbox. The {ui:Keep stocked} window, the {ui:Train all} count and the travel bar spot are clearer.", from: [617, 621, 623, 634] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Bug sweeps", text: "About 170 fixes across combat, group, quests, map, chat, bags, merchant, mail, auction and setup.", from: [592, 593, 594, 595, 596, 597, 598, 599, 600, 601, 602, 603, 604, 607] },
    ] },
] };

RELEASE_NOTES["v0.7.4"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Credits", text: "The Map page's OpenMap card credits OpenMap's author, jiforever (jigrobbulus on CurseForge), and the Credits list names OpenMap.", from: [644] },
      { label: "Action buttons", text: "Long key names are short on the buttons (Caps Lock Cap, Page Up PU, Insert Ins, Delete Del) and stay on one line. A button holding an item you wear gets a thin green ring, and the keybind banner repeats your last bind and has a Done button.", from: [643] },
    ] },
] };

RELEASE_NOTES["v0.7.5"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Language", text: "Vanguard's own text shows in your client's language: German, French, Spanish, Italian, Brazilian Portuguese, Russian, Korean and Chinese. The translations are machine-drafted, so report a wrong line with /vg feedback or on the Feedback page. Commands and the What's new notes stay English.", from: [655, 656, 657, 658, 659, 660, 661, 663, 664, 667, 669, 670] },
      { label: "{ui:Panel texture}", text: "A {ui:Panel texture} choice (General, Look) draws a texture over every floating window; {ui:Flat} is the default.", from: [648] },
      { label: "{ui:Community}", text: "The Feedback page in the options has a Community card with Vanguard's Discord and X links to copy.", from: [677] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Options window", text: "Options pages show their cards as tabs, so the long pages fit one screen, and {ui:Reset this page} sits beside the page title. Every module switch says {ui:Reload to apply}, and searching for reload finds them.", from: [690, 691, 653] },
      { label: "Fit and layout", text: "Text fits its buttons, menus and windows at any text size and in longer translations. On narrow or short screens, default frame spots move just enough to stay on screen and clear of each other; wider screens are unchanged.", from: [662, 665, 666, 668, 671, 672, 673, 674, 675, 676, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689] },
      { label: "Clear buttons", text: "Clearing loot reserves, a talent plan or saved chat asks first.", from: [652] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Bug and stability hunts", text: "Fixes from two bug hunts, a clean-code review and twelve stability hunts across combat, frames, chat, quests, bags, the auction house, mail, profiles and options.", from: [645, 649, 650, 651, 692, 693, 694, 695, 696, 697, 698, 700, 701, 702, 703, 704, 705] },
    ] },
] };

RELEASE_NOTES["v0.8.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "{ui:Your keys}", text: "A {ui:Your keys} tab on the {ui:Action bars} page draws your keyboard and mouse and shows what every key does, with the Shift, Ctrl and Alt keys on their own tabs.", from: [712] },
      { label: "{ui:Key setup}", text: "On WoW Forever, {ui:Set up keys} (on the {ui:Your keys} tab) suggests keys for your class and role, shows every change on the keyboard and lists it with a tick box before anything moves, and can put your old keys back. {ui:Place new spells as I learn them} puts each spell you learn on its key for you.", from: [711, 713, 715, 717, 719] },
      { label: "Click-casting starter layouts", text: "On WoW Forever, the Click casting page has starter layouts for every class, with two healer layouts for priests, druids, paladins and shamans, and an Undo.", from: [718] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Calm HUD}", text: "{ui:Calm HUD} quiets the whole HUD out of combat, not only the unit frames: on the General page's {ui:Calm HUD} card each part dims, hides until the mouse is over it, or is left as it is.", from: [714, 719] },
      { label: "{ui:Click casting}", text: "Click casting keeps a list for each talent group on WoW Forever. A binding the game's own click settings won't run is marked on the grid, and an older list with the unit menu on {ui:Middle click} gets a notice with {ui:Swap them}.", from: [716] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Game windows and HUD", text: "Fixes from two hunts on the game's own windows and HUD pieces: text left in the game's parchment colours, art the game shows again on hover, raw bar colours, and the spellbook and achievements windows.", from: [707, 708, 709, 710] },
    ] },
] };

RELEASE_NOTES["v0.9.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Retail", text: "Vanguard now supports Retail 12.1.5 as well as WoW Forever, from the same download. The parts made for WoW Forever's own rules (key setup, the talent planner, spell ranks, the swing timer and a few more) stay off on Retail, with their pages and commands.", from: [744, 745, 746, 747, 756] },
      { label: "Retail class bars", text: "On Retail, class bars show holy power, soul shards, chi, Arcane charges, essence, runes, a Brewmaster's stagger, a Devourer's soul fragments and Ebon Might. Combo points light a charged point, and the cast bar marks each stage of an empowered cast.", from: [752] },
      { label: "Retail quest tracker", text: "On Retail, the quest tracker groups campaign quests and adds scenarios, delves with their tier, world quests, bonus objectives, the Traveler's Log, Endeavors, collections and achievements.", from: [751, 753] },
      { label: "{ui:Mythic+}", text: "A Mythic+ block in the tracker shows the key's timer, deaths, affixes, bosses and enemy forces. The dungeon card shows your keystone, and Situations gains Mythic+ and Delve.", from: [755] },
      { label: "Retail windows", text: "Retail's group finder, Adventure Guide, Mythic+ tab, character pane, warband bank, Great Vault, expansion page, transmog, Trading Post, housing, delve and profession windows wear the Vanguard look. An optional info strip line shows your Great Vault progress.", from: [749, 750, 753, 754] },
      { label: "{ui:In-combat mark}", text: "Crossed swords and a red edge on your frame, and a red edge on your target's while it fights. It is on at first; the switch is on the {ui:Unit frames} page.", from: [757] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Painted art", text: "The painted shield is Vanguard's icon, setup and What's new open under a painted welcome banner, two painted panel textures ({ui:Bedded slate} and {ui:Vellum}) join the {ui:Panel texture} choice, and the AFK screen shows a painted scene for your faction.", from: [722, 723, 730, 731, 732, 736, 737, 739] },
      { label: "{ui:Window ornaments}", text: "{ui:Window ornaments} are larger and show in full on every Vanguard window and every game window it skins, with an ornate ring on the round minimap. Muted text is a little brighter.", from: [738, 743] },
      { label: "{ui:Layout}", text: "On tall screens the bars and HUD rise as one block to sit under your character. A Cooldown Manager row wider than its spot shrinks to fit, and a Loot / Trade chat tab shows its whole name.", from: [733, 734, 735] },
      { label: "Options window", text: "The Raid frames page's cards open on their main settings, with a {ui:More settings} line that shows the rest.", from: [759] },
      { label: "Language", text: "The new text is translated in all ten languages. The translations are machine-drafted, so report a wrong line with /vg feedback.", from: [756, 757, 760] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Keys, frames and quests", text: "Key setup places a ranked spell's top rank, a flyout such as a mage's portals opens Vanguard's own list, frames Vanguard hides stay hidden, and finished auto-complete quests complete from the tracker.", from: [757, 760] },
      { label: "Safety", text: "The merchant's {ui:Stack} button and Cancel on {ui:Your auctions} now ask first when they cost gold.", from: [757, 760] },
    ] },
] };

RELEASE_NOTES["v0.9.1"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Gear upgrades}", text: "Gear upgrades weigh stats per class. On WoW Forever a druid picks Feral or Balance and a shaman Elemental or Enhancement under Damage style, and changed weights stay with their class. Caps on hit, expertise and defense mean a stat past its cap counts for nothing, and Import stat weights takes a guide site's weights string.", from: [767] },
      { label: "Stance and pet buttons", text: "Stance and pet buttons stay on their spots in a fight, and keybind mode binds them too.", from: [766] },
      { label: "{ui:Click casting}", text: "Click casting works on the main tank and party pet tiles, and Import asks before it replaces the bindings you have.", from: [766] },
      { label: "Raid frames and nameplates", text: "A thin bright line marks a shield that runs past a full health bar, and your focus's nameplate gets a quieter border and diamond.", from: [766] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Colours and theme", text: "Colours and the theme agree across every module, from cast bar times and combo point pips to the Dead and Offline words and {ui:Safer colours}.", from: [765] },
      { label: "Raid tiles, nameplates and menus", text: "Raid tiles read Offline, ready checks and missing buffs right, nameplates show every aura the game flags for them without dark squares round the icons, Retail's right-click menus wear the theme, and {ui:Quiet the game} gives back red errors and zone names once it is off.", from: [763, 764, 766] },
    ] },
] };

RELEASE_NOTES["v0.9.2"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "{ui:Nameplates}", text: "Nameplates no longer fill the error list with an “aura icon pixels” error in a dungeon or anywhere the game keeps some plates for itself: Vanguard leaves the aura icons on those plates alone.", from: [769] },
    ] },
] };

RELEASE_NOTES["v0.9.3"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "Bars and keys", text: "A flyout dragged onto a bar in a fight no longer raises an error, a WoW Forever flyout shows each spell once, and a character with no forms gets no empty stance boxes.", from: [773, 779] },
      { label: "Profiles and layout", text: "Pixel-perfect follows the screen, unlock and Edit Mode keep each other's moves, and a profile another character already restored from a newer backup is offered instead of being overwritten.", from: [773, 774, 775, 777, 778] },
      { label: "Bags and town", text: "The sell list and the craft queue are each character's own, auction posts, prices and bid wins count right, and bag search and quality borders behave.", from: [773, 775, 778, 779, 781] },
      { label: "Quests and chat", text: "Quest item buttons work in a fight, {ui:Close this tab} gives its chat back to the main window, and on Retail the quest tracker handles recipes, recrafts and scenario spells.", from: [774, 776, 777, 781] },
    ] },
] };

RELEASE_NOTES["v0.9.4"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Guided setup", text: "Setup now walks you through Vanguard's recommended settings in four more steps, {ui:Comfort}, {ui:Game settings}, {ui:Helpers} and {ui:Combat}, with the rows recommended for your role marked. {ui:Move things} and {ui:All set} follow, listing what the run changed and offering {ui:Undo setup} to put your settings and the game's back. Running setup again starts every row on what you have now.", from: [794] },
      { label: "Setup paintings", text: "Every setup step sits under a painting: the dusk banner, then your faction's scene, then the camp at night.", from: [794] },
      { label: "{ui:Quiet the game}", text: "One place under {ui:Game windows} for declining duels, guild invites, group invites from strangers and friend requests, releasing at once in battlegrounds, and hiding the errors the action bar already shows. Auto-accept now only accepts, and the choices you had carry over.", from: [792] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Options", text: "Long setting names are short, with the old sentence as the row's tip, and a card you fold open or closed stays that way for that character. Features that used to be typed get buttons, such as listing your fights, your sell list and your craft queue, and a setting that is the game's own says so in its name.", from: [790] },
      { label: "Speed", text: "Logging in is quicker, because raid tile aura icons and nameplate frames are made when first needed. Raid frames, nameplates and the meter do less work in a fight, saved auction prices stop growing past a set size, and /vg perf shows more about boss fights.", from: [791] },
      { label: "Quests and mail", text: "A quest held on the arrow stays held through a reload, and {ui:Take all} stops at the first item with no free bag slot.", from: [793] },
      { label: "Merchants and the auction house", text: "Clicking a price alert shows the Buy page from any tab, and the merchant's {ui:Stack} and {ui:Max} line names what stops a buy: gold, stock or bag room.", from: [787] },
      { label: "{ui:Gear upgrades}", text: "A one-hand weapon is compared with the weaker hand while you wear a weapon in each, a WoW Forever shaman in the tank role weighs tank stats, and trainer memory is kept per faction.", from: [787, 793] },
      { label: "Frames and the meter", text: "The interrupt mark follows the interrupt you can use in your stance, click casting's {ui:Also on player, target and focus (reload)} leaves the boss frames out, a WoW Forever paladin's buff watch counts Blessing of Sanctuary, and the meter's Deaths report says when each death happened.", from: [793] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Saved settings", text: "The notice that your saved settings didn't load no longer comes back at every login when nothing was lost, and {ui:Keep these settings} answers it when it does show.", from: [785] },
      { label: "Errors", text: "A part of Vanguard that fails ten times in a session is paused instead of repeating the error, /vg errors lists paused parts and the actions the game blocked, and the {ui:Feedback} page has a button to resume them. On WoW Forever, nameplates no longer raise an “aura icon pixels” error out in the world.", from: [788, 784] },
      { label: "{ui:Game windows}", text: "Any game window a patch has reshaped keeps the game's own look instead of raising errors, and every other window is still skinned.", from: [792] },
      { label: "In a fight", text: "Dragging an action off a bar button, dropping one onto it and placing a newly learned spell do nothing in a fight, and work again when it ends.", from: [788] },
      { label: "{ui:Profiles}", text: "A profile brought over from Retail no longer makes WoW Forever's gear upgrades weigh item level, and restoring lost settings keeps the right backup.", from: [787] },
      { label: "{ui:Chat}", text: "{ui:Close this tab} on a tab that shows a channel points you to the tab's own menu, which gives the channel back to the main window.", from: [793] },
    ] },
] };

RELEASE_NOTES["v0.9.5"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "HUD looks", text: "Your frames now point away from you as shields, with their bars filling toward you, and a crest on a rail between your frame and your target's (swords while you fight). Three more looks, {ui:Hairline}, {ui:Rimmed} and {ui:Tabs}, sit beside {ui:Plain} under General, {ui:HUD look}, and setup offers the {ui:Shield} look as a recommended choice.", from: [796, 809] },
      { label: "HUD layouts", text: "Two layouts under General, {ui:Where the frames stand}: {ui:The keep}, a wall of frames at the foot of a wide screen, and {ui:Standards}, tall banners either side of your character. Setup's layout step offers both.", from: [830] },
      { label: "{ui:Unit frames}", text: "Width and height sliders for each frame, more ways to show health, incoming heal and shield bars, a row of status marks (leader, tank or healer, resting, PvP), portraits under the {ui:Hairline}, {ui:Rimmed} and {ui:Tabs} looks, and a frame for your focus's target.", from: [823, 833] },
      { label: "Nameplates and auras", text: "Plate size, aura counts, icon size and text sizes are sliders that apply at once, your target's plate can be drawn larger, and a switch (off until you turn it on) shows only the name on units you can't attack. Target and focus auras get sliders too, and Target's buffs shows All, Important or Yours.", from: [801, 804] },
      { label: "{ui:Tooltips}", text: "A player's tooltip adds their guild, rank, realm and role, yours shows your equipped item level, one switch adds Item ID and Spell ID, and each kind of tooltip gets its own position.", from: [799, 807] },
      { label: "{ui:Action bars}", text: "{ui:Macro names}, {ui:Key text} and {ui:Button spacing} apply without a reload, Auto-attack and Auto Shot buttons flash while the attack runs, and {ui:Your keys} shows the function row, a number pad and a layout choice (Automatic, QWERTZ or AZERTY).", from: [818, 828] },
      { label: "{ui:State cues}", text: "One switch under General, {ui:Motion and sound} adds a pulse round your frame at the pull, a breathing ring on a proc button, a flash when a cooldown ends and a ring at low health. The cues follow {ui:Reduce motion}.", from: [824] },
      { label: "Town and talents", text: "A craft queue panel beside the profession window, a group board that scrolls, and an order for your talent plan ({ui:Order...} on the planner's bar) that {ui:Spend planned} follows.", from: [828] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Look}", text: "Window and page titles are a size larger, the options header shows the painted crest and the Vanguard wordmark, a swatch beside the accent presets sets the accent to your class colour, and the game's own text in windows Vanguard does not skin takes the theme font.", from: [805] },
      { label: "Options", text: "The Modules page says so when its Show choice leaves nothing to list, and a page's card fades in when you change pages.", from: [805] },
      { label: "Language", text: "Most texts that were still English now have translations in the ten other languages, as machine drafts. The chat filter's word lists and the group board's phrases come per language, and a language with none shows no {ui:Gold selling}, {ui:Boosting} or {ui:Recruiting} switch, with a note.", from: [829, 819] },
      { label: "{ui:Quests}", text: "{ui:Use the game's quest windows for now} hands the quest and gossip windows back to the game at once, and holding a key hands back one talk. Zones you folded in the game's quest log stay folded, and {ui:Pick the reward that sells for most} leaves the choice to you when a reward is a gear upgrade.", from: [815, 806] },
      { label: "Applied at once", text: "Raid tile width and height are sliders that resize the tiles without a reload, and the minimap's coordinates switch applies at once.", from: [815] },
      { label: "Retired", text: "Pet stable and the Legacy helper are gone, the two boss timer spots are movers under /vg unlock (and /vg dock is gone), and the officer tools' roster is on the {ui:Raid frames} page.", from: [820] },
      { label: "Group play", text: "A stranger you whispered in the last ten minutes may invite you, and gear upgrades give no verdict to an off-hand item while you wear a two-hander alone.", from: [806, 797] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Nameplate auras", text: "Aura icons on nameplates no longer show dark blocks or an “aura icon pixels” error where the game has closed a plate to addons.", from: [808, 821] },
      { label: "Profiles and setup", text: "/vg profile matches a name in any case and asks before making a new profile, /vg profile copy and delete ask first, and {ui:Undo setup} restores the profile it backed up without overwriting one it did not make.", from: [860] },
      { label: "{ui:Chat}", text: "An empty saved keyword no longer makes the chat filter catch every line, a damaged entry in a saved list no longer stops {ui:Chat watch}, and a chat report under the game's chat restriction says why it could not be sent.", from: [860] },
      { label: "{ui:Quests}", text: "Abandon acts on the quest its row shows, and the game's quest tracker text stays hidden when the game brings its tracker back in a fight.", from: [860] },
      { label: "Town and auction house", text: "{ui:Return all} never tries a mail the game deletes, {ui:Keep stocked} never asks for more than one purchase allows, {ui:Train all} does nothing at a pet trainer, selling junk skips locked items and items in an equipment set, and a remembered bank is no longer replaced by an empty answer. At the auction house, Confirm posts only the item the sale was set up for, and a second click on Cancel doesn't repeat it.", from: [860] },
      { label: "In a fight", text: "The game menu's Vanguard button and the quest log button leave the game's window to close after the fight, your buff row stays put when a weapon enchant comes or goes, and a dropdown opened in a fight puts no click catcher over the screen.", from: [797, 810, 860] },
      { label: "Windows and bars", text: "Game windows, the fight recap, the damage meter and the minimap cope with values the game hides from addons, and one frame, nameplate or options row that fails no longer leaves the rest unpainted. The character pane's item levels read the item's detailed level.", from: [860, 810] },
    ] },
] };

RELEASE_NOTES["v0.9.6"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Modules", text: "Many modules switch off and on at once under Modules, with no reload: the chat modules, the data bars, the broker strip and HUD text, Situations and the cooldown tools among them. A switch made in a fight applies when it ends.", from: [837, 865, 876] },
      { label: "Options and setup", text: "Options search finds the pages you changed and {ui:Safer colours} by its translated words, settings that need a reload carry the reload tag, and {ui:Undo setup} puts your UI scale back and says what it undid.", from: [879] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Bags and town", text: "A profession bag's empty slots get their own section (“Empty: herb bag”), so the combined bag no longer counts them as room for anything. {ui:Train all} runs once and its summary matches what you learned, and Mail's {ui:Take all} leaves game master mail.", from: [870, 880] },
      { label: "Auctions", text: "The Cancel question names the item, Post waits for the sell card's price check, and a per-stack price is for the stack that goes up next.", from: [870, 880] },
      { label: "Frames and auras", text: "Level colours repaint at a level-up, a new {ui:HUD layout} choice keeps each frame's scale and opacity, aura icons follow a new size or scale, and an aura row the game holds back in a fight no longer raises an error on nameplates.", from: [873, 875, 878] },
      { label: "Keys, quests and chat", text: "Auto Shot shows its ammo on WoW Forever, key setup gives way to a spell's top rank, a chat window dragged back into the dock stays docked, a Shift-click waypoint keeps its quest, and declining strangers' group invites works again.", from: [870, 878, 879] },
    ] },
] };

RELEASE_NOTES["v0.9.7"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "HUD and frames", text: "Under {ui:The keep} the frames stand inside the wall, move out for bigger buttons and give way to the bars beside them; {ui:Standards} needs a screen about 1180 wide; under {ui:Tabs} the party pets and the focus cast bar keep clear of the party column; and a layout picked in a fight shows at once.", from: [884, 887, 890, 891] },
      { label: "Auras, plates and raid frames", text: "Enchant cells and long buff lists draw right, plate debuffs follow a target change in a fight, a friend's cast gets no interrupt mark, and raid tiles redraw after a change of direction, with a mark for each missing buff you ticked.", from: [887, 891] },
      { label: "Keys and click casting", text: "Key setup leaves a rank you placed by hand, Apply stops when the key set or the gamepad changed under it, and click casting knows your ranks at login and after a talent switch.", from: [884, 887, 890, 891] },
      { label: "Options and profiles", text: "Escape closes the options window, and on an open dropdown only the menu; a hand-picked profile survives a spec swap and back, an imported UI scale is kept, and a profile switch taken back closes its reload offer.", from: [884, 886, 888, 889, 890] },
      { label: "Windows, auctions and town", text: "Popups keep their panel where the game hides the UI, the sell card shows a cheapest price several sellers share, banked reagents are not bought again, and junk sells after a visit to Buyback.", from: [884, 885, 886, 888, 889, 890] },
      { label: "Quests, map and chat", text: "The hand-in page hides the rewards the game hides, the minimap drawer closes with its last button, floating chat windows keep their spot, and the main chat window keeps its size.", from: [884, 886, 889, 890] },
    ] },
] };

RELEASE_NOTES["v0.9.8"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Dungeon plates", text: "A switch under Nameplates, {ui:Friendly players as names only (the game's setting)}, keeps your group's plates to their names in dungeons and raids, where the game keeps friendly players' plates; enemy plates keep Vanguard's look.", from: [893] },
      { label: "Your HoTs on group frames", text: "On WoW Forever your HoTs show at the bottom right of each party and raid tile, with a sweep, the one ending soonest rightmost; a long buff you cast shows only in a slot they leave free.", from: [894] },
      { label: "Graphics, shields and healing", text: "{ui:Check graphics}, {ui:Apply graphics} and {ui:Undo graphics} sit on General under the Layout tab and do what /vg graphics does; the player, target and party frames mark an overshield; and raid healing's typed buffs get their own {ui:Buffs to watch} tab.", from: [896] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Unit frames and cast bars", text: "Names stop short of the power text, a frame too narrow for its level hides it, the status marks start past the raid target icon, and a cast bar's spell name ends where its seconds begin.", from: [896, 897] },
      { label: "Auras, plates and raid frames", text: "The target's buff row stops short of the threat percent, the smallest aura icons draw a smaller stack count, a name-only plate's raid icon stands over the name, and raid tile names keep room for seven letters.", from: [896] },
      { label: "Options and setup", text: "The settings search closes on Escape or a page change, {ui:Reset profile} clears the changed dots, {ui:Exit without saving} puts back the layout chosen before unlock, and the setup window can be dragged by its title on every step.", from: [896] },
      { label: "Popups and game windows", text: "Stacked popups share one joined panel, skinned game windows paint opaque, the quest reward page has {ui:Goodbye}, and a second Accept while its question is open declines nothing.", from: [895, 897] },
      { label: "Auctions, bags and town", text: "{ui:Relist} and Cancel widen to their labels, the bag search boxes keep their magnifier, the combined bag falls back to the game's grid when it won't fit the screen, and the craft queue's {ui:Clear} asks first.", from: [895, 896] },
      { label: "Bars and click casting", text: "Flyouts open away from their bar and show their spells' cooldowns, keybind mode shows hidden bars while it is on, and click casting's names and buttons fit their room.", from: [895, 896, 897] },
      { label: "Map, quests and chat", text: "A waypoint's edge arrow is tinted in the accent, the expanded quest tracker keeps clear of the target of target frame, the AFK screen's clock follows the game clock, and /vg history says 1 day.", from: [895, 896] },
    ] },
] };

RELEASE_NOTES["v0.9.9"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Questions first", text: "{ui:Reset all positions}, {ui:Reset theme}, and {ui:Delete} and {ui:Copy here} on the Profiles page ask a danger question first, so a double click does nothing; {ui:Import stat weights} asks before it replaces weights you set by hand.", from: [899] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Unit frames and bars", text: "Under the {ui:Calm HUD}, right-click anywhere on your frame or your target's opens its menu again; icon insets, combo points and your buffs' rows are placed again after a UI scale change; and bar 1 shows in a vehicle, a possess or an override bar.", from: [900, 902, 903] },
      { label: "Raid frames and nameplates", text: "Raid tiles settle once as members join, your heals stay on your own tile after the roster shifts, a names-only plate has no click area, as the game's own, and Enter in the {ui:Buffs to watch} box saves the list.", from: [899, 901, 903, 905] },
      { label: "Bank and auctions", text: "The bank you leave in a hurry is still remembered, a big auction scan ends smoothly and survives a reload, the auction Filters dialog closes with the house, and an item typed by its ID takes its name when the game loads it.", from: [899, 900] },
      { label: "Other languages", text: "Profile names keep the letters of every language, a typed decimal comma counts on a comma client, large numbers use the client's thousands mark, and the group board reads Chinese posts written without spaces.", from: [905] },
      { label: "Quests, chat and tools", text: "Quest reward cards link on Shift-click and try on with Ctrl-click, Shift-click on a quest links it while a chat box is open, a module switched off in a fight does nothing it had queued, and a fade that turns back starts from where it is.", from: [899, 905] },
    ] },
] };

RELEASE_NOTES["v0.9.10"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Heraldic banners", text: "Under the {ui:Standards} layout the big banners get a heraldic dress, with a brass crossbar, tassels and a shaded header band, the level and name sit centred on a name plate over the banner, and the in-combat mark is a badge in every layout.", from: [914] },
      { label: "Bug log", text: "The Feedback page's {ui:Bug log} card keeps the errors Vanguard catches after you log out, each with where you were and how the UI stood; {ui:Note a bug} adds your own words and a screenshot, and {ui:Open the bug log} lists the newest entries.", from: [907] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Bars and bags", text: "A mouse click on a Vanguard bar acts when you let go, so dragging a button to another slot never uses it, and the bag keeps its sections in a fight instead of falling back to one grid.", from: [904, 913] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Fights and raids", text: "A moved window, the talking head and the Cooldown Manager rows keep Vanguard's spots in a fight, and raid tiles keep their icons and layout when the raid grows past 10 or 25.", from: [908, 909] },
      { label: "Keys, setup and profiles", text: "Key setup's {ui:Apply} shows a spell learned while it was open, setup keeps its backups until it ends, so {ui:Undo setup} puts back the profile from before setup, and reset questions act on the profile they asked about.", from: [909, 913] },
      { label: "Town, quests and chat", text: "{ui:Max} at a merchant buys what its line says, an auction list keeps its search running while an opened item is on the game's Buy tab, a quest talk in a fight shows in one window, and chat tab {ui:Rename} acts only on its own tab.", from: [909, 912] },
      { label: "Frames, plates and tools", text: "Hidden power shows the percent or missing amount you picked, a names-only plate takes a class colour that arrives late, and on Retail {ui:Decline group invites from strangers} declines them again.", from: [913] },
    ] },
] };

RELEASE_NOTES["v0.9.11"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Heraldic frames", text: "Under {ui:Centered} and {ui:The keep}, your frame and your target's wear a heraldic dress, with the level and name on one centred plate and a brass crossbar along the top, and the keep's wall gets merlons, a tower at each end and brass studs.", from: [916] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Chat beside the wall", text: "Under {ui:The keep} the chat stays in its bottom-left corner when it clears the wall, and moves up over the wall's left end only when it would reach it.", from: [916] },
    ] },
] };

RELEASE_NOTES["v0.9.12"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Smoother windows", text: "Game windows and Vanguard's own read as one window each: one edge per window, wells that meet on a single line, and money and cost lines on the window's panel instead of in boxes of their own.", from: [919, 921] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Selling at auction", text: "Posting the last stack of an item no longer raises an icon error, and the card keeps the item's icon.", from: [920] },
      { label: "HUD", text: "The {ui:Calm HUD} raises no error over a mouse value the game holds secret, and the keep's gatehouse follows your cast bar's spell icon.", from: [918, 921] },
    ] },
] };

RELEASE_NOTES["v0.9.13"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "A softer, rounder look", text: "Corners are rounded by default, more on windows than on cards and controls, and {ui:Square} is still under Look; edges inside windows are soft, progress bars in windows are slim meters, and buttons and dropdowns stand a step above their card. The HUD keeps its own square shapes.", from: [925, 926, 927, 928] },
      { label: "Options tabs", text: "Options pages keep their tabs on one row, the rest under {ui:More}, Look is in groups, and a setting's hint shows when you point at its ?.", from: [926, 927, 928] },
      { label: "Windows", text: "The bank is in one piece, the HUD's bottom row reads as one surface with the chat panel, and on Retail the dungeon finder's ready popup and the talent loadout dialogs take the Vanguard look. In a vehicle, bar 1 holds the vehicle's abilities and the game's vehicle bar stays hidden.", from: [924, 925] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Profiles", text: "A reload in a fight keeps the profile's Edit Mode layout, a layout brought by a Layout string or {ui:Copy here} is used at the next reload, and your own profile string from before 0.9.13 still matches the profile it came from.", from: [923, 928] },
      { label: "Keys and the keep", text: "Key setup gives a button past the bar's button count its own reason, and the keep measures the bag and menu bar where they stand after a drag.", from: [923] },
    ] },
] };

RELEASE_NOTES["v0.9.14"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "One-click setup", text: "Setup's Layout step has {ui:Use recommended for my role}: after backing up your profile it applies the layout marked for your role, your screen's preset and every step's recommended switches, then shows what changed with {ui:Undo setup}.", from: [932] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Options as cards", text: "Options pages are cards in one scrolling column, the page list is in two groups (combat, then the world), and {ui:Reset this page} is in the footer. A setting that needs a switch above it sits one step in and is greyed while that switch is off, a greyed button says why, and a slider's value can be typed.", from: [931] },
      { label: "Inputs and buttons", text: "Edit boxes, check boxes and radios show their edge at rest, {ui:High contrast} gets stronger edges and states, buttons the game set flush against each other keep a small gap, and raised tiles you click lose their bevel.", from: [930] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "World map waypoints", text: "A waypoint another map addon sets with a Ctrl-click on the world map no longer raises a Lua error.", from: [935] },
      { label: "Unlock popover", text: "The unlock popover's lists open over the popover, so their choices show and can be picked at any text size.", from: [934] },
    ] },
] };

RELEASE_NOTES["v0.9.15"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Raid tiles", text: "Raid tiles take the {ui:HUD look}: {ui:Shield} cuts their two left corners, {ui:Rimmed} rounds them, and a class-coloured strip runs down each health bar. Missing health has room for four digits, {ui:Dead} and {ui:Offline} show as a whole word, and your target wears an accent ring outside its tile.", from: [938, 943] },
      { label: "Bag cards", text: "The combined bag is a set of cards you fold by their title. New loot waits on the {ui:Fresh loot} card until you put it away, a meter shows the free slots, and {ui:Gained ribbon beside the bag} lists a burst of new loot.", from: [937] },
      { label: "Spellbook tabs", text: "The spellbook's school tabs are rounded squares with their icons cut to match.", from: [939, 943] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Talent search", text: "On WoW Forever with the gamepad interface on, the talents page's search box and its options arrow stay in place, with no error each time the window opens.", from: [943] },
      { label: "Greyed options", text: "A greyed option says why it is greyed.", from: [943] },
    ] },
] };

RELEASE_NOTES["v0.9.16"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "Three new pages", text: "The auction house has three Vanguard pages, {ui:Search}, {ui:Posting} and {ui:Ledger}, in their own row beside the game's tabs, which stay where they were. Search finds items by name, level and category, pages to the end of a busy category, and shows item level and an item's suffix. The Ledger page shows your sales, purchases and deposits.", from: [941] },
      { label: "Selling your bags", text: "One press of {ui:Posting run} goes through what your bags can sell and offers each item with its price. You press {ui:Post}, {ui:Skip} or {ui:Not for sale} for each one, and you can bind Post and Skip to keys.", from: [941] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Posting", text: "A whole commodity lot goes up in one press, and identical items go up as one multisell with progress and {ui:Stop}. A receipt line shows the house's cut against the vendor price.", from: [941] },
      { label: "Buying", text: "Buy with buyout in two presses, {ui:Buy} then {ui:Confirm}, from Search and Deals.", from: [941] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Posts counted", text: "A post counts only when the game says it was listed. A refused post keeps its stack on the card and shows the game's reason.", from: [941] },
      { label: "Price store", text: "A full price store never drops the prices of items on your lists, on {ui:Keep stocked} or in your bags. {ui:Clear prices...} is a button on the Town page of the options.", from: [941] },
    ] },
] };

RELEASE_NOTES["v0.9.17"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Pouch and keyring cards", text: "On WoW Forever, the herb pouch and the keyring are cards in the combined bag, under Consumables, folded by their title. No separate window covers the cards any more.", from: [946] },
      { label: "Auction tabs", text: "{ui:Search}, {ui:Posting} and {ui:Ledger} are boxed tabs as tall as the game's own, the Ledger's totals line sits under its last row, and the auction options start with the helper's own switch.", from: [946] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Big raids", text: "With {ui:HUD layout} set to {ui:Standards}, a 25 or 40 player raid's grid stands above your player banner instead of on top of it, and {ui:Dead} and {ui:Offline} are centred in their tile.", from: [949] },
      { label: "Auctions page", text: "The game's Auctions page lines up: its Auctions and Bids tabs sit over their list, the Cancel Auction button is level with the lists, and the column headers reach the list's edge.", from: [948] },
    ] },
] };

RELEASE_NOTES["v0.9.18"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Lined-up controls", text: "Options cards, click casting's hover keys, the auction Sell card, the Ledger and the raid tools bar line up: controls share one edge.", from: [952] },
      { label: "Auction tabs", text: "{ui:Search}, {ui:Posting} and {ui:Ledger} match the game's own auction tabs, with the same small caption, and only one tab is lit at a time.", from: [954] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Commodity buying", text: "Going to one of the game's own auction tabs gives up the price you were about to confirm, {ui:Confirm} refuses a price that has run out, and a dropped search no longer makes chat say nothing was bought when it was.", from: [953] },
      { label: "Stopped runs", text: "A {ui:Posting run} you stopped no longer counts a late listing.", from: [953] },
      { label: "Spells waiting for a target", text: "With a spell waiting for its target (Disenchant, an enchant, a stone, a poison), mail presets, selling, the junk sale and sending a bag group to the bank no longer use your bag items, so the spell can't land on the wrong item.", from: [953] },
      { label: "Swing bars", text: "After a reload in a fight, the game's own swing bars no longer show beside Vanguard's swing timer.", from: [953] },
      { label: "Buy tab", text: "Over a Vanguard auction page, the game's Buy tab takes a click straight away.", from: [954] },
      { label: "Smaller fixes", text: "The click casting window's list headers no longer light up like rows, and replacing stat weights from an import after switching gear upgrades off no longer raises a Lua error.", from: [953] },
    ] },
] };

RELEASE_NOTES["v1.0.0"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Scroll bars", text: "Every scroll bar is a slim recessed track with round ends and a soft edge, the thumb a rounded bar inside it, and the guild window's member list and chat bars sit inside their lists.", from: [957] },
      { label: "Less garbage in cities", text: "In a busy city Vanguard makes far less garbage for the game to collect: the chat dock no longer lays itself out again on every frame after a resize, player nameplates skip a quest-mark lookup no player needs, and the cooldown glow, boat timer and info strip ask the game less often.", from: [959, 960, 961] },
      { label: "Memory report", text: "/vg mem names the Vanguard handlers that made the most garbage over its minute.", from: [959] },
    ] },
] };

RELEASE_NOTES["v1.0.1"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "Herb pouch", text: "On WoW Forever, with the combined bag in sections, the herb pouch's card is there however you open the bag, and closing the bag closes the pouch too, so no empty pouch window is left behind.", from: [963] },
      { label: "Herb pouch button", text: "A click on the herb pouch on the bag bar opens and closes the whole bag with the pouch's card in it; in a fight the button stays the game's, and the bag catches up when the fight ends.", from: [963] },
    ] },
] };

RELEASE_NOTES["v1.1.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "{ui:Common problems}", text: "General has a tab of fifteen everyday problems, each pointing to the setting that fixes it; a click opens the page with that setting marked, and /vg fix opens the tab. {ui:Check my setup} on it lists what looks wrong, such as frames that overlap or sit off the screen and bar buttons with no key, each with its fix.", from: [951, 970] },
      { label: "Point and ask", text: "{ui:What's this?} names any part of the screen you point at and which part of Vanguard draws it; a click opens its settings.", from: [958] },
      { label: "{ui:Recent changes}", text: "Profiles lists the settings you changed, newest first, each with {ui:Undo}, and {ui:Back to here} returns the profile to an earlier point.", from: [958] },
      { label: "Trying a preset", text: "A preset or a pasted profile string lists what it would change, and {ui:Try for 10 min} puts it all back by itself, through a reload, unless you keep it. /vg import takes any Vanguard string and opens the import it belongs to.", from: [970] },
      { label: "Errands in town", text: "The info strip counts what waits for you in town (grays to sell, stock you are short of, finished quests, mail, spells at a trainer), and a card lists each reason; /vg town opens it.", from: [969, 973] },
      { label: "What to do with an item", text: "Item tooltips and loot rolls get one line: auction it, sell it to a merchant, keep it for your stock list, or wear it.", from: [969, 976] },
      { label: "Training", text: "{ui:Train what I use}, under a class trainer's window, learns the spells on your bars and the ones new to you, and leaves ranks you never placed.", from: [969] },
      { label: "Screenshots", text: "{ui:Take a postcard} takes a picture of the world with a slim caption, and {ui:Clean UI shot} one of your UI with names, chat and gold left blank.", from: [970, 973] },
      { label: "Auction front desk", text: "The auction house opens on a desk of what sold or came back since your last visit, your undercuts, what your bags would fetch and what to restock, each with its button. /vg ah ledger opens the auction ledger anywhere.", from: [975] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Pricing your bags", text: "The Posting page prices every sellable thing in your bags with a ledger note on each; {ui:Refresh prices} asks the house for the latest, and a {ui:Posting run} walks only the rows you ticked.", from: [972] },
      { label: "Smarter prices", text: "The suggested price skips a tiny bait listing under the rest, your auctions say how many units are ahead of yours, and the Sell card shows seven days of lows.", from: [972] },
      { label: "Searching and buying", text: "Search rows say how a price compares with the usual one, and with {ui:Usable only} a gear search shows the slot and how much better each piece is. A named list can be priced as a shopping trip and bought with {ui:Buy next}, and after one buy the next close listing takes one press.", from: [974] },
      { label: "Notices", text: "Vanguard's cards and toasts take turns in one spot you can move, wait out a fight, and can be turned down; /vg notices lists this session's.", from: [971, 973] },
      { label: "Links in chat", text: "The /vg commands in Vanguard's chat lines and in What's new are links: a click runs the command or opens its page.", from: [971] },
      { label: "Your role", text: "{ui:What you play} is the role that setup, click casting's starter layouts, gear upgrades and the group board start from.", from: [971] },
      { label: "Raid prep", text: "In a raid the prep card also lists a missing flask, elixir or food buff, your fire resistance in {ui:Molten Core} and {ui:Onyxia's Lair}, and a missing Onyxia Scale Cloak at {ui:Blackwing Lair}.", from: [951] },
      { label: "Group board", text: "On WoW Forever the posts that fit your level and role come first, the dungeons you hold quests for at the top, with a bar and a tooltip saying why; it can chime when one fits.", from: [958] },
      { label: "Bigger banners", text: "With the {ui:Standards} HUD your banner and your target's are a fifth taller and a little wider.", from: [977] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Bug log", text: "With nothing caught this session, /vg errors opens the bug log from earlier sessions.", from: [968] },
      { label: "Bag bar tooltips", text: "Pointing at a bag on the bag bar or a bank bag slot no longer raises a Lua error.", from: [976] },
      { label: "Trainer reminder", text: "The trainer reminder clears once you've trained; skills like Dual Wield and later ranks of talents you didn't take no longer keep it up.", from: [973] },
      { label: "After a fight", text: "Edit Mode's handles come back, a folded quest tracker stops sorting and ticking, and a raid tile no longer redraws when nothing about its player changed.", from: [973] },
    ] },
] };

RELEASE_NOTES["v1.2.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "A light start", text: "On a first run, setup opens on your screen's sizes, offers the {ui:Classic look}, and can put in just the HUD and leave everything else off.", from: [979] },
      { label: "Help you didn't ask for", text: "When you keep doing by hand what a Vanguard switch does, such as repairs or declining duels, Vanguard offers that switch once, on a card after the fight.", from: [980] },
      { label: "Coming from another UI", text: "Point at a frame of the UI you used before, pick the Vanguard piece it is, and that piece takes its spot and size; {ui:Put back} undoes the last one.", from: [980] },
      { label: "Levelling up", text: "On WoW Forever a card after each level shows what your trainer has and its cost, gear you or your other characters hold that you can now wear, talent points with your plan's next pick and the dungeons now in range.", from: [982] },
      { label: "At the bank", text: "A button under the bank window takes what your stock list, the craft queue and the instance prep card are short of, and {ui:Put back} returns it while the bank is open.", from: [982] },
      { label: "Merchant bargains", text: "The auction house lists limited-stock items from merchants you visited that are worth more at your prices after the house's cut.", from: [982] },
      { label: "Back from a break", text: "The AFK screen lists the whispers, watched chat, a group post that fits you and the auctions sold while you were away.", from: [982] },
      { label: "Trading", text: "A line under the trade window says what each side is worth at your prices, with a mark when the other side changes something; it never touches Accept.", from: [982] },
      { label: "Click cast practice", text: "A drill on the raid preview plays fifteen rounds of a pretend fight on the sample tiles and judges each press against your bindings; nothing is cast.", from: [983] },
      { label: "Testing as you play", text: "A tab on the Feedback page, off until you switch it on, notes each step of the in-game checklist you play as usual, checks it worked where Vanguard can tell, and lists what is still to see; its self-test checks every options page.", from: [981, 986] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "Sizes", text: "{ui:Fit my screen} sizes Vanguard to your screen in one press, and {ui:Window size} sizes the game's big windows, out of a fight.", from: [979] },
      { label: "Modules", text: "The Modules page has one switch for every module in an area.", from: [979] },
      { label: "Quieter chat", text: "{ui:How much Vanguard tells you} also covers the lines Vanguard writes in chat unasked, and what can't happen in a fight is said one way everywhere.", from: [979] },
      { label: "Options", text: "Pointing at an options row outlines the frames that setting places.", from: [980] },
      { label: "Errands in town", text: "{ui:Town run} also counts ammo running low, food or water far under your level and a profession at its cap, and a cross on its card sets a reason aside.", from: [979, 982] },
      { label: "{ui:Your keys}", text: "Each key or mouse button that click casts over the raid frames gets a bar, green when that is all it does and amber when it has a second job.", from: [983] },
      { label: "Window shadows", text: "Window shadows are lit from above, faint along the top and stronger below; {ui:Shadows around windows} turns them off.", from: [984] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Options switches", text: "A click on a switch's pill in the options window flips it again.", from: [985] },
    ] },
] };

RELEASE_NOTES["v1.2.1"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "Options cards", text: "Every card in the options window shows its settings again; in 1.2.0 some stopped at their titles and lay over each other.", from: [988] },
    ] },
] };

RELEASE_NOTES["v1.3.0"] = { groups: [
    { id: "new", title: "New", items: [
      { label: "{ui:Your places}", text: "Vanguard remembers where you met each merchant, trainer, banker, auctioneer, flight master and mailbox, and {ui:Show} sets the waypoint back to that spot.", from: [994] },
      { label: "{ui:Where to get it}", text: "One list of everywhere you can get what you are short of, nearest first: bags, bank, your other characters, merchants and the auction house.", from: [994] },
      { label: "One item's rules", text: "{ui:Rules for held item} shows every rule Vanguard has for one item and warns when two of them clash.", from: [994] },
      { label: "What it remembers", text: "General lists everything Vanguard keeps for you, with counts and dates, and {ui:Forget} empties one row.", from: [994] },
      { label: "Sorted for town", text: "In a city or an inn the bag's first cards are {ui:Keep}, {ui:Sell} and {ui:Bank}, then your mail cards and {ui:Post}, and each card's button does its errand while the matching window is open.", from: [996] },
      { label: "New spells", text: "When you close a trainer, a card says where each new spell or rank went, with {ui:Swap} and {ui:Place} to put it on your bars.", from: [996] },
      { label: "Where to level", text: "{ui:Where next} in the quest log lists the zones for your level with their quests, and {ui:Take me} points the arrow at a quest giver there.", from: [999] },
      { label: "Map pins", text: "A {ui:Layers} menu on the world map shows flight points, dungeon doors, your places and the herbs, ore and chests you found, on the map and the minimap.", from: [999] },
      { label: "Plans", text: "A plan of plain steps pasted into the import box gets a card that walks you through it, ticking the steps the game can see.", from: [1005] },
      { label: "Buffs and procs", text: "The watch list shows an icon by your character when your buff is missing, a proc lights, a cooldown is ready or your debuff on the target is about to end.", from: [998, 1001] },
      { label: "Best food at hand", text: "A row of buttons always holds your best food, water, potions and bandage, and one for your mount or travel form.", from: [998] },
      { label: "Full bags", text: "When your bags fill while looting, a card offers to drop the cheapest stack, never a quest item or one on your lists.", from: [998] },
      { label: "Items you want", text: "A key puts the item under your mouse on your wanted list; its tooltip, its loot roll and the dungeon card then say so, and trade chat rings when someone links it.", from: [1000] },
      { label: "Groups", text: "The group board also lists groups from the game's own group list, and {ui:Find a group} in the quest log opens it for that quest's dungeon.", from: [996, 1000] },
      { label: "Settings as text", text: "{ui:Copy settings as text} writes every setting as a plain line, and pasted lines show what each would change before anything does.", from: [1005] },
      { label: "{ui:Safe start}", text: "After a bad login, Vanguard starts the next one with its parts off and a card to go back to a backup, turn off what failed or start as usual.", from: [1007, 1008] },
    ] },
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Dungeon card}", text: "The dungeon card names the drops you want, gear from the game's journal that beats what you wear, and your kills and wipes from last time.", from: [1000] },
      { label: "Fights", text: "A repair or junk sale at a merchant you opened in a fight happens as the fight ends, and the {ui:Level-up card} waits for the fight too.", from: [1007, 1008] },
      { label: "Setup", text: "The Look step names the other looks under the theme rows.", from: [990] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Dungeons", text: "A fight in a dungeon no longer fills the error list with an aura error, and logging in inside one no longer says a script ran too long.", from: [991] },
      { label: "Herb pouch", text: "The herb pouch card is never left empty.", from: [993] },
      { label: "Nameplates", text: "After a /reload in the middle of a pull, nameplates no longer freeze when the fight ends.", from: [1008] },
      { label: "Cooldown rows", text: "With Vanguard's look off for cooldowns, the game's cooldown rows sit clear of the action bars, and the character model's buttons no longer overlap.", from: [997] },
      { label: "Quest map", text: "{ui:Map} in the quest log opens the world map on your own zone with the quest selected.", from: [1010] },
      { label: "{ui:Click casting}", text: "The {ui:Click casting} page says how to reach the game's click bindings window instead of opening it, so that window saves its changes.", from: [1010] },
      { label: "Merchant", text: "A merchant's {ui:Stack} and {ui:Max} say to let go of a held key instead of doing nothing.", from: [1010] },
      { label: "Boss kills", text: "A boss killed after a /reload in its fight counts on the dungeon card.", from: [1010] },
    ] },
] };

RELEASE_NOTES["v1.4.0"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Minimap", text: "Under a square minimap the info strip joins on as one card, with the zone name on a pointed plate, a brass rod across the seam and the strip hanging below it like a banner.", from: [1011] },
      { label: "Mail", text: "Mail waiting is a small lit slot on the map's top band instead of the game's envelope.", from: [1011] },
      { label: "Addon buttons", text: "The drawer beside the minimap also gathers the buttons other addons make themselves, so none sits over the map's own buttons.", from: [1011] },
      { label: "Groups", text: "The group board drags by its title and edges and opens where you left it, and it is opaque and wider, so names fit.", from: [1015] },
      { label: "Group search", text: "After {ui:Search the list}, a thin bar runs over the rows until the game answers.", from: [1015] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Herb pouch", text: "The herb pouch card shows its herbs; the game had drawn them under the bag window.", from: [1014] },
      { label: "Loot rolls", text: "The {ui:Best use} line on a loot roll sits inside the roll card, lined up with the item icon.", from: [1013] },
    ] },
] };

RELEASE_NOTES["v1.4.1"] = { groups: [
    { id: "fixed", title: "Fixed", items: [
      { label: "Herb pouch", text: "The herb pouch card no longer has a dark box round it: only the pouch's slots show on the card.", from: [1017] },
      { label: "Minimap", text: "The minimap card's hem outline runs on cleanly from the strip's sides to the point, and the zone name shrinks to fit its plate.", from: [1018] },
    ] },
] };

RELEASE_NOTES["v1.4.2"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "{ui:Watch list}", text: "The watch list starts off, also on a profile that never switched it; turn it on under Modules and your lines are still there. Its spot is just under the action bars.", from: [1020] },
      { label: "Groups", text: "{ui:Find a group} in the quest log opens the group board beside the log and in front of it.", from: [1022] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "Addon buttons", text: "The drawer beside the minimap draws other addons' buttons in full colour, with nothing behind showing through.", from: [1021] },
    ] },
] };

RELEASE_NOTES["v1.4.3"] = { groups: [
    { id: "improved", title: "Improved", items: [
      { label: "Auction scan", text: "While a scan runs, its button says where it is (waiting for the house, reading, saving prices), a meter under it fills, and the line below counts listings, then items.", from: [1025] },
      { label: "Auction scan chat", text: "Chat says when a scan starts, how many listings the house sent, and when the house closed before every listing was read.", from: [1025] },
    ] },
    { id: "fixed", title: "Fixed", items: [
      { label: "{ui:Loss of control}", text: "On a new character's first login, the loss of control alert keeps its usual size instead of raising a scale error.", from: [1024] },
      { label: "{ui:Bug log}", text: "An error's further lines are indented under it, so the game's taint note stays with the error it belongs to.", from: [1024] },
      { label: "Auction prices", text: "A list the auction house sends in parts is read whole; before, only its first part was priced.", from: [1025] },
    ] },
] };

// What's merged since the release named in `after`: shown only while that is
// still the current release, so it can't go stale after the next one ships.
// Nothing yet: v1.4.3 is the current release, and the pinned source is its commit.
export const NEXT_RELEASE = {
  after: "v1.4.3",
  groups: [],
};
