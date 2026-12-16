// The Try page (scripts/lib/pages-more.mjs, tryPage): loads the live copy into its frame only when the reader
// presses Start, since it is several megabytes. The scene in the page's address (/try/#vanguard-keep) opens in the
// frame, and the address follows the scene the reader picks there, so a link opens the same scene. The frame is
// on this site, so the page can read its address and its height.

const box = document.querySelector("[data-try]");
const frame = box?.querySelector("iframe");
const full = document.querySelector("[data-try-full]");

// The scene part of an address ("#vanguard-keep"), or "".
const sceneOf = (hash) => (/^#[\w-]+$/.test(hash) ? hash : "");

// Keeps the page's address and the "own page" link on the frame's scene.
function followScene() {
  const scene = sceneOf(frame.contentWindow.location.hash);
  history.replaceState(null, "", `${location.pathname}${scene}`);
  if (full) full.href = `${frame.dataset.src}${scene}`;
}

// Sizes the frame to the live page inside it, which fits its picture to the frame's width. The body's own height, not
// the document's, so the frame shrinks again when the picture does (the document is never shorter than the frame).
function fitFrame() {
  const doc = frame.contentDocument;
  if (!doc?.body) return;
  new ResizeObserver(() => { frame.style.height = `${doc.body.scrollHeight}px`; }).observe(doc.body);
  frame.contentWindow.addEventListener("hashchange", followScene);
}

// Starts the live copy on the scene the address names.
function start() {
  box.querySelector(".try-start").hidden = true;
  frame.hidden = false;
  frame.addEventListener("load", fitFrame, { once: true });
  frame.src = `${frame.dataset.src}${sceneOf(location.hash)}`;
}

// A new scene in the page's address (a link followed while the copy runs) opens in the frame.
function sendScene() {
  const scene = sceneOf(location.hash);
  if (scene && frame.src && frame.contentWindow.location.hash !== scene) frame.contentWindow.location.hash = scene;
}

if (box && frame) {
  if (full) full.href = `${frame.dataset.src}${sceneOf(location.hash)}`;
  box.querySelector("[data-try-start]").addEventListener("click", start);
  window.addEventListener("hashchange", sendScene);
}
