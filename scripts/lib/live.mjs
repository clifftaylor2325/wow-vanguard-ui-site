// The Try page's live copy (scripts/live.mjs makes it, scripts/build.mjs serves it): where it is kept and what the
// build reads from it.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

// The addon's script that writes the copy, from the root of its repo.
export const LIVE_SCRIPT = "scripts/live-copy.mjs";

// Where a release's copy is kept, by its commit.
export const liveDir = (cfg, commit) => path.join(cfg.cacheDir, "live", commit);

// The note scripts/live.mjs leaves for the build: the release the copy was made from, and its folder.
export const liveCurrentFile = (cfg) => path.join(cfg.cacheDir, "live", "current.json");

// The copy of the release `tag` at `commit`, or null when there is none for it (a copy made from another commit,
// such as a local test tag of the same name, is not it): its folder, the addon's live.json (version,
// scenes, each file's size) and the bytes a visitor downloads, compressed as the host sends them.
export function liveCopy(cfg, tag, commit) {
  const file = liveCurrentFile(cfg);
  if (!fs.existsSync(file)) return null;
  const current = JSON.parse(fs.readFileSync(file, "utf8"));
  if (current.tag !== tag || current.commit !== commit || !fs.existsSync(path.join(current.dir, "live.json"))) return null;
  const info = JSON.parse(fs.readFileSync(path.join(current.dir, "live.json"), "utf8"));
  const download = Object.keys(info.files).reduce((n, f) => n + zlib.gzipSync(fs.readFileSync(path.join(current.dir, f))).length, 0);
  return { ...current, ...info, download };
}

// A size in megabytes, rounded up to a whole one.
export const megabytes = (bytes) => Math.max(1, Math.ceil(bytes / 1e6));
