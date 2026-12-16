# Vanguard website

Author: Cliff Hearthvale.

The player website for [Vanguard](https://github.com/clifftaylor2325/wow-vanguard-ui), a UI addon for WoW Forever. Vanguard is on CurseForge and Wago, so the site doesn't host or offer the addon as a download: it points players to those two listings instead (a "Coming soon" badge shows for a store whose URL constant in `scripts/lib/html.mjs` is `null`). It's a static site (plain HTML and CSS, plus a little vanilla JS for search, copy buttons and the mobile menu). It is **generated from the addon's own source**, so the commands, modules, settings, colors and release facts on the site always match the addon.

Pages: Home (a hero drawn in pure CSS and inline SVG in the addon's Slate & Brass colors), Install & Update, Getting started, Features, Screenshots, Commands (searchable), Settings (searchable), Profiles & sharing, Troubleshooting & FAQ, Feedback, Changelog, Credits & license. Every page, Home included, shares one grouped sidebar (Get started, Learn, Reference, Help, About), the only nav: the header holds the brand and, under 900px wide, a language button and the Menu button; the sidebar carries a Discord button and a Support button above its page list; and the footer links no pages. Each reference page opens on one screen: a slim title band, a strip of facts, and folded sections the reader opens; Home, Install, Getting started and Screenshots show their content open (see Page look).

## Requirements

- Node 20 or newer
- [`gh`](https://cli.github.com/), signed in (or `GH_TOKEN` set). The build uses `gh` to clone the addon repo, `clifftaylor2325/wow-vanguard-ui` (public), and read its release metadata (tags, dates, notes).

## Commands

```sh
npm install        # once: dev tools (playwright-core for screenshots, wawoff2 for fonts)
npm run build      # fetch the addon source and release metadata, make the release's live copy (Try page), then generate dist/
npm test           # check the generated site against the addon's Lua
npm run check      # build, then test
npm run serve      # serve dist/ at http://localhost:8788
npm run shots      # full-page screenshots; checks: no horizontal scroll at 390 and 360px, every reference page fits one screen as it opens (1280x800 and 390x844), the Menu drawer, the search boxes, the skip link by keyboard, and the feedback form (needs Chrome)
npm run fonts      # re-make src/fonts/*.woff2 from the addon's TTF fonts (after npm run fetch)
npm run stub:github  # a stand-in GitHub API on 127.0.0.1:8789 for the feedback Function (see Feedback form)
npm run dev        # wrangler pages dev: dist/ plus the feedback Function, at http://localhost:8788
npm run deploy     # npx wrangler pages deploy dist --project-name vanguard-ui
```

To build from a local checkout of the addon, skip the clone (use the same `FUI_SRC` for `npm test`):

```sh
FUI_SRC=/path/to/wow-vanguard-ui npm run check
```

`npm run shots` looks for Chrome in the usual places; point `CHROME_PATH` at another Chromium browser (Edge works) if it isn't found. `SHOTS_PORT` picks the port of its local server (default: any free port) and `SHOTS_DIR` where the screenshots go (default: `shots/`, git-ignored). On every page it also presses Tab and Enter for real: the first Tab must focus the skip link, and Enter must move focus to `<main id="main">`.

Other overrides: `FUI_REF` (the source commit to read for the next release) and `FUI_RELEASE` (a release tag instead of `latest`). `SITE_LOCALES` builds other languages than `locales` lists (comma separated codes, or `all`), and `SITE_OUT` builds somewhere other than `dist/`: `SITE_LOCALES=all SITE_OUT=/tmp/site npm run build` and then `SITE_OUT=/tmp/site npm run shots` previews and checks every language without touching `dist/`.

## How content is generated

`site.config.json` pins the addon source: `sourceRef` is the commit the site reads for the **next release**, and `release` (`latest`) is the GitHub release the site calls the **current release**.

1. `scripts/fetch.mjs` clones the addon into `.cache/wow-vanguard-ui` (or uses `FUI_SRC`). It reads every release's metadata (tag, date, notes) into `.cache/release.json` with `gh release view`. It doesn't download the release zip.
2. `scripts/build.mjs` reads the Lua at **two refs**: the release tag (the current release) and the pinned `sourceRef` (what's coming). Each file is read with `git show <ref>:<file>`, so the checkout is never changed. `scripts/lib/lua.mjs` is a small reader for the Lua tables the addon uses. `scripts/lib/extract.mjs` pulls out:
   - `Core/Slash.lua`: every command word, its aliases and its help line, verbatim
   - `Core/Modules.lua`, `Modules/*.lua` and `Core/Options.lua`: modules, their descriptions, and every options page, row, default, range and reload flag (a row whose caption is a name is read from what the code gives it, a helper's call sites or a loop's table; one it can't read is left off, and the build lists it)
   - `Core/Theme.lua`: the theme colors and accent presets (they become `assets/theme.css`)
   - `Core/Setup.lua`: the setup wizard
   - `README.md`, the `.toc` file and the release: feature text, the tagline (the TOC Notes line up to its colon, in every language), Troubleshooting's Known issues (the README's `## Known issues` list), version, interface and release notes
3. `scripts/lib/model.mjs` merges the two refs. The current release is the default and gets no label. Anything only the pinned source has is tagged **Next release** and carries `data-avail="next"`, which hides it until the reader turns on **Show what's coming in the next release** (the switch at the foot of the sidebar, and the same box in the Commands and Settings search forms; the choice is kept in the browser as `vg-show-next`). Something only the release has (removed or renamed since) is tagged **v<release> only**, with the release's own version number. Without JavaScript everything shows. The site never presents next-release features as part of the current release.
4. Five places have hand-written words, kept traceable (CLAUDE.md has the rules for each):
   - Troubleshooting & FAQ (`scripts/lib/help-content.mjs`): every message an answer quotes is read from the addon at build time, each with its file. An answer whose message can't be found in the code is left off the page instead of guessed.
   - Changelog (`scripts/lib/changelog-content.mjs`): each release in player language, and "What's coming in the next release" from the changes merged since the current release. Every line lists the merged pull requests it came from (never shown on the site). The next-release part only shows while the release it was written after is still the current one.
   - Support (`supportPage()` in `scripts/lib/pages-more.mjs`): what support pays for and the Ko-fi link, with no claim about Vanguard's features.
   - Features and the area pages (`scripts/lib/features-content.mjs`): the longer text under each module. Every sentence is pinned to a README phrase or an addon code fact checked at build time or in `test/features.test.mjs`, and is dropped, or tagged Next release, when its phrase is not in the release.
   - Home's role picker (`scripts/lib/roles-content.mjs`): the role names and which modules go with each; each module is shown with the addon's own name and line.
5. The pages (`scripts/lib/pages-*.mjs`) are written into `dist/`, with the Fira Sans Condensed fonts (and their OFL license) from the addon. No zip is copied into `dist/`.

## Launch countdown, notice and feed

- `launch` in `site.config.json` is WoW Forever's launch time in UTC. Home's hero says it in UTC as built, and `site.js` turns that into the time left and the launch on the reader's own clock, in the page's language (the browser's own unit names). For a week after the launch it says the game is live, then it goes, both in the browser and in any build made after that week.
- `notice` in `site.config.json` is one line above every page for a launch or hotfix day, with the Discord link after it. Leave it `""` the rest of the time. A string shows in every language, marked as English; an object (`{ "en": "…", "de": "…" }`) gives each language its own line and falls back to English. Change it, then merge (or `npm run deploy` when Cliff asks) to put it up or take it down.
- Every language has a release feed (Atom) at `/changelog/feed.xml` (`/de/changelog/feed.xml`, …), one entry per release with the Changelog's notes, linked from every page's head and from the Changelog. A Discord feed bot can post each release from it.
- Features ends with the other addons Vanguard notices at login, read from `CX.OVERLAPS` in the addon's `Modules/Coexist.lua`. The Feedback form suggests up to three Troubleshooting answers whose question shares a word with a bug's summary.

## Search, area pages and Markdown copies

- The header (from 900px wide) and the top of the Menu drawer hold a site-wide search. The build writes each language's index, `search.json` (`/de/search.json`, …), from the built pages (`scripts/lib/search-index.mjs`): every page, every section with an id, every module card, setting and command, each with a short snippet. `site.js` loads it the first time the box is used and lists up to eight places that hold every word typed. A next-release entry shows only while the switch is on. Without scripts the box isn't shown.
- Each feature area has its own page under Features (`/features/unit-frames/`, `areaPages()` in `pages-main.mjs`), with the same module cards as Features, open. Features links each one from its area's section, and they're in the sitemap. The areas are `AREAS` in `scripts/lib/model.mjs`; a module that isn't in one lands under "Other".
- Every English page has a plain Markdown copy beside it (`/install/index.md`), made from the built page's `<main>` by `scripts/lib/markdown.mjs`, and `/llms.txt` lists them for AI tools ([llmstxt.org](https://llmstxt.org/)). `_headers` serves them as Markdown and plain text.

## Languages

English is at the site root. Each other language has a folder with the same paths below it (`/de/settings/`), and its own `404.html`. `locales` in `site.config.json` lists the languages published besides English, by folder code: `de`, `fr`, `es`, `es-mx`, `it`, `pt-br`, `ru`, `ko`, `zh-cn`, `zh-tw`. All ten are listed. The translations are machine drafts, published as they are (Cliff, 2026-10-26): players' feedback corrects them, and the Troubleshooting page asks for it.

- `scripts/lib/i18n-site.mjs` holds the languages and the English site strings (the sidebar, header, footer, buttons, search texts, and the Settings, Commands and Features text around the addon's own); `scripts/lib/i18n-strings-*.mjs` hold the other languages' drafts. Every language has every key, the same placeholders, and one form per plural category of its language (`test/i18n.test.mjs`).
- The addon's own words (option captions, page titles, choices, help lines, module names) come from the addon's `Locales/<locale>.lua` at both refs; a text with no translation shows in English, as in the game.
- Every page is translated. The site's own sentences on each page are written in English in the generators and looked up with `loc.p(english, values)` (or `loc.pn({one, other}, n)` for a count), keyed by the English with `{slot}`s for the values. Each language's translations are in `scripts/lib/i18n-prose/<code>.json` (`{ english: translation }`; a plural gives one form per plural category). A build writes every line it looked up to `.cache/prose.json`, and `node scripts/prose.mjs [code]` lists what a language lacks, what no page uses any more, and what a translation got wrong. A button, switch, message or page name of the addon's inside a sentence is written `{ui:Text}` (as in the Troubleshooting page) and filled from the addon's `Locales/`, so a translation keeps the token and never retypes the addon's words; `test/i18n.test.mjs` fails on one typed by hand. A line with no translation shows in English; `test/i18n.test.mjs` fails on one in a published language. The Feedback form's messages (`src/assets/feedback.js` and the checks in `src/feedback/fields.js`) are translated the same way, through a JSON block the page carries; the Function still answers in English. The licence text and the credits list quote the addon's README and stay English, marked `lang="en"`.
- Every translation keeps `/vg` commands exactly as English types them (`scripts/lib/commands.mjs`, the same rule as the addon's `scripts/i18n.mjs import`), with the same `{slot}`s and tags; `test/i18n.test.mjs` checks every site string, Troubleshooting and Support text and page line.
- Troubleshooting and Support: `scripts/lib/i18n-pages-*.mjs` hold each language's drafts of the hand-written words (`ENGLISH_HELP` in `help-content.mjs`, `SUPPORT_PAGE` in `pages-more.mjs`), as HTML with the same `{fact}`s, `{ui:Name}`s, tags, links and commands as English. A quoted message is never translated there: it is the fact the build reads from the addon, in the page's language once the addon's `Locales/` file translates it, English until then (marked `lang="en"` on a translated page, as the README's sentences always are). Which entries show is decided by the English facts, so every language shows the same ones.
- `SITE_ADDON_DRAFTS=<folder>` lays the addon's unreviewed translation drafts (`<locale>.csv`, as `node scripts/i18n.mjs export` writes them) under its `Locales/` rows, to preview a language with the addon's words filled in: `SITE_ADDON_DRAFTS=/path/to/drafts SITE_LOCALES=all SITE_OUT=/tmp/site npm run build`. Never set it for the live site.
- Each page gets `<html lang>`, a `rel="alternate" hreflang` link for every published language plus `x-default` (English), and a sitemap entry per language. Links inside a language's pages stay in its folder.
- The language select sits at the foot of the sidebar (plain links without JavaScript). Under 900px wide, where the sidebar is a drawer, the header also has a language button (`langMenu()`: a globe and the language's code, such as ES) that opens a list of this page in every language; a pick keeps the section link. The header holds nothing else on a phone, so the brand keeps its name at every width. Once, a reader whose browser asks for a published language is offered it in a small note; the site never redirects. The choice is kept in the browser as `vg-lang`.
- Search works on each page as before; on a translated page it matches the translated and the English words.

## Screenshots

The Screenshots page (`pages-more.mjs`, `screenshotsPage()`) and the images beside modules on Features (`FEATURE_SHOTS` in `pages-main.mjs`) read `scripts/lib/shots-content.mjs`: one entry per file in `src/assets/shots/` with its size, alt text and caption. Every file is a real in-game capture (no mock renders), saved as WebP at most 1600 px wide (with an 800 px copy, `<file>-800w.webp`, for any wider than that, which phones and thumbnails load through `srcset`), and cropped or blurred where another player's name or the game's own "Press F6" help line was in frame. A shot that shows something only the next release has is marked `next: true` and hides with the rest of the next release. The build copies the folder to `dist/assets/shots/`. The Home page's hero is still an illustration, labelled as one; the real default layout sits under it.

## Try page

`/try/` runs the current release's own code in the visitor's browser: the addon's live page from `npm run try` (its `scripts/live-copy.mjs`), with Vanguard's test client and a made-up character, so a visitor can open the options, change the look and press anything before installing. Cliff allowed this beside the real-captures rule above on 2026-12-16, as long as it is labelled as a live copy (the page says the map, icons and font are stand-ins, and the copy's own caption says it is not the game) and is never used as a screenshot.

`npm run build` runs `scripts/live.mjs` between the fetch and the build. It exports the release's files from the addon clone to `.cache/live/<commit>/src`, installs the addon's packages there (`npm ci --ignore-scripts`), runs `node scripts/live-copy.mjs --out ../out`, and keeps `out/` for later builds of the same release. The build copies it to `dist/try/live/` (`_headers` lets only this site frame it, keeps it out of search engines and has browsers check back for a newer copy) and writes the Try page, with its download size, in every language. The copy is always the current release, never `sourceRef`. A release made before the addon had `scripts/live-copy.mjs` has no copy: the build says so, and leaves off the Try page and the Screenshots line that links it. The page (`src/assets/try.js`) loads the copy into its frame only when the reader presses Start, and keeps the address on the scene picked in it, so `/try/#vanguard-keep` opens that scene.

## Fonts

The site serves the addon's own Fira Sans Condensed fonts. Each `@font-face` in `src/assets/site.css` lists the WOFF2 file first and the addon's TTF as the fallback, with `font-display: swap`. The WOFF2 files are committed in `src/fonts/`: `npm run fonts` (`scripts/fonts.mjs`) makes them from the TTFs at the current release with [wawoff2](https://www.npmjs.com/package/wawoff2) (Google's WOFF2 encoder as WebAssembly, so the output is the same on every OS). The build copies them into `dist/fonts/` next to the TTFs, and fails if one is missing. Run `npm run fonts` again if the addon's fonts change, and commit the result.

## Page look

Every page shares the Home page's Slate & Brass pieces, from `scripts/lib/html.mjs` and `src/assets/site.css`: `ornament()` (the brass divider), `heroFrame()` (the brass frame with corner pieces) and `pageHero()`, which opens every page but Home with its h1 and a one-line lede in a slim framed band with the hero's sky. Showcase cards (the Home highlights and tiles, the CurseForge box) carry the brass edge, glow and corner diamonds; plain cards keep the brass-tinted edge only. Section headings (`h2`) carry a brass diamond and rule.

The structure is built for one screen. `layout()` puts the grouped sidebar (`NAV[].group`, drawer behind the Menu button under 900px) beside `<main>` on every page, Home included; it's the only nav. Under the band, `glance()` is the strip of facts, and `disclosure()` makes each section a native `<details>` whose summary is the heading (its id stays on the `h2`/`h3`, so every deep link still works: `site.js` opens the folded sections around the link's target). A section that should start open says so with `open data-open` (on phones it starts folded too, unless it's `open: "always"`, as the steps and pictures of the content pages are). From 560px wide, `site.js` puts an Expand all / Collapse all button in the corner of an inner page's title block when the page has two or more folded sections, and it opens every section while the page prints. Lists of sections sit two across in a `.dis-grid`; an open one takes the full width. Features folds by area, then by module, with the same search as Settings over the module cards; Settings folds by options page; Commands keeps one table and folds its row groups by module; the FAQ folds by section, then by question. `npm run shots` checks that every reference page fits one screen as it opens, at 1280x800 and 390x844, leaving out the height of the launch-day notice when one is set (it shows for a week at a time, and the pages aren't squeezed for it). Home, Install, Getting started and Screenshots are content pages and show their content open instead (Cliff, 2026-10-28), and Feedback's form is the page (`OPEN_PAGES` in `scripts/shots.mjs`).

The site never links to the GitHub repo from player-facing pages, and it offers no download.

## The crest

Vanguard's crest is the painted shield (a navy field, a brass rim, a large gold V) that the addon shows as its icon. The site ships it as rasters in `src/assets/brand/`, which `scripts/lib/brand.mjs` reads: `crest.webp` (198 x 255) is the header mark beside the brand name and the crest above the Home title (`crestImg()`), and the build writes `assets/favicon.svg` (`faviconSvg()`) by wrapping the same picture in an SVG. The other rasters are copied to `assets/`: `og-image.png` (1200 x 630, the Open Graph card every page names), `apple-touch-icon.png` (180 px) and `favicon-32.png`; `github-social-preview.png` (1280 x 640) is for the GitHub repos' Settings → Social preview and is not served, and `vanguard-crest.png` is the press picture. `layout()` also gives every real page a canonical link and Open Graph and Twitter card tags (`socialTags()`), so a link pasted in Discord or a forum unfurls with the crest. Each page's `<title>` and meta description for search come from the `SEO` table in `scripts/lib/html.mjs` (the page's own h1 stays as written); Home also carries `SoftwareApplication` and `WebSite` JSON-LD (`homeJsonLd()`), with no rating or review and no download URL until the CurseForge listing is live.

## Deploying

The site is published to the Cloudflare Pages project `vanguard-ui`, at `https://vanguardui.com` (its custom domain) and `https://vanguard-ui.pages.dev`. Two ways:

- **From GitHub (the usual way):** every merge to `main` that passes the check deploys (the `check` workflow calls `deploy`). It needs two repository secrets (Settings → Secrets and variables → Actions): `CLOUDFLARE_API_TOKEN` (a Cloudflare API token with the **Cloudflare Pages: Edit** permission) and `CLOUDFLARE_ACCOUNT_ID` (dashboard → Workers & Pages, right-hand column). To redeploy the same commit, Actions → **deploy** → **Run workflow**: that runs the full check first. Either way it creates the Pages project the first time and uploads `dist/` with the feedback Function.
- **If the addon repo ever goes private again (it is public now, so none of this is needed today):** the build clones it through `gh`, which the run's own token can't do then. Add a third secret, `ADDON_READ_TOKEN`: a fine-grained personal access token with read-only *Contents* on `wow-vanguard-ui`. The `check` and `deploy` workflows use it when it is set and the run's token otherwise.
- **From your machine:** `npm run check`, then `npm run deploy` (Wrangler asks you to sign in to Cloudflare the first time, and offers to create the project).

The site works without the feedback form's bindings; until they're set (see Feedback form → Bindings), the form says reports can't be sent from the page right now.

## Feedback form

`/feedback/` has a form (with a preview step) that sends a bug report, a feature request or Test mode results to a Cloudflare Pages Function, `POST /api/feedback` (`functions/api/feedback.js`, with the code in `functions/_lib/`). The Function checks the report, runs Cloudflare Turnstile, applies the rate caps, and files it as an issue in the maintainers' private repository (or comments on the open issue for the same error). The player gets a short reference like `VG-AB12CD`, never a link or the repository's name. `dist/_routes.json` sends only `/api/*` to the Function.

The page and the Function share `src/feedback/` (checks, sanitizing, `/vg report` parsing, the error fingerprint and the issue text). The build copies it to `dist/assets/feedback/`, so the preview is exactly what's filed.

The form can also be filled from the game. `/vg feedback` (addon `Core/Feedback.lua`) asks the form's questions in game, with the same limits and words as `src/feedback/fields.js`, and shows one block to copy: `### Vanguard feedback v1 ###`, `kind:`, `title:` (and a feature's `area:`, a module key or one of `FALLBACK_AREAS`), each text under a `--- name ---` line, for a bug the `/vg report` block under `--- report ---`, then `### end feedback ###`. Pasted into the form's **From the game** box (or a bug's block into the report box), `src/feedback/fill.js` reads it and `assets/feedback.js` fills the fields; nothing is sent until the player previews and sends as before. The paste box has no name, so it is never part of a request.

Test mode results are the third kind, offered only where a source has the addon's Test mode (`Core/TestMode.lua`, tagged Next release while only `sourceRef` has it). The addon's **Copy my results** (Feedback → Test mode) gives a block that starts `### Vanguard test mode v1 ###`; pasted into the **From the game** box or the report box it picks the kind, fills the **results** box and, when the summary is empty, names the build in it. `src/feedback/testmode.js` reads the block by its shapes only (the build line, step lines, readings and self-test lines, each capped), the issue sums it up (build, client, steps seen, the steps whose check came out wrong, in a fence) and folds the whole block away, and it is never matched to an open bug. `node scripts/test-tally.mjs --repo <owner/name>` (or `FEEDBACK_REPO`) reads those issues through `gh api` and counts, per build, how many reports saw each step and how many saw a problem. That tally is other players' play: it never goes in the addon's `docs/smoke-results.json`, the release gate, which records Cliff's own; it skips issues closed as not planned (spam, junk). Run the feedback setup workflow once after this deploys, so the `test-mode` label exists in the feedback repository.

### Bindings

The **feedback setup** workflow (Actions tab → feedback setup → Run workflow) sets all of them, then deploys and checks that the form takes reports. The comment at the top of `.github/workflows/feedback-setup.yml` lists what it needs first: two more permissions on the Cloudflare token (Workers KV Storage → Edit and Turnstile Sites → Edit, next to Cloudflare Pages → Edit; it needs nothing else), a fine-grained GitHub token, and the repository to file into. It covers `vanguardui.com` (and its subdomains) and `vanguard-ui.pages.dev`; run it again with any other hostname the site gets in its box, since the Turnstile widget only passes on the hostnames it lists.

By hand instead, set these on the Pages project (Settings → Variables and Secrets, and Bindings), not in a file in the repo:

| Name | Kind | What |
|---|---|---|
| `GITHUB_TOKEN` | secret | Fine-grained token: only the feedback repository, Issues read and write. Not a personal `gh` token. |
| `TURNSTILE_SECRET` | secret | The Turnstile widget's secret key |
| `RL_SALT` | secret | A long random string for the hashed rate-cap keys |
| `TURNSTILE_SITEKEY` | variable | The Turnstile widget's sitekey (the page gets it from `GET /api/feedback`) |
| `FEEDBACK_REPO` | variable | `owner/name` of the repository issues go to |
| `FEEDBACK_KV` | KV namespace | Rate caps, fingerprint → issue, and contact details (90 days) |
| `GITHUB_API_URL` | local only | Points the Function at the local stub. Leave it unset on Cloudflare. |

Until they're all set, `GET /api/feedback` says it isn't accepting, and the page shows "Reports can't be sent from this page right now". The rest of the page (the steps and copyable templates) still works. The Function also refuses Turnstile's test keys and a `GITHUB_API_URL` stub anywhere but localhost.

### Running it locally

`npm run shots` walks the form on its own (errors, feature fields, preview, confirmation, a repeat of the same bug): it answers the page's `/api/feedback` calls in-process with the real Function code, the GitHub stub, an in-memory KV and a Turnstile stand-in (`scripts/lib/feedback-mock.mjs`), so it needs no Wrangler and no network.

To try the real thing with `wrangler pages dev`: nothing is sent to GitHub: reports go to an in-memory stub on your machine. Turnstile uses Cloudflare's public test keys, which always pass. Wrangler 4 needs Node 22 or newer.

```sh
npm run build
cp .dev.vars.example .dev.vars   # test keys and the stub address; .dev.vars is gitignored
npm run stub:github              # terminal 1: the GitHub stand-in (lists what it got at http://127.0.0.1:8789/_stub/issues)
npm run dev                      # terminal 2: http://localhost:8788/feedback/ (local KV for FEEDBACK_KV)
SHOTS_BASE=http://localhost:8788 npm run shots   # optional: the form walk-through against this server (3 reports to the stub)
```

### What gets filed

- Labels: `bug` + `from-site`, `feature-request` + `from-site`, or `test-mode` + `from-site`.
- Every free-text field and the pasted report go in fenced code blocks, each fence longer than any run of backticks inside, so nothing a player types can add headings, tables, quotes, lists, rules, HTML or mentions, or close its block early. Inside a fence HTML shows as typed, so nothing there is stripped (text like `a<b and c>d` stays as written). Titles keep `<`, `>` and `&` as typed (GitHub shows titles as plain text) but have `@mentions` and `#123` broken and text-reordering characters dropped. One-line values in the body, such as the environment table, also have HTML stripped, inline markdown escaped, and bare URLs broken with a zero-width space so they don't autolink.
- Every report has its own reference (`Reference: VG-…` and a hidden `<!-- fui-ref VG-… -->`; reports sent before the rename have `FUI-…` references, which still work). A repeat of an open bug becomes a comment carrying the repeat reporter's own reference; the player gets that reference back, never the first reporter's.
- Bugs with a caught error carry a fingerprint (`fp:` + 8 hex characters from the first error and its top stack line, with line numbers, addresses and counts removed). A second report of the same open bug becomes a comment on it.
- Contact details (only when the player ticks the box) are kept in `FEEDBACK_KV` for 90 days, never in the issue. No IP address is stored: the rate cap keys are `sha256(IP + RL_SALT + date)`, kept for 2 hours.
- Caps: 5 sends in any rolling hour per player, and 60 new issues per UTC day in all (see Rate caps).
- No uploads in v1: a request with a screenshot or file field is refused.

### Removal requests (maintainers)

A player asks for removal by sending a report titled "Remove VG-…" with their reference. References are shown only to the player who sent the report, and each report has its own, so:

1. Search the repository's issues and comments for the reference (for example `"VG-AB12CD"`, which matches the visible `Reference:` line).
2. If it is in an **issue body**, that issue is the player's own report: delete the issue (if other players' comments are on it, delete or edit the body instead and keep their comments).
3. If it is in a **comment**, delete only that comment; the issue and the other reports on it stay.
4. Then delete the removal request issue too, and any `contact:<reference>:…` key in `FEEDBACK_KV`.

### Rate caps

Workers KV has no atomic increment, so the caps don't use counters. Each send that passes Turnstile **writes its own slot key first** (`rl:p:<sha256(IP + RL_SALT + UTC date)>:<time>:<random>`, kept 2 hours), then **lists** the player's slots from the last hour (today's and yesterday's key, so midnight doesn't reset it) and goes ahead only if fewer than 5 are as old as its own or older. Otherwise it deletes its slot and answers 429 with `retry-after` (when the oldest send in the way turns an hour old). The day cap works the same way with `rl:d:<date>:…` slots, one per new issue. A send that fails, and the day slot of a repeat that became a comment, are given back. Turnstile is checked before any of this, so a request without a valid token never writes to KV.

This makes a fixed-hour reset and simple read-then-write races go away, but KV can't make it exact:

- KV is eventually consistent. Writes are usually visible at once in the location that made them, but `list` results can lag (up to about a minute), and other locations can take longer. Requests that don't see each other's slots can all get through, so a burst spread across Cloudflare locations, or faster than KV shows writes, can still go over the cap.
- Ties and clock differences between Cloudflare machines can make it refuse a send that could have gone through (it errs on the side of refusing).
- Each send that passes Turnstile costs 2 writes (a player slot and a day slot) and 3 lists (today's player key, yesterday's player key, and the day key), plus a delete for each slot given back, and the usual `fp:`/`contact:` writes. That counts against KV's daily limits.

For an exact cap, a future change could keep the counters in a Durable Object (one per player key, and one for the day), which handles requests one at a time, or rely on Turnstile as the main gate (for example a stricter widget mode or pre-clearance) with KV only as a backstop. Neither is built.

## CurseForge

Installing is through CurseForge or Wago. `CURSEFORGE_URL` and `WAGO_URL` in `scripts/lib/html.mjs` hold the listing URLs, and every call to action (Home, Install, the footer) links to both. If either is set back to `null`, that store renders as a styled, non-link "Coming soon" badge and the tests switch to checking for the badge.

To move the site to a newer addon commit, update `sourceRef` and run `npm run check`. When a new release is published, `latest` picks it up on the next build.

## Supporting Vanguard

`SUPPORT` in `scripts/lib/html.mjs` lists the ways to support development: currently only Ko-fi (a one-off tip). A link stays off the site until its `url` is set to an `https://` address; to add another, give it an entry with a `url` of `null` until it's ready. Once one is, the sidebar gets a Support button (to the Support page) above its page list and the Credits page gets a Support section naming only the links that are set; the footer leaves support to the sidebar. Set the URLs, run `npm run check`, and the tests switch to checking for the links. Donation links stay on the website and never in the addon.

`DISCORD_URL` in `scripts/lib/html.mjs` holds the Vanguard Discord invite. While it is set, every page's sidebar has a Discord button above its page list, next to the Support button (`navCommunity()`; on a phone they are in the Menu drawer), and the footer links it next to the stores; set it to `null` and both go away.

The footer stays at two lines: a one-sentence note on who makes Vanguard, then the links line (`footerLinks()`): current release · CurseForge · Wago · Discord · X · copyright.

## Tests

`npm test` (`test/site.test.mjs`) re-reads the Lua with its own, separate extraction. It fails if any slash command, help line, module or options page is missing from the generated site. It also checks:

- that no `.zip` is shipped in `dist/` and nothing links to a download (no `download` links, no `/download/` paths, no checksums)
- that Home and Install have the CurseForge call to action (a non-link "Coming soon" badge only while `CURSEFORGE_URL` is `null`)
- that the home page's decoration is `aria-hidden` and its UI mock is labeled as an illustration
- one `h1` per page and no duplicate ids
- that the skip link is the first focusable element and targets `<main id="main">`, and that every inner page opens with the shared page hero
- that every page, Home included, has the grouped sidebar with every page and no other nav (the header links only the brand besides the language button's copies of the page, the sidebar's community row only Discord and the Support page, the footer no pages), that nothing is tagged "In vX", that every page hiding next-release parts has the switch that shows them, and that folded sections start closed unless marked open by default (Features and Settings start fully folded)
- that each `@font-face` lists WOFF2 first and the TTF second, keeps `font-display: swap`, and that `dist/fonts/` ships the committed WOFF2 files
- that every internal link and anchor resolves
- that nothing in `dist/` links to github.com
- that the support links render only once a `SUPPORT` URL is set (https only), through the sidebar's Support button and on Credits, never in the footer

CI (`.github/workflows/check.yml`) runs `npm run check` on every pull request (the check `main` requires to merge) and on every push to `main` (which then deploys), and weekly, when it also runs `npm run shots` in the runner's Chrome and uploads the screenshots. A red weekly run (or a hand-started one on `main`) opens an issue labelled `ci-failure`; the next green one closes it. A hand-started run on another branch runs the checks and reports nothing. New test files under `test/` are picked up by name (`test/*.test.mjs`).

`test/i18n.test.mjs` builds the site with every language into a temporary folder and checks each page's `lang`, `hreflang`, canonical link and sitemap entry, the switcher and the header's language button, that no English is left in a language's sidebar, header, footer or translated pages, that links stay in the language's folder, and that the addon's translations reach Settings and Commands with English as the fallback. With languages published, `npm run shots` also checks each one: one screen, no sideways scroll, the search's words, the select, the header's language button at 390px and the offer.

`test/feedback.test.mjs` covers the feedback form: sanitizing, the parser (with real `/vg status` and `/vg errors` output in `test/fixtures/`), fingerprints, the issue text and checks, hostile markdown in every free-text field, and the Function's paths (create, duplicate → comment with its own reference, spam, Turnstile, rate caps including 10 sends at once, the turn of the hour and midnight, missing settings) against a mock GitHub and an in-memory KV (`scripts/lib/memory-kv.mjs`). It never calls GitHub.

## License

Copyright (c) 2026 Cliff Hearthvale. All rights reserved; see `LICENSE`. The bundled fonts are under the SIL Open Font License 1.1 (`dist/fonts/OFL.txt`). Every page's footer says "© 2026 Cliff Hearthvale. All rights reserved." (`COPYRIGHT` in `scripts/lib/html.mjs`; Cliff Hearthvale is Cliff's in-game name, and the build writes it wherever the addon's own text names Cliff any other way: `OLD_AUTHORS` in `scripts/build.mjs`). The Credits page shows the current release's own license, read from its `LICENSE` and README (v0.4.0 and earlier were MIT).
