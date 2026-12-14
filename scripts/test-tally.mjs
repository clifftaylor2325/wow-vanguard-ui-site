#!/usr/bin/env node
// Tallies the Test mode results players send from the Feedback page (issues labelled test-mode in the feedback
// repository), by build: how many reports, and for each checklist step how many reports saw it, how many saw a
// check come out wrong, and the self-test's problems. Other players' results are a tally only: they never go in the
// addon's docs/smoke-results.json, which is the release gate and records Cliff's own play
// (scripts/test-mode-results.mjs in the addon reads his).
//
//   node scripts/test-tally.mjs --repo <owner/name>        every build
//   node scripts/test-tally.mjs --repo <owner/name> --build 1.1.0
//   node scripts/test-tally.mjs --repo <owner/name> --json
//
// --repo defaults to FEEDBACK_REPO from the environment. Reads through the GitHub CLI's REST calls (gh api), page by
// page; nothing is written anywhere.

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseTestMode, problemSteps } from "../src/feedback/testmode.js";

// The issues GitHub returns in one page.
const PAGE = 100;

// One page of test-mode issues, through gh api.
function issuePage(repo, page) {
  const out = execFileSync("gh", ["api", `repos/${repo}/issues?labels=test-mode&state=all&per_page=${PAGE}&page=${page}`], { maxBuffer: 64 << 20 });
  return JSON.parse(out.toString());
}

// Every test-mode issue's body (pull requests left out, and issues a maintainer closed as not planned, such as spam).
function allBodies(repo) {
  const bodies = [];
  for (let page = 1; ; page++) {
    const issues = issuePage(repo, page);
    for (const issue of issues) if (!issue.pull_request && issue.state_reason !== "not_planned") bodies.push(String(issue.body ?? ""));
    if (issues.length < PAGE) return bodies;
  }
}

// One build's empty tally.
const emptyBuild = (client) => ({ reports: 0, clients: new Set(client ? [client] : []), steps: new Map(), selftest: new Map() });

// Adds one report's steps and self-test lines to its build's tally.
function addReport(build, parsed) {
  build.reports++;
  if (parsed.client) build.clients.add(parsed.client);
  const wrong = new Set(problemSteps(parsed).map((s) => s.id));
  for (const s of parsed.steps) {
    const step = build.steps.get(s.id) ?? { seen: 0, problems: 0, why: new Set() };
    step.seen++;
    if (wrong.has(s.id)) step.problems++;
    if (s.why) step.why.add(s.why);
    build.steps.set(s.id, step);
  }
  for (const line of parsed.selftest.lines) build.selftest.set(line, (build.selftest.get(line) ?? 0) + 1);
}

// The tally of these issue bodies: Map(version → build tally). A body with no block is skipped.
export function tally(bodies, only = "") {
  const builds = new Map();
  for (const body of bodies) {
    const parsed = parseTestMode(body);
    const version = parsed?.version || "unknown";
    if (!parsed || (only && version !== only)) continue;
    if (!builds.has(version)) builds.set(version, emptyBuild(parsed.client));
    addReport(builds.get(version), parsed);
  }
  return builds;
}

// Step ids in checklist order.
const byStep = (a, b) => a.localeCompare(b, "en", { numeric: true });

// The tally as plain lines for a person to read.
export function tallyLines(builds) {
  const lines = [];
  for (const [version, b] of [...builds].sort((x, y) => byStep(y[0], x[0]))) {
    lines.push(`Build ${version}: ${b.reports} report(s), ${[...b.clients].sort().join(", ") || "client not named"}`);
    for (const [id, s] of [...b.steps].sort((x, y) => byStep(x[0], y[0]))) {
      const wrong = s.problems ? `, a problem in ${s.problems} (${[...s.why].join("; ")})` : "";
      lines.push(`  ${id}: seen in ${s.seen} of ${b.reports}${wrong}`);
    }
    for (const [line, n] of b.selftest) lines.push(`  self-test, ${n} report(s): ${line}`);
  }
  return lines.length ? lines : ["No Test mode results yet."];
}

// The tally as plain data for --json.
export function tallyJson(builds) {
  const out = {};
  for (const [version, b] of builds) {
    const steps = Object.fromEntries([...b.steps].map(([id, s]) => [id, { seen: s.seen, problems: s.problems, why: [...s.why] }]));
    out[version] = { reports: b.reports, clients: [...b.clients].sort(), steps, selftest: Object.fromEntries(b.selftest) };
  }
  return out;
}

// The options: { repo, build, json }.
export function parseArgs(argv, env = process.env) {
  const opts = { repo: env.FEEDBACK_REPO || "", build: "", json: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--json") opts.json = true;
    else if (argv[i] === "--repo") opts.repo = argv[++i] ?? "";
    else if (argv[i] === "--build") opts.build = argv[++i] ?? "";
    else throw new Error(`unknown option ${argv[i]}`);
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(opts.repo)) throw new Error("name the feedback repository: --repo <owner/name> (or set FEEDBACK_REPO)");
  return opts;
}

// Entry point.
function main() {
  const opts = parseArgs(process.argv.slice(2));
  const builds = tally(allBodies(opts.repo), opts.build);
  console.log(opts.json ? JSON.stringify(tallyJson(builds), null, 2) : tallyLines(builds).join("\n"));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(`test-tally: ${e.message}`);
    process.exit(1);
  }
}
