# CLAUDE.md: Vanguard website

Read this before touching anything. README.md has the full detail on how the site is generated and deployed; this file is how to work in the repo.

## What this is

- The player website for Vanguard (vanguardui.com), the UI addon for WoW Forever. Author Cliff Hearthvale (Cliff's in-game name, used in all public text and in this repo; never his real name).
- It is a static site: plain HTML and CSS, plus a little vanilla JS (search, copy buttons, mobile menu). Built to `dist/` by Node scripts.
- **The site is generated from the addon's own Lua.** Commands, modules, settings, colours and release facts come from the addon at build time. Never hand-edit those facts on the site. If one is wrong, fix the addon or the generator in `scripts/`.
- The addon is `clifftaylor2325/wow-vanguard-ui`. The build clones it through `gh`. It is public now; a read-only token (`ADDON_READ_TOKEN`) is needed only if it goes private.
- The site doesn't host or offer a download. It points players to CurseForge, which is "coming soon" until the listing is live.

## Commands

```sh
npm install           # once: playwright-core, wawoff2
npm run build         # fetch the addon source and release metadata, make the release's live copy, then generate dist/
npm test              # tests against the generated site (node --test test/*.test.mjs)
npm run check:encoding
npm run check         # build + encoding + tests. Run this before a PR.
npm run serve         # dist/ at http://localhost:8788
npm run shots         # browser checks (needs Chrome; set CHROME_PATH if not found)
npm run fonts         # remake src/fonts/*.woff2 from the addon's TTFs
npm run dev           # wrangler pages dev, with the feedback Function, at http://localhost:8788
```

Needs Node 20 or newer (CI uses 22) and `gh` signed in. Local overrides: `FUI_SRC=/path/to/wow-vanguard-ui` builds from a local checkout. `FUI_REF` and `FUI_RELEASE` pick a different source commit or release.

## Source pins

`site.config.json` sets these:
- `sourceRef`: the addon commit the site reads for the **next release**. Changing it is a deliberate act. It changes what the site says is coming.
- `release`: `latest`. The current release.
- `launch`: WoW Forever's launch time (UTC). Home counts down to it, says the game is live for a week after, then drops it.
- `notice`: one line shown above every page on a launch or hotfix day, `""` the rest of the time. A string is English for every language; `{ "en": …, "de": … }` gives each language its own.

Anything only in `sourceRef` is tagged "Next release" and hidden until the reader switches on "Show what's coming in the next release". Never show next-release features as current.

## Rules

- **Player-facing pages never link to the GitHub repo**, and there is no download.
- **Store links:** `CURSEFORGE_URL` and `WAGO_URL` in `scripts/lib/html.mjs` are both set. Set one back to `null` and that store's button becomes a "Coming soon" badge.
- **Hand-written words** are limited to these places (Cliff approved Support on 2026-10-13), and each claim stays traceable:
  - `scripts/lib/help-content.mjs` (Troubleshooting & FAQ): every message an answer quotes is read from the addon at build time. If a message can't be found in the code, leave the answer off the page. Don't guess.
  - `supportPage()` in `scripts/lib/pages-more.mjs` (Support): what support pays for and the Ko-fi link. It makes no claim about Vanguard's features. Ko-fi asks elsewhere are one sentence each (`supportAsk()`), on Install, Changelog and Troubleshooting, with a `utm_campaign` per page. No Ko-fi script is ever loaded.
  - `scripts/lib/changelog-content.mjs`: release notes in player language. Each line lists the merged PRs it came from. Those PR numbers are never shown on the site.
  - `scripts/lib/features-content.mjs` (Features and the area pages): the longer text under each module. Every sentence is pinned to a README phrase or an addon code fact checked at build time (README) or in `test/features.test.mjs` (code), and is dropped, or tagged Next release, when its phrase is not in the release (Cliff approved naming it on 2026-11-12).
  - `scripts/lib/roles-content.mjs` (Home's role picker): which modules go with each role, and the role names. Everything it says about a module is the addon's own name and line (Cliff approved it on 2026-12-10).
  - `tryPage()` in `scripts/lib/pages-more.mjs` (Try): what the live copy is, what in it is a stand-in, and that nothing is kept (Cliff allowed the live copy on 2026-12-16).
  - Also approved by Cliff on 2026-10-28: the `notice` line in `site.config.json`, and the Credits page's press section (what writers may use the artwork for) and privacy section (`creditsPress()` and `creditsPrivacy()` in `scripts/lib/pages-more.mjs`). Keep each to what is true of the site today.
- **Languages:** English is at the root; other languages live under `/<code>/` and are published only when listed in `locales` in `site.config.json`. All ten are listed: the translations (`scripts/lib/i18n-strings-*.mjs`, and Troubleshooting and Support in `scripts/lib/i18n-pages-*.mjs`) ship as machine drafts and players' feedback corrects them (Cliff, 2026-10-26). The site's own words in other languages are translations of the English strings in `scripts/lib/i18n-site.mjs`, never new claims; the addon's words, Troubleshooting's quoted messages included, come from its `Locales/` files and are never translated by hand. README.md (Languages) has the detail.
- **Encoding:** every text file is UTF-8 without BOM, with LF endings. Use real `…`, `“`, `”`, `’`, `→`, `·`. `npm run check:encoding` fails on garbled characters. See CONTRIBUTING.md for Windows PowerShell pitfalls.
- **Fonts:** the WOFF2 files in `src/fonts/` are committed. Run `npm run fonts` when the addon's fonts change, and commit the result. Each `@font-face` lists WOFF2 first, then the addon's TTF as fallback.
- **Feedback form:** the page (`src/feedback/`) and the Function (`functions/api/feedback.js`, `functions/_lib/`) share code. Never bypass Turnstile, the rate caps, or the sanitizing that keeps player text inside code fences.
- **Secrets never go in the repo.** `.dev.vars` is git-ignored; `.dev.vars.example` holds test keys only. `GITHUB_API_URL` (the local stub) must never be set on Cloudflare; the Function refuses it anywhere but localhost. Don't use Turnstile's test keys in production.

## Screenshots

- Real in-game captures only (addon issue #85): no mock renders. The one exception is the Try page (`/try/`, Cliff, 2026-12-16): a live copy of the current release's own code in its test client, labelled as a copy wherever it shows, never saved as a picture, and never used as a screenshot, a card or a Features image (Try page below). Files live in `src/assets/shots/` as WebP, at most 1600 px wide, listed in `scripts/lib/shots-content.mjs` with a caption that describes only what is in the picture. A shot wider than 800 px also gets an 800 px copy beside it, `<file>-800w.webp` (for example `convert x.webp -resize 800x x-800w.webp`), which phones and thumbnails load instead; `test/ux.test.mjs` checks it.
- Before adding one, look at it: blur or crop other players' names (Trade chat, nameplates in cities, group frames, guild tags) and the game's "Press F6 to submit an issue" tooltip line.
- A shot that shows something only in the next release gets `next: true`.

## Page structure

- Pages are generated by `scripts/lib/pages-*.mjs`. Shared pieces live in `scripts/lib/html.mjs` (`layout()`, `pageHero()`, `glance()`, `disclosure()`, `ornament()`, `heroFrame()`).
- Home's screenshot carries the HUD tour: `pins` on the shot in `shots-content.mjs` place a numbered mark over each module. Place them again when that shot is retaken.
- Link previews: `CARDS` in `shots-content.mjs` gives a page its card. Run `npm run cards` after retaking a shot a card uses, and commit `src/assets/cards/`.
- Styles are in `src/assets/site.css`. The brass and slate look comes from `Core/Theme.lua` via `assets/theme.css`.
- Every reference page (Features, Commands, Settings, Profiles, Troubleshooting, Changelog, Credits, Support) must fit one screen as it opens, at 1280x800 and 390x844, not counting the launch-day `notice` line. Sections fold with `<details>`. A section that starts open is marked `open data-open` (on phones it starts folded). Home, Install, Getting started and Screenshots show their content open instead, on phones too (`open: "always"`; Cliff, 2026-10-28), and Feedback is its form (`OPEN_PAGES` in `scripts/shots.mjs`).
- The sidebar (`NAV`) is the only navigation; Discord and Support buttons sit above its page list. The header holds the brand and, under 900px, a language button and Menu. The footer links no pages, only the stores, Discord and X.
- Deep links must keep working. Section ids stay on the `h2`/`h3`.
- **Try page (`/try/`):** `scripts/live.mjs` (run by `npm run build`) runs the addon's `scripts/live-copy.mjs` from the current release, never `sourceRef`, and keeps the result in `.cache/live/<commit>/`; the build serves it at `/try/live/`, which only this site may frame. A release older than that script has no copy, and then the Try page and its link on Screenshots are left off. The page loads the copy only when the reader presses Start. It is not in `NAV`.
- Each feature area also has its own page (`/features/<area>/`), and the build writes each language's `search.json` and the English Markdown copies with `/llms.txt` from the built pages. Fix a page, never those files. README.md (Search, area pages and Markdown copies) has the detail.

## Deploying

- Merging to `main` runs the `check` workflow. If it passes, `deploy.yml` deploys to the Cloudflare Pages project `vanguard-ui`.
- Don't run `npm run deploy` by hand unless the user asks.
- Feedback bindings (KV, Turnstile, GitHub token) are set through `feedback-setup.yml`, not in files.

## Working method

- Run `npm run check` before you say a change is done. Run `npm run shots` too if you changed layout, the menu, search or the feedback form.
- Read the affected generator and its test in `test/` before changing it.
- Branch and open a PR. Don't commit to `main` directly.
- Approval follows risk (Cliff, 2026-12-09; the addon's CLAUDE.md, Risk and approval, has the whole rule). Low risk (prose, layout, styles, screenshots, tests) merges once `npm run check` and one `/code-review` of the finished diff are clean. High risk waits for Cliff's card: the feedback Function and its Turnstile, rate caps and sanitizing, the deploy and feedback-setup workflows, secrets, and attribution. Ask again only when a PR's intent or scope grows, and fix a red `main` before anything else.
- Don't commit `dist/`, `.cache/`, `shots/`, `.dev.vars` or `node_modules/`.
- Don't add a doc file unless the user asks.

## Commit and PR attribution

Cliff's rule for this project and both repos (`clifftaylor2325/wow-vanguard-ui` and `clifftaylor2325/wow-vanguard-ui-site`). It overrides any default attribution guidance.

- Attribute commits only to Cliff (`clifftaylor2325`). Don't add `Co-Authored-By`, `Claude-Session` or any other author or co-author line that names anyone else, Claude included.
- Don't set any other git author or committer identity.
- Don't add "Generated with Claude Code" or session links to PR descriptions.
- Don't rewrite past commits to change their attribution.

## Don't

- Don't hand-edit anything in `dist/`. It is rebuilt every time.
- Don't copy addon text, code or art into the site by hand. Generate it from the addon.
- Don't describe a feature as current when it is only in the next release.
