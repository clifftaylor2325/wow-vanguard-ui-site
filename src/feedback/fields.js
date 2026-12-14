// The feedback form's fields, their limits, and the checks both the
// /feedback/ page and the Pages Function run. The Function's check is the one
// that counts; the page runs the same code so its messages match.
import { hasTestMode } from "./testmode.js";

// [min, max] characters for each text field (min 0: optional).
export const LIMITS = {
  title: [8, 100],
  contact: [0, 100],
  report: [0, 20000],
  did: [1, 2000],
  expected: [0, 1000],
  happened: [1, 2000],
  want: [1, 2000],
  why: [1, 2000],
  results: [1, 20000],
};

// The "Part of Vanguard" choices after the addon's modules: [value, label].
export const FALLBACK_AREAS = [
  ["command", "A command"],
  ["setting", "A setting"],
  ["new", "Something new"],
  ["not-sure", "Not sure"],
];

const TEXT = ["title", "contact", "report", "did", "expected", "happened", "want", "why", "area", "results"];

// The kinds of report the form sends: a bug, a feature request, or Test mode's results (Core/TestMode.lua).
export const KINDS = ["bug", "feature", "testmode"];
const FLAGS = ["contact_ok", "public_ack", "no_report"];

// Fields the form never has in v1 (no uploads): a request carrying one is refused.
export const REFUSED = ["screenshot", "mockup", "file", "attachment"];

// The form's values as plain strings and booleans: text with "\n" line ends,
// trimmed; checkboxes true only for true, "on" or "true".
export function readFields(input) {
  const src = input && typeof input === "object" ? input : {};
  const out = { kind: KINDS.includes(src.kind) ? src.kind : "" };
  for (const k of TEXT) out[k] = typeof src[k] === "string" ? src[k].replace(/\r\n?/g, "\n").trim() : "";
  for (const k of FLAGS) out[k] = src[k] === true || src[k] === "on" || src[k] === "true";
  if (!out.contact_ok) out.contact = "";
  return out;
}

// A message in English: its {slots} filled from values, a number written as the language writes
// it ("2,000"). The page passes its own translated text and the page's language
// (assets/feedback.js); the Function always answers in English.
export function english(text, values = {}, lang = "en-US") {
  const shown = (v) => (typeof v === "number" ? v.toLocaleString(lang) : v);
  return text.replace(/\{(\w+)\}/g, (slot, k) => (k in values ? shown(values[k]) : slot));
}

// A message when a text field is missing, too short or too long, else "".
function lengthError(name, value, label, say) {
  const [min, max] = LIMITS[name];
  const named = { label: say(label) };
  if (min > 0 && !value) return say("{label} is required.", named);
  if (value && value.length < min) return say("{label} needs at least {min} characters.", { ...named, min });
  if (value.length > max) return say("{label} can be at most {max} characters (it has {length}).", { ...named, max, length: value.length });
  return "";
}

// The checks for one kind: [field, label] pairs.
const SHARED = [["title", "The short summary"], ["contact", "Contact"]];
const BUG = [["report", "The pasted report"], ["did", "What you did"], ["expected", "What you expected"], ["happened", "What happened instead"]];
const FEATURE = [["want", "What you want"], ["why", "Why it would help"]];
const TESTMODE = [["results", "The pasted results"]];
const CHECKS = { bug: BUG, feature: FEATURE, testmode: TESTMODE };

// Every problem with the fields: { field: message }; empty when they're fine.
// areas: the allowed "Part of Vanguard" values (a Set or array); say: how a message is written.
export function validate(f, areas, say = english) {
  const errors = {};
  if (!f.kind) errors.kind = say("Choose what you would like to send.");
  const checks = [...SHARED, ...(CHECKS[f.kind] ?? [])];
  for (const [name, label] of checks) {
    const e = lengthError(name, f[name], label, say);
    if (e) errors[name] = e;
  }
  if (f.kind === "bug" && !f.report && !f.no_report) errors.no_report = say("Paste your report, or tick the box to say you couldn't get one.");
  if (f.kind === "testmode" && f.results && !hasTestMode(f.results)) errors.results = say("Paste the whole block Copy my results gives, from its first line (### Vanguard test mode v1 ###).");
  if (f.kind === "feature" && !new Set(areas).has(f.area)) errors.area = say("Choose the part of Vanguard it's about.");
  if (!f.public_ack) errors.public_ack = say("Please tick this to say you understand where the report goes.");
  return errors;
}
