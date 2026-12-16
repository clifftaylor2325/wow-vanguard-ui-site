#!/usr/bin/env node
// Makes the live copy of the current release for the Try page (/try/): the addon's own code in its test client,
// running in the browser. The addon writes it (its scripts/live-copy.mjs); this runs that script from the release
// the site documents, in a copy of the release's files with the addon's packages installed, and keeps the result in
// .cache/live/<commit>/ so a later build reuses it. A release made before the addon had the script has no copy:
// the build then leaves the Try page and its links off. Never the next release (sourceRef): the copy is what
// players have.
//
//   node scripts/live.mjs        (npm run build runs it after fetch.mjs)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { loadConfig } from "./lib/config.mjs";
import { LIVE_SCRIPT, liveCurrentFile, liveDir } from "./lib/live.mjs";

const cfg = loadConfig();

// Runs a command in `cwd`, its output shown only when it fails. npm is a .cmd file on Windows, which only a shell starts.
function run(cmd, args, cwd) {
  const shell = cmd === "npm" && process.platform === "win32";
  return execFileSync(cmd, args, { cwd, shell, stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20 }).toString();
}

// The commit the release tag points to.
const commitOf = (tag) => run("git", ["rev-parse", `${tag}^{commit}`], cfg.sourcePath).trim();

// True when the release's files hold the addon's live-copy script.
function hasScript(commit) {
  try {
    run("git", ["cat-file", "-e", `${commit}:${LIVE_SCRIPT}`], cfg.sourcePath);
    return true;
  } catch {
    return false;
  }
}

// Writes the copy into dir/out from the release's files in dir/src, with the addon's packages (no install scripts).
function makeCopy(commit, dir) {
  const src = path.join(dir, "src");
  const tar = path.join(dir, "src.tar");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(src, { recursive: true });
  run("git", ["archive", "--format=tar", "-o", tar, commit], cfg.sourcePath);
  run("tar", ["-xf", tar, "-C", src], dir);
  run("npm", ["ci", "--ignore-scripts", "--no-audit", "--no-fund"], src);
  run(process.execPath, [LIVE_SCRIPT, "--out", path.join(dir, "out")], src);
  fs.rmSync(src, { recursive: true, force: true });
  fs.rmSync(tar, { force: true });
}

// Entry point.
function main() {
  const meta = JSON.parse(fs.readFileSync(cfg.releaseJson, "utf8"));
  const commit = commitOf(meta.current);
  fs.rmSync(liveCurrentFile(cfg), { force: true });
  if (!hasScript(commit)) {
    console.log(`live copy: release ${meta.current} has no ${LIVE_SCRIPT}, so the Try page is left off until a release has it`);
    return;
  }
  const dir = liveDir(cfg, commit);
  if (!fs.existsSync(path.join(dir, "out", "live.json"))) makeCopy(commit, dir);
  fs.writeFileSync(liveCurrentFile(cfg), JSON.stringify({ tag: meta.current, commit, dir: path.join(dir, "out") }, null, 1));
  console.log(`live copy: release ${meta.current} (${commit.slice(0, 7)})`);
}

try {
  main();
} catch (err) {
  console.error("live copy failed:", String(err.stderr || err.message || err));
  process.exit(1);
}
