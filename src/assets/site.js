// Vanguard site: the sidebar drawer, the "show what's coming" switch, list
// filtering (Commands, Settings), collapsed sections, copy buttons and the
// language switchers.
// Everything is in the HTML already; without JS every section and the full
// lists still show.
(function () {
  "use strict";

  var PREF = "vg-show-next";
  var searches = [];
  var small = window.matchMedia ? window.matchMedia("(max-width: 559px)") : { matches: false };

  // The page's own words when it isn't in English: the JSON the build writes
  // into #vg-strings (scripts/lib/i18n-site.mjs). An English page has none.
  function readStrings() {
    var el = document.getElementById("vg-strings");
    try { return el ? JSON.parse(el.textContent) : {}; } catch (e) { return {}; }
  }
  var STRINGS = readStrings();
  var plurals = window.Intl && Intl.PluralRules ? new Intl.PluralRules(document.documentElement.lang || "en") : null;

  // One of the page's strings (the English fallback when it has none), with each {name} filled in.
  function say(key, english, values) {
    var text = STRINGS[key] || english;
    return text.replace(/\{(\w+)\}/g, function (all, name) { return values && values[name] !== undefined ? String(values[name]) : all; });
  }

  // Whether a section marked open by default should be open now: on a phone
  // every section starts folded, so the page fits the screen, except the
  // steps and pictures of a content page (data-stay-open).
  function openByDefault(el) {
    return el.hasAttribute("data-open") && (!small.matches || el.hasAttribute("data-stay-open"));
  }
  function foldForSmall() {
    if (!small.matches) return;
    var open = document.querySelectorAll("main details[data-open]:not([data-stay-open])");
    for (var i = 0; i < open.length; i++) open[i].open = false;
  }

  // Text as the search compares it: lowercase, with accents and composed forms
  // taken apart, so "reinitialiser" finds "Réinitialiser" however either is typed.
  function fold(text) {
    var plain = String(text);
    if (plain.normalize) plain = plain.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return plain.toLowerCase();
  }

  // Folded text of an element's search data.
  function hay(el) {
    return fold(el.getAttribute("data-search") || el.textContent || "");
  }

  // Reads one search form: <div class="search" data-target="#list" data-items=".item">.
  function searchState(box) {
    var list = document.querySelector(box.getAttribute("data-target"));
    var itemSel = box.getAttribute("data-items");
    return {
      box: box, list: list, itemSel: itemSel, groupSel: box.getAttribute("data-groups"),
      input: box.querySelector("input[type=search]"), count: box.querySelector(".count"),
      filters: box.querySelectorAll("input[type=checkbox][data-filter]"),
      items: list ? list.querySelectorAll(itemSel) : []
    };
  }

  // Whether an item passes the version boxes (an unticked box hides its data-avail).
  function allowed(filters, el) {
    for (var i = 0; i < filters.length; i++) {
      var f = filters[i];
      if (!f.checked && el.getAttribute("data-avail") === f.getAttribute("data-filter")) return false;
    }
    return true;
  }

  // Shows the items that pass the boxes and hold every word; returns how many
  // real entries (data-count: not headings or notes) are shown.
  function filterItems(s, words) {
    var shown = 0;
    for (var i = 0; i < s.items.length; i++) {
      var text = hay(s.items[i]);
      var ok = allowed(s.filters, s.items[i]) && words.every(function (w) { return text.indexOf(w) >= 0; });
      s.items[i].hidden = !ok;
      if (ok && s.items[i].hasAttribute("data-count")) shown++;
    }
    return shown;
  }

  // True when one of the entries is shown (not hidden, and not a heading row).
  function anyShown(entries) {
    for (var i = 0; i < entries.length; i++) if (!entries[i].hidden && !entries[i].classList.contains("h")) return true;
    return false;
  }

  // Hides each group (a settings page, a command group) with no visible entry
  // left. While words are typed, groups with a match open so it can be seen;
  // when the box is emptied they go back to how they started. A change with the
  // box already empty (a version switch) leaves the groups the reader opened.
  function hideEmptyGroups(s, searching) {
    var groups = s.list.querySelectorAll(s.groupSel);
    var untouched = s.searching === false && !searching;
    for (var g = 0; g < groups.length; g++) {
      var has = anyShown(groups[g].querySelectorAll(s.itemSel));
      groups[g].hidden = !has;
      if (!untouched) setOpen(groups[g], searching ? has : openByDefault(groups[g]));
    }
  }

  // Opens or closes a collapsed group: a <details>, or a table row group with a button.
  function setOpen(group, open) {
    if (group.tagName === "DETAILS") { group.open = open; return; }
    var btn = group.querySelector("button[aria-expanded]");
    group.classList.toggle("collapsed", !open);
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  // True when any version box the reader can see is unticked (a phone hides them on some pages, so the
  // no-match message must not tell it to tick them).
  function anyUnticked(filters) {
    for (var i = 0; i < filters.length; i++) if (!filters[i].checked && filters[i].getClientRects().length > 0) return true;
    return false;
  }

  // The counter line: "1 setting shown", "12 settings shown". Another language
  // has one form per plural category of its own.
  function countText(box, shown) {
    var one = box.getAttribute("data-noun-one") || "item";
    var many = box.getAttribute("data-noun") || "items";
    var forms = STRINGS["count." + many];
    if (!forms) return shown + " " + (shown === 1 ? one : many) + " shown";
    var form = forms[plurals ? plurals.select(shown) : "other"] || forms.other;
    return form.replace("{n}", String(shown));
  }

  // Makes the message shown under the list when nothing matches (hidden until then).
  function makeEmpty(list) {
    var empty = document.createElement("div");
    empty.className = "notice search-empty";
    empty.hidden = true;
    empty.innerHTML = '<p></p><button class="search-clear" type="button"></button>';
    empty.querySelector("button").textContent = say("clear", "Clear search");
    list.parentNode.insertBefore(empty, list.nextSibling);
    return empty;
  }

  // Fills in or hides the no-match message: what was searched, and what to try.
  function showEmpty(s, shown, query) {
    s.empty.hidden = shown > 0;
    if (shown > 0) return;
    var noun = s.box.getAttribute("data-noun") || "items";
    var what = query ? say("noMatch", "No {noun} match \u201c{q}\u201d.", { noun: noun, q: query }) : say("noneShown", "No {noun} to show.", { noun: noun });
    var boxes = anyUnticked(s.filters);
    var hint = query
      ? (boxes ? say("spellingOrBoxes", "Check the spelling, or tick the Show boxes above.") : say("spellingOrFewer", "Check the spelling, or try fewer words."))
      : (boxes ? say("tickBoxes", "Tick the Show boxes above.") : "");
    // Chinese puts no space after a full stop.
    s.empty.querySelector("p").textContent = what + (hint ? (/[\u3002\uff01\uff1f]$/.test(what) ? "" : " ") + hint : "");
  }

  // Filters the list by the search words and boxes, then updates the counter and the no-match message.
  function apply(s) {
    var query = s.input.value.trim();
    var shown = filterItems(s, fold(query).split(/\s+/).filter(Boolean));
    if (s.groupSel) hideEmptyGroups(s, query !== "");
    s.searching = query !== "";
    if (s.count) s.count.textContent = countText(s.box, shown);
    showEmpty(s, shown || anyShown(s.items) ? 1 : 0, query);
  }

  // Wires one search form to its list, with a Clear search button in its no-match message.
  function wireSearch(box) {
    var s = searchState(box);
    if (!s.input || !s.list) return;
    s.empty = makeEmpty(s.list);
    var run = function () { apply(s); };
    s.input.addEventListener("input", run);
    for (var i = 0; i < s.filters.length; i++) s.filters[i].addEventListener("change", run);
    s.empty.querySelector("button").addEventListener("click", function () { s.input.value = ""; run(); s.input.focus(); });
    searches.push(s);
    run();
  }

  // The "show what's coming in the next release" switch: one choice for the
  // whole site, kept in the browser. It drives the sidebar switch, the version
  // box in each search form, and everything marked data-avail="next".
  function prefOn() {
    try { return localStorage.getItem(PREF) === "1"; } catch (e) { return false; }
  }
  function prefBoxes() {
    return document.querySelectorAll('input[data-pref="next"], input[data-filter="next"]');
  }
  function setPref(on) {
    try { localStorage.setItem(PREF, on ? "1" : "0"); } catch (e) { /* kept for this page only */ }
    document.documentElement.classList.toggle("show-next", on);
    var boxes = prefBoxes();
    for (var i = 0; i < boxes.length; i++) boxes[i].checked = on;
    for (var j = 0; j < searches.length; j++) apply(searches[j]);
  }
  function wirePref() {
    var on = prefOn();
    document.documentElement.classList.toggle("show-next", on);
    var boxes = prefBoxes();
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].checked = on;
      boxes[i].addEventListener("change", function (e) { setPref(e.target.checked); });
    }
  }

  // Opens every collapsed section around the element a link points to, so a
  // deep link (/settings/#general, /features/#raid-frames) lands on it.
  function openForHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var el;
    try { el = document.getElementById(decodeURIComponent(id)); } catch (e) { el = null; }
    if (!el) return;
    for (var d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    var group = el.closest("tbody");
    if (group && group.classList.contains("collapsed")) setOpen(group, true);
    var inner = el.querySelector && el.querySelector("details");
    if (inner && el.matches(".mod, .help-entry")) inner.open = true;
    el.scrollIntoView({ block: "start" });
  }

  // The folded sections of the page (nested ones too), for Expand all and printing.
  function sections() {
    return document.querySelectorAll("main details.disclosure");
  }

  // Expand all / Collapse all, in the corner of an inner page's title block, on
  // pages with two or more folded sections. It reads "Collapse all" once every
  // section is open, however they got there.
  function wireExpandAll() {
    var hero = document.querySelector("main .page-hero");
    var all = sections();
    if (!hero || all.length < 2) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "expand-all";
    var seen = function (d) { return d.getClientRects().length > 0; };
    var allOpen = function () { for (var i = 0; i < all.length; i++) if (seen(all[i]) && !all[i].open) return false; return true; };
    var label = function () { btn.textContent = allOpen() ? say("collapse", "Collapse all") : say("expand", "Expand all"); };
    btn.addEventListener("click", function () {
      var open = !allOpen();
      for (var i = 0; i < all.length; i++) if (seen(all[i])) all[i].open = open;
      label();
    });
    for (var i = 0; i < all.length; i++) all[i].addEventListener("toggle", label);
    label();
    hero.appendChild(btn);
  }

  // Printing shows every folded section, then puts them back as they were.
  function wirePrint() {
    var was = [];
    window.addEventListener("beforeprint", function () {
      var all = sections();
      was = [];
      for (var i = 0; i < all.length; i++) { was.push(all[i].open); all[i].open = true; }
    });
    window.addEventListener("afterprint", function () {
      var all = sections();
      for (var i = 0; i < all.length && i < was.length; i++) all[i].open = was[i];
    });
  }

  // The buttons that open and close a group of table rows (Commands).
  function wireGroups() {
    var btns = document.querySelectorAll("tbody button[aria-expanded]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (e) {
        var group = e.currentTarget.closest("tbody");
        setOpen(group, group.classList.contains("collapsed"));
      });
    }
  }

  // The hidden status line that says "Copied" to a screen reader (the button's
  // own name stays "Copy ..."). Made once, when the page has a copy button.
  var copyStatus = null;
  function announce(text) {
    if (!copyStatus) {
      copyStatus = document.createElement("span");
      copyStatus.className = "sr-only";
      copyStatus.setAttribute("role", "status");
      document.body.appendChild(copyStatus);
    }
    copyStatus.textContent = text;
  }

  // Says "Copied" on the button for a moment, then puts its first label back
  // (a second click in that time restarts the wait, and never keeps "Copied").
  function showCopied(btn) {
    if (!btn.hasAttribute("data-label")) btn.setAttribute("data-label", btn.textContent);
    clearTimeout(btn.copyTimer);
    btn.textContent = say("copied", "Copied");
    announce(btn.textContent);
    btn.copyTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute("data-label");
      announce("");
    }, 1500);
  }

  // Copies text and says so on the button, but only when the copy worked.
  function copyText(btn) {
    var text = btn.getAttribute("data-copy");
    var src = btn.getAttribute("data-copy-from");
    if (src) {
      var el = document.querySelector(src);
      text = el ? el.textContent : "";
    }
    var done = function (ok) { if (ok) showCopied(btn); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else {
      done(fallback(text));
    }
  }

  // Copy for older browsers and plain-http previews; true when the browser did it.
  function fallback(text) {
    var ta = document.createElement("textarea");
    var ok = false;
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { /* nothing else to try */ }
    document.body.removeChild(ta);
    return ok;
  }

  // What sits behind the open drawer: Tab and screen readers skip it. The Menu
  // button stays live so the drawer can be closed from the keyboard.
  var BEHIND_DRAWER = ".skip, .site-notice, .shell > main, .site-footer, .site-header .brand, .site-header .lang-menu";
  function setBehindDrawer(inert) {
    var parts = document.querySelectorAll(BEHIND_DRAWER);
    for (var i = 0; i < parts.length; i++) parts[i].inert = inert;
  }

  // The Menu button: opens the nav as a drawer on narrow screens, with a
  // backdrop; Escape, the backdrop, the drawer's Close button or the Menu button close it.
  function wireNav() {
    var btn = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    var backdrop = null;
    var open = function (on) {
      nav.classList.toggle("open", on);
      document.documentElement.classList.toggle("nav-open", on);
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      setBehindDrawer(on);
      if (on && !backdrop) {
        backdrop = document.createElement("div");
        backdrop.className = "nav-backdrop";
        backdrop.addEventListener("click", function () { open(false); btn.focus(); });
        nav.parentNode.insertBefore(backdrop, nav);
      }
      if (backdrop) backdrop.hidden = !on;
      if (on) { var first = nav.querySelector("button, input, a"); if (first) first.focus(); }
    };
    btn.addEventListener("click", function () { open(!nav.classList.contains("open")); });
    var close = nav.querySelector(".nav-close");
    if (close) close.addEventListener("click", function () { open(false); btn.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { open(false); btn.focus(); }
    });
    if (window.matchMedia) {
      window.matchMedia("(min-width: 900px)").addEventListener("change", function (e) { if (e.matches) open(false); });
    }
  }

  // The language a reader picked (or turned down an offer of), kept in the browser.
  var LANG = "vg-lang";
  function remember(lang) {
    try { localStorage.setItem(LANG, lang); } catch (e) { /* kept for this page only */ }
  }
  function remembered() {
    try { return localStorage.getItem(LANG); } catch (e) { return null; }
  }

  // The switcher's option for one language the browser asks for: the same
  // language and region, else the same language ("pt-PT" gets Brazilian
  // Portuguese); Chinese for Taiwan, Hong Kong, Macau or zh-Hant is Traditional;
  // Spanish from any region but Spain (es-419, es-AR, es-CO...) is Latin American.
  function optionFor(sel, want) {
    var w = String(want).toLowerCase();
    if (/^zh-(hant|tw|hk|mo)/.test(w)) w = "zh-tw";
    else if (/^zh/.test(w)) w = "zh-cn";
    else if (/^es-/.test(w) && w !== "es-es") w = "es-mx";
    var same = null;
    for (var i = 0; i < sel.options.length; i++) {
      var lang = sel.options[i].lang.toLowerCase();
      if (lang === w) return sel.options[i];
      if (!same && lang.split("-")[0] === w.split("-")[0]) same = sel.options[i];
    }
    return same;
  }

  // The option for the browser's first language the site has, or null.
  function browserOption(sel) {
    var wants = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < wants.length; i++) {
      var opt = optionFor(sel, wants[i]);
      if (opt) return opt;
    }
    return null;
  }

  // Once, a small note in the reader's own language offering this page in it.
  // It never redirects; following it or turning it down is remembered.
  function offerLang(sel) {
    if (remembered()) return;
    var opt = browserOption(sel);
    if (!opt || opt.selected) return;
    var box = document.createElement("div");
    box.className = "lang-offer";
    box.lang = opt.lang;
    var link = document.createElement("a");
    link.href = opt.value + location.hash;
    link.textContent = opt.getAttribute("data-offer");
    link.addEventListener("click", function () { remember(opt.lang); link.href = opt.value + location.hash; });
    var no = document.createElement("button");
    no.type = "button";
    no.textContent = opt.getAttribute("data-dismiss");
    no.addEventListener("click", function () { remember(document.documentElement.lang); box.remove(); });
    box.appendChild(link);
    box.appendChild(no);
    document.body.appendChild(box);
  }

  // Back or Forward can show this page again with the select still on the language
  // that was picked; it goes back to this page's own language, so picking that one
  // again is a change.
  function resetLangSelect(sel) {
    window.addEventListener("pageshow", function () {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].defaultSelected) sel.selectedIndex = i;
      }
    });
  }

  // The language select at the sidebar's foot: picking one opens this page in it.
  function wireLang() {
    var sel = document.querySelector("select[data-lang-switch]");
    if (!sel) return;
    resetLangSelect(sel);
    sel.addEventListener("change", function () {
      var opt = sel.options[sel.selectedIndex];
      remember(opt.lang);
      location.href = opt.value + location.hash;
    });
    offerLang(sel);
  }

  // The header's language button: a pick is remembered and keeps the section link; a tap
  // outside the list or Escape closes it.
  function wireLangMenu() {
    var menu = document.querySelector("details[data-lang-menu]");
    if (!menu) return;
    menu.querySelectorAll("a[lang]").forEach(function (a) {
      var page = a.getAttribute("href");
      a.addEventListener("click", function () { remember(a.lang); a.href = page + location.hash; });
    });
    document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    });
  }

  // The sidebar's colour picker: a swatch sets the site's accent (each swatch carries the colour as
  // the site can use it for text) and the browser remembers it for every page; Vanguard's own brass,
  // the first swatch, forgets it. A tap outside the panel or Escape closes it.
  function wireAccent() {
    var pick = document.querySelector("details[data-accent-pick]");
    if (!pick) return;
    var root = document.documentElement;
    var swatches = pick.querySelectorAll(".acc-sw");
    var mark = function (hex) {
      swatches.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-accent").toLowerCase() === hex ? "true" : "false"); });
    };
    var saved = null;
    try { saved = localStorage.getItem("vg-accent"); } catch (e) {}
    mark(saved ? saved.toLowerCase() : swatches[0].getAttribute("data-accent").toLowerCase());
    swatches.forEach(function (b, i) {
      b.addEventListener("click", function () {
        var hex = b.getAttribute("data-accent").toLowerCase();
        try { if (i === 0) localStorage.removeItem("vg-accent"); else localStorage.setItem("vg-accent", hex); } catch (e) {}
        if (i === 0) root.style.removeProperty("--accent"); else root.style.setProperty("--accent", hex);
        mark(hex);
      });
    });
    document.addEventListener("click", function (e) { if (pick.open && !pick.contains(e.target)) pick.open = false; });
    // Escape inside the picker closes only the picker, not the Menu drawer around it on a phone.
    pick.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pick.open) { e.stopPropagation(); pick.open = false; pick.querySelector("summary").focus(); }
    });
  }

  // The Home role picker: one role's panel at a time, picked with its button (the first to start).
  // Without scripts every panel shows.
  function wireRoles() {
    var box = document.querySelector("[data-roles]");
    if (!box) return;
    var tabs = box.querySelectorAll(".role-tab");
    var pick = function (tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-pressed", on ? "true" : "false");
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    };
    tabs.forEach(function (t) { t.addEventListener("click", function () { pick(t); }); });
    pick(tabs[0]);
  }

  // The Screenshots flip-book: one look at a time, turning every two seconds until the reader
  // takes a button (or never, with Reduce motion on), named under the picture.
  function wireFlip() {
    var box = document.querySelector("[data-flip]");
    if (!box) return;
    var imgs = box.querySelectorAll(".flip-stage img");
    var name = box.querySelector(".flip-name");
    var play = box.querySelector(".flip-play");
    var at = 0, timer = null;
    var show = function (i) {
      at = (i + imgs.length) % imgs.length;
      imgs.forEach(function (im, j) { im.classList.toggle("on", j === at); });
      name.textContent = imgs[at].getAttribute("data-name");
    };
    // While it plays, the name is not announced on every turn; a reader's own button press is.
    var run = function (on) {
      clearInterval(timer);
      timer = on ? setInterval(function () { show(at + 1); }, 2000) : null;
      name.setAttribute("aria-live", on ? "off" : "polite");
      var word = box.getAttribute(on ? "data-pause" : "data-play");
      play.textContent = word;
      play.setAttribute("aria-label", word);
    };
    box.querySelector(".flip-prev").addEventListener("click", function () { run(false); show(at - 1); });
    box.querySelector(".flip-next").addEventListener("click", function () { run(false); show(at + 1); });
    play.addEventListener("click", function () { run(!timer); });
    // A hidden tab stops the turning; it does not start again by itself.
    document.addEventListener("visibilitychange", function () { if (document.hidden && timer) run(false); });
    show(0);
    run(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // Home's before and after: the range moves the divider between the two captures.
  function wireCompare() {
    document.querySelectorAll("[data-compare]").forEach(function (box) {
      var range = box.querySelector(".cmp-range");
      var set = function () { box.style.setProperty("--cmp", range.value + "%"); };
      range.addEventListener("input", set);
      set();
    });
  }

  // The game-style tooltip: a /vg command or a module link marked with data-tip (withTips in
  // pages-main.mjs) shows its name and the addon's line for it while pointed at or focused, in one
  // shared box placed under it (above it near the bottom of the window). Escape hides it.
  function wireTips() {
    var marked = document.querySelectorAll("[data-tip]");
    if (!marked.length) return;
    var box = document.createElement("div");
    box.className = "vg-tip";
    box.id = "vg-tip";
    box.setAttribute("role", "tooltip");
    box.hidden = true;
    document.body.appendChild(box);
    var shownFor = null;
    var hide = function () {
      if (shownFor) shownFor.removeAttribute("aria-describedby");
      shownFor = null;
      box.hidden = true;
    };
    var show = function (el) {
      var head = document.createElement("strong");
      head.textContent = el.textContent.trim();
      var line = document.createElement("span");
      line.textContent = el.getAttribute("data-tip");
      box.replaceChildren(head, line);
      box.hidden = false;
      var r = el.getBoundingClientRect();
      var w = box.offsetWidth, h = box.offsetHeight;
      var left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left));
      var top = r.bottom + 8 + h > window.innerHeight ? r.top - h - 8 : r.bottom + 8;
      box.style.left = left + window.scrollX + "px";
      box.style.top = Math.max(8, top) + window.scrollY + "px";
      el.setAttribute("aria-describedby", "vg-tip");
      shownFor = el;
    };
    marked.forEach(function (el) {
      el.addEventListener("mouseenter", function () { show(el); });
      el.addEventListener("focus", function () { show(el); });
      // Leaving with the pointer gives the tooltip back to whatever tipped element has focus.
      el.addEventListener("mouseleave", function () {
        var f = document.activeElement;
        if (f === el) return;
        if (f && f.hasAttribute("data-tip")) show(f); else hide();
      });
      el.addEventListener("blur", hide);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && shownFor) hide(); });
    window.addEventListener("scroll", hide, { passive: true });
  }

  // An amount of time in the page's language ("7 days"), from the browser's own unit names.
  function unitText(lang, n, unit) {
    try { return new Intl.NumberFormat(lang, { style: "unit", unit: unit, unitDisplay: "long" }).format(n); } catch (e) { return n + " " + unit + (n === 1 ? "" : "s"); }
  }

  // The time left until `ms` from now: days and hours, hours and minutes, or minutes.
  function timeLeft(lang, ms) {
    var m = Math.max(1, Math.ceil(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60);
    var parts = d ? [unitText(lang, d, "day"), unitText(lang, h, "hour")] : h ? [unitText(lang, h, "hour"), unitText(lang, m % 60, "minute")] : [unitText(lang, m, "minute")];
    try { return new Intl.ListFormat(lang, { style: "long", type: "unit" }).format(parts); } catch (e) { return parts.join(" "); }
  }

  // Home's countdown to WoW Forever's launch: the time left and the launch on the reader's own
  // clock, then "is live" until the week after, then nothing. Without scripts the built UTC line stays.
  function wireCountdown() {
    var el = document.querySelector("[data-launch]");
    if (!el || !window.Intl) return;
    var at = Date.parse(el.getAttribute("data-launch")), until = Date.parse(el.getAttribute("data-until"));
    var lang = document.documentElement.lang || "en";
    var when = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(new Date(at));
    function tick() {
      var now = Date.now();
      if (now >= until) { el.hidden = true; return; }
      el.textContent = now >= at ? el.getAttribute("data-live") : el.getAttribute("data-soon").replace("{time}", timeLeft(lang, at - now)).replace("{when}", when);
      setTimeout(tick, 30000);
    }
    tick();
  }

  // The site-wide search (the header box, and the one at the top of the phone menu): loads the
  // language's search.json the first time it's used, then lists up to eight places whose words
  // hold every word typed, best first. Enter or the first arrow key goes to the results.
  var SITE_INDEX = {};
  function loadIndex(url) {
    if (!SITE_INDEX[url]) {
      SITE_INDEX[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (list) {
        return list.map(function (e) { return { e: e, title: fold(e.t), all: fold(e.t + " " + e.p + " " + e.x) }; });
      });
      SITE_INDEX[url].catch(function () { delete SITE_INDEX[url]; });
    }
    return SITE_INDEX[url];
  }
  function siteMatches(index, query) {
    var words = fold(query).split(/\s+/).filter(Boolean);
    var next = document.documentElement.classList.contains("show-next");
    if (!words.length) return [];
    var hits = [];
    index.forEach(function (row) {
      if (row.e.n && !next) return;
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        if (row.all.indexOf(words[i]) < 0) return;
        var at = row.title.indexOf(words[i]);
        score += at === 0 ? 4 : at > 0 ? 2 : 0;
      }
      if (!row.e.p) score += 1;
      hits.push({ e: row.e, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    return hits.slice(0, 8).map(function (h) { return h.e; });
  }
  function resultItem(e, nextLabel) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = e.u;
    [["ss-t", e.t], ["ss-p", e.p], ["ss-x", e.x]].forEach(function (part) {
      if (!part[1]) return;
      var span = document.createElement("span");
      span.className = part[0];
      span.textContent = part[1];
      a.appendChild(span);
    });
    if (e.n && nextLabel) {
      var badge = document.createElement("span");
      badge.className = "badge next";
      badge.textContent = nextLabel;
      a.firstChild.appendChild(badge);
    }
    li.appendChild(a);
    return li;
  }
  function wireSiteSearch(form) {
    var input = form.querySelector("input");
    var box = form.querySelector(".ss-results");
    var list = box.querySelector("ul");
    var note = box.querySelector(".ss-note");
    var url = form.getAttribute("data-index");
    var setShown = function (on) { box.hidden = !on; input.setAttribute("aria-expanded", on ? "true" : "false"); };
    var show = function () {
      var q = input.value.trim();
      if (!q) { list.replaceChildren(); note.textContent = ""; setShown(false); return; }
      loadIndex(url).then(function (index) {
        if (input.value.trim() !== q) return;
        var hits = siteMatches(index, q);
        list.replaceChildren.apply(list, hits.map(function (e) { return resultItem(e, form.getAttribute("data-next")); }));
        note.textContent = hits.length ? say("results", "Results: {n}", { n: hits.length }) : form.getAttribute("data-none");
        note.classList.toggle("visually-hidden", hits.length > 0);
        setShown(true);
      }, function () {
        note.classList.remove("visually-hidden");
        note.textContent = form.getAttribute("data-failed");
        setShown(true);
      });
    };
    var links = function () { return Array.prototype.slice.call(list.querySelectorAll("a")); };
    // Focus coming back from outside the form shows the list again for words still in the box (focus leaving closed it,
    // and Enter and Down act only while it shows); focus moving within the form (Escape from a result) leaves it shut.
    input.addEventListener("focus", function (e) {
      loadIndex(url).catch(function () {});
      if (box.hidden && input.value.trim() && !(e.relatedTarget && form.contains(e.relatedTarget))) show();
    });
    input.addEventListener("input", show);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var first = box.hidden ? null : links()[0];
      if (first) first.click();
    });
    form.addEventListener("keydown", function (e) {
      var all = links();
      var at = all.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && all.length && !box.hidden) { e.preventDefault(); all[Math.min(at + 1, all.length - 1)].focus(); }
      if (e.key === "ArrowUp" && at >= 0) { e.preventDefault(); (at === 0 ? input : all[at - 1]).focus(); }
      if (e.key === "Escape" && !box.hidden) { e.stopPropagation(); setShown(false); input.focus(); }
    });
    form.addEventListener("focusout", function (e) { if (e.relatedTarget && !form.contains(e.relatedTarget)) setShown(false); });
    list.addEventListener("click", function () {
      setShown(false);
      var close = form.closest(".nav") && document.querySelector(".nav.open .nav-close");
      if (close) close.click();
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) setShown(false); });
  }

  document.documentElement.classList.add("js");
  foldForSmall();
  wireNav();
  wireLang();
  wireLangMenu();
  wireAccent();
  wireTips();
  wireRoles();
  wireFlip();
  wireCompare();
  wirePref();
  document.querySelectorAll(".search[data-target]").forEach(wireSearch);
  wireGroups();
  openForHash();
  wireExpandAll();
  wirePrint();
  wireCountdown();
  document.querySelectorAll(".site-search").forEach(wireSiteSearch);
  window.addEventListener("hashchange", openForHash);
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("button.copy");
    if (btn) copyText(btn);
  });
})();
