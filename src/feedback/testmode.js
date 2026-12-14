// Reads the block Test mode's Copy my results gives in game (Core/TestMode.lua, TM.Text): its first line
// "### Vanguard test mode v1 ###", then "Build <version> · <client>", "<n> of <m> watched steps seen on this build.",
// one line per step seen ("7.2  seen=3  checked=1  …  why=words"), the readings ("reading fight  at=…") and the
// self-test ("selftest  at=…", "selftest-problem  <line>"). The block has no end line: lines of other shapes are
// skipped. Every value is capped, since the text comes from a player; nothing here is trusted beyond its shape.

export const TESTMODE_START = "### Vanguard test mode v1 ###";

// The most steps, readings and self-test lines read from one block, and the longest "why" or self-test line kept.
export const TESTMODE_CAPS = { steps: 200, readings: 20, selftest: 20, text: 200 };

// A line as the block wrote it: trimmed, without a quote's "> " in front (a block pasted as a forum or Discord quote).
const plainLine = (line) => line.trim().replace(/^>\s?/, "").trim();

// The block's lines after its first, or null when the text holds no block.
function blockLines(text) {
  const lines = String(text ?? "").replace(/\r\n?/g, "\n").split("\n").map(plainLine);
  const start = lines.findIndex((l) => l === TESTMODE_START);
  return start < 0 ? null : lines.slice(start + 1);
}

// Whether the text holds a Test mode block: its first line on a line of its own.
export function hasTestMode(text) {
  return blockLines(text) !== null;
}

// A number field's value, or 0 when it isn't a plain whole number.
const count = (v) => (/^\d{1,9}$/.test(v ?? "") ? Number(v) : 0);

// The "name=value" fields of a line's tail, "why" taking the rest of the line (cut to the cap).
function fields(tail) {
  const out = {};
  const at = tail.indexOf("why=");
  const rest = at >= 0 ? tail.slice(0, at) : tail;
  for (const part of rest.split(/\s{2,}/)) {
    const m = part.match(/^([a-z]{1,16})=(\S{0,40})$/);
    if (m) out[m[1]] = m[2];
  }
  if (at >= 0) out.why = tail.slice(at + 4).slice(0, TESTMODE_CAPS.text);
  return out;
}

// One step line as { id, seen, checked, problems, hidden, fights, why }.
function stepOf(id, tail) {
  const f = fields(tail);
  return { id, seen: count(f.seen), checked: count(f.checked), problems: count(f.problems), hidden: count(f.hidden), fights: count(f.fights), why: f.why ?? "" };
}

// Reads one line into the result: the build line, the steps-seen line, a step, a reading or a self-test line.
function readLine(out, line) {
  let m;
  if ((m = line.match(/^Build (\S{1,32}) · (.+)$/))) [out.version, out.client] = [m[1].replace(/[^\w.@-]/g, ""), m[2].slice(0, 60)];
  else if ((m = line.match(/^(\d{1,4}) of (\d{1,4}) watched steps seen on this build\.$/))) [out.seen, out.watched] = [Number(m[1]), Number(m[2])];
  else if ((m = line.match(/^(\d{1,3}(?:\.\d{1,5}){1,3}[a-z]?) {2}(.*)$/)) && out.steps.length < TESTMODE_CAPS.steps) out.steps.push(stepOf(m[1], m[2]));
  else if ((m = line.match(/^reading (city|fight|raid) {2}/)) && out.readings.length < TESTMODE_CAPS.readings) out.readings.push(m[1]);
  else if ((m = line.match(/^selftest {2}(.*)$/))) out.selftest = { views: count(fields(m[1]).views), problems: count(fields(m[1]).problems), lines: out.selftest.lines };
  else if ((m = line.match(/^selftest-problem {2}(.+)$/)) && out.selftest.lines.length < TESTMODE_CAPS.selftest) out.selftest.lines.push(m[1].slice(0, TESTMODE_CAPS.text));
}

// What the block says: { version, client, seen, watched, steps, readings, selftest }, or null when the text holds
// no block. version and client are "" when the block doesn't name them; steps keep the block's order.
export function parseTestMode(text) {
  const lines = blockLines(text);
  if (!lines) return null;
  const out = { version: "", client: "", seen: 0, watched: 0, steps: [], readings: [], selftest: { views: 0, problems: 0, lines: [] } };
  for (const line of lines) readLine(out, line);
  return out;
}

// The steps whose check came out wrong at least once.
export function problemSteps(parsed) {
  return parsed.steps.filter((s) => s.problems > 0);
}
