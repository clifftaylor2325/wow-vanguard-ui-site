// The screenshots on the Screenshots page and beside the features they show.
// Every file is a real in-game capture (no mock renders) from src/assets/shots/, cropped or
// blurred where a real player's name or the game's own help line was in frame. `next` marks a
// shot of something only the next release has, which hides with the rest of the next
// release until the reader switches it on. Captions describe only what is in the picture.
// `pins` places the HUD tour's numbered marks on a shot: [module key, x %, y %] from its top left,
// over the module it names (Home shows them; test/showcase.test.mjs checks each key is a module). A
// retaken shot needs its pins placed again.
// `retake` marks a shot whose file no longer matches Vanguard (Cliff retakes them at WoW
// Forever's launch): it shows as a placeholder with its caption until the new file lands
// in src/assets/shots/ and the mark comes off.
export const SHOT_GROUPS = [
  {
    "id": "first-look",
    "title": "First look",
    "intro": "The HUD, the setup wizard and the options window.",
    "shots": [
      {
        "file": "01-hud-overview",
        "w": 1600,
        "h": 900,
        "alt": "Vanguard in the game",
        "caption": "Your frame and your target's either side of the crest under your character, the action bars, the quest tracker and the info strip under the minimap, the meter, and the bag and menu bar in the corner.",
        "next": false,
        "pins": [["UnitFrames", 40.5, 69.4], ["ActionBars", 50, 84], ["Minimap", 95.5, 6.5], ["InfoStrip", 95, 16.5], ["QuestTracker", 93, 32], ["Meter", 80, 93], ["Chat", 12, 90], ["MenuStrip", 93, 95]]
      },
      {
        "file": "01b-hud-standards",
        "w": 1600,
        "h": 900,
        "alt": "The {ui:Standards} layout",
        "caption": "The {ui:Standards} layout: your frame and your target's stand as tall banners either side of your character.",
        "next": false
      },
      {
        "file": "01c-without-vanguard",
        "w": 1600,
        "h": 900,
        "alt": "The game's own interface in a busy auction house",
        "caption": "The same spot with Vanguard switched off: the game's own interface. Other players' names are blurred.",
        "next": false
      },
      {
        "file": "01d-with-vanguard",
        "w": 1600,
        "h": 900,
        "alt": "The same spot with Vanguard",
        "caption": "The same spot in the Stormwind auction house, without Vanguard and with it. Other players' names are blurred.",
        "next": false
      },
      {
        "file": "02-setup-wizard",
        "w": 640,
        "h": 525,
        "alt": "The first-run setup wizard, step 1",
        "caption": "The first-run setup wizard, step 1: pick a layout, or keep the one you have.",
        "next": false,
        "retake": true
      },
      {
        "file": "03-options-general",
        "w": 790,
        "h": 1090,
        "alt": "The options window",
        "caption": "The options window (/vg): General, with a live preview at the top and the page list on the left.",
        "next": false
      },
      {
        "file": "04-options-modules",
        "w": 790,
        "h": 1090,
        "alt": "The Modules page",
        "caption": "The Modules page: every part is a module you can switch off, and an off module costs nothing.",
        "next": false
      }
    ]
  },
  {
    "id": "moving",
    "title": "Moving frames and profiles",
    "intro": "Everything can be moved, and settings belong to profiles.",
    "shots": [
      {
        "file": "05-unlock-mode",
        "w": 1600,
        "h": 900,
        "alt": "Unlock mode",
        "caption": "Unlock mode (/vg unlock): a handle on every frame, a grid, and {ui:Exit without saving} or {ui:Save and lock} at the top.",
        "next": false
      },
      {
        "file": "06-mover-popover",
        "w": 570,
        "h": 425,
        "alt": "Right-click a handle for its anchor, offsets, scale, opacity and whether it matches another frame's width or height",
        "caption": "Right-click a handle for its anchor, offsets, scale, opacity and whether it matches another frame's width or height.",
        "next": false
      },
      {
        "file": "07a-profile-picker",
        "w": 790,
        "h": 1090,
        "alt": "The profile picker in the options header, with the backups Vanguard keeps beside each profile",
        "caption": "The profile picker in the options header, with the backups Vanguard keeps beside each profile.",
        "next": false
      }
    ]
  },
  {
    "id": "looks",
    "title": "Looks",
    "intro": "Slate and brass is the default; each look changes surfaces and text, not your layout.",
    "shots": [
      {
        "file": "08-theme-slate-brass",
        "w": 790,
        "h": 1090,
        "alt": "Slate and brass, the default",
        "caption": "Slate and brass, the default.",
        "next": false
      },
      {
        "file": "08a-theme-contrast",
        "w": 790,
        "h": 1090,
        "alt": "{ui:High contrast}",
        "caption": "{ui:High contrast}: opaque panels and white text.",
        "next": false
      },
      {
        "file": "08b-theme-vellum",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Vellum and ink}",
        "caption": "{ui:Vellum and ink}: a warm dark with cream text.",
        "next": false
      },
      {
        "file": "08c-theme-classic",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Classic look}",
        "caption": "{ui:Classic look}: dark leather and bronze.",
        "next": false
      },
      {
        "file": "08d-theme-midnight",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Midnight}",
        "caption": "{ui:Midnight}.",
        "next": false
      },
      {
        "file": "08e-theme-obsidian",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Obsidian}",
        "caption": "{ui:Obsidian}.",
        "next": false
      },
      {
        "file": "08f-theme-moss",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Moss}",
        "caption": "{ui:Moss}.",
        "next": false
      },
      {
        "file": "08g-theme-ember",
        "w": 790,
        "h": 1090,
        "alt": "{ui:Ash and ember}",
        "caption": "{ui:Ash and ember}.",
        "next": false
      }
    ]
  },
  {
    "id": "windows",
    "title": "Bags and windows",
    "intro": "The game's own windows in Vanguard's flat panels.",
    "shots": [
      {
        "file": "10-bags",
        "w": 584,
        "h": 662,
        "alt": "The combined backpack, in sections with a Sort button and a search box",
        "caption": "The combined backpack, in sections with a Sort button and a search box.",
        "next": false
      },
      {
        "file": "11-bag-menu-bar",
        "w": 355,
        "h": 110,
        "alt": "The bag and menu bar in the corner",
        "caption": "The bag and menu bar in the corner: a bar on each bag slot shows how full it is.",
        "next": false
      },
      {
        "file": "12-game-windows",
        "w": 654,
        "h": 506,
        "alt": "The character pane in Vanguard's look",
        "caption": "The character pane in Vanguard's look, with your stats beside the model.",
        "next": false
      }
    ]
  },
  {
    "id": "town",
    "title": "Quests and town",
    "intro": "Vendors, quests, trainers and flights.",
    "shots": [
      {
        "file": "14-merchant",
        "w": 375,
        "h": 505,
        "alt": "A merchant's window",
        "caption": "A merchant's window.",
        "next": false
      },
      {
        "file": "13-auction-house",
        "w": 828,
        "h": 597,
        "alt": "The auction house's Search page",
        "caption": "The auction house's Search page: your lists, a search for silk, and the price stored for each item.",
        "next": false
      },
      {
        "file": "15-quest-dialog",
        "w": 958,
        "h": 429,
        "alt": "The quest dialog, above your frames",
        "caption": "The quest dialog, above your frames.",
        "next": false,
        "retake": true
      },
      {
        "file": "16-quest-log",
        "w": 680,
        "h": 475,
        "alt": "The quest log, by zone, with the chosen quest's text and buttons",
        "caption": "The quest log, by zone, with the chosen quest's text and buttons.",
        "next": false
      },
      {
        "file": "17-quest-tracker",
        "w": 290,
        "h": 325,
        "alt": "The quest tracker",
        "caption": "The quest tracker under the info strip, with its objectives and a quest item button.",
        "next": false
      },
      {
        "file": "18-trainer-train-all",
        "w": 572,
        "h": 798,
        "alt": "A profession trainer, with {ui:Train all} beside Train",
        "caption": "A profession trainer, with {ui:Train all} beside Train.",
        "next": false,
        "retake": true
      },
      {
        "file": "37-flight-timer",
        "w": 550,
        "h": 560,
        "alt": "The flight timer counting down to landing, above your action bars",
        "caption": "The flight timer counting down to landing, above your action bars.",
        "next": false,
        "retake": true
      }
    ]
  },
  {
    "id": "groups",
    "title": "Groups and raids",
    "intro": "Party and raid frames, click casting and rolls.",
    "shots": [
      {
        "file": "20-party-preview",
        "w": 280,
        "h": 490,
        "alt": "Party frames growing up from just above your player frame",
        "caption": "Party frames growing up from just above your player frame (shown with /vg preview party).",
        "next": false
      },
      {
        "file": "21-raid-preview-25",
        "w": 529,
        "h": 244,
        "alt": "A raid of 25, with roles, a dead and an offline tile",
        "caption": "A raid of 25, with roles, a dead and an offline tile (/vg preview 25).",
        "next": false
      },
      {
        "file": "21b-raid-preview-40",
        "w": 416,
        "h": 305,
        "alt": "A raid of 40 drawn smaller so it fits",
        "caption": "A raid of 40 drawn smaller so it fits (/vg preview 40).",
        "next": false
      },
      {
        "file": "21c-raid-preview-10",
        "w": 267,
        "h": 302,
        "alt": "A raid of 10",
        "caption": "A raid of 10 (/vg preview 10).",
        "next": false
      },
      {
        "file": "22-click-casting",
        "w": 790,
        "h": 1090,
        "alt": "Click casting",
        "caption": "Click casting: the keys that cast a spell on the frame you hover.",
        "next": false
      },
      {
        "file": "22b-click-casting-try-it",
        "w": 790,
        "h": 1090,
        "alt": "Click casting's Try it tile",
        "caption": "Click casting's Try it tile: hover it and press a key or click to see what would happen, without casting.",
        "next": false
      }
    ]
  },
  {
    "id": "field",
    "title": "In the field",
    "intro": "Nameplates and combat tools.",
    "shots": [
      {
        "file": "32d-nameplates-enemies",
        "w": 1600,
        "h": 836,
        "alt": "Nameplates on enemies",
        "caption": "Nameplates on enemies: level, a quest mark and your target's marker.",
        "next": false,
        "retake": true
      },
      {
        "file": "32e-nameplates-cast",
        "w": 520,
        "h": 300,
        "alt": "A nameplate with a cast bar",
        "caption": "A nameplate with a cast bar under it.",
        "next": false,
        "retake": true
      },
      {
        "file": "35-vanguard-meter-dps",
        "w": 432,
        "h": 187,
        "alt": "The Vanguard meter showing damage per second",
        "caption": "The Vanguard meter showing damage per second.",
        "next": false,
        "retake": true
      },
      {
        "file": "36-cooldown-gaps",
        "w": 860,
        "h": 276,
        "alt": "The cooldown gaps row",
        "caption": "The cooldown gaps row: icons for what the game's Cooldown Manager misses.",
        "next": false,
        "retake": true
      }
    ]
  }
];

// A shot by file name.
export function shotByFile(file) {
  for (const g of SHOT_GROUPS) for (const s of g.shots) if (s.file === file) return s;
  return null;
}

// The shots whose file is current, not waiting on a retake.
export function readyShots() {
  return SHOT_GROUPS.flatMap((g) => g.shots).filter((s) => !s.retake);
}

// The link-preview picture of each page (what Discord, X or a forum shows under a pasted link):
// one of the shots above under the crest, made by `npm run cards` into src/assets/cards/<file>.jpg.
// A page without one shares the crest picture (assets/og-image.png). "themes" is four looks in one.
export const CARDS = {
  "/": "01-hud-overview",
  "/install/": "01b-hud-standards",
  "/start/": "05-unlock-mode",
  "/features/": "01b-hud-standards",
  "/screenshots/": "themes",
  "/commands/": "03-options-general",
  "/settings/": "04-options-modules",
  "/profiles/": "07a-profile-picker",
  "/changelog/": "01-hud-overview",
  "/features/unit-frames/": "01b-hud-standards",
  "/features/raid-and-group/": "21-raid-preview-25",
  "/features/action-bars/": "01-hud-overview",
  "/features/map-and-hud/": "01-hud-overview",
  "/features/items-and-money/": "10-bags",
  "/features/quests/": "16-quest-log",
  "/features/comfort-and-more/": "12-game-windows",
};

// The four looks on the "themes" card, left to right, top to bottom.
export const THEME_CARD = ["08-theme-slate-brass", "08c-theme-classic", "08b-theme-vellum", "08g-theme-ember"];

// The Screenshots page's flip-book: the options window in each look, in the order the addon lists them.
export const LOOK_SHOTS = ["08-theme-slate-brass", "08a-theme-contrast", "08b-theme-vellum", "08c-theme-classic", "08d-theme-midnight", "08e-theme-obsidian", "08f-theme-moss", "08g-theme-ember"];

// Home's before and after: one scene with the game's own interface (Vanguard switched off at character
// select) and with Vanguard, the same character on the same spot. Both files are listed in SHOT_GROUPS;
// null when they are missing.
export const COMPARE = { before: "01c-without-vanguard", after: "01d-with-vanguard" };
