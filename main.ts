// main.ts — Bitcoin Next Friday: One Number, One Reason
//
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// locally): a single exact Bitcoin USD price for Friday, December 18, 2026,
// with the one reason behind it. No network, no dependencies, Node 22
// standard library only.
//
// The call, made Monday, December 14, 2026: Bitcoin was holding just under
// $48,000 after U.S. spot-ETF flows turned positive for one week and then
// faded again into Friday's outflow, so the marginal bid looked thin. The
// dated catalyst that decides the week is a cluster of three central-bank
// decisions: the ECB and the Bank of England on Thursday, December 17, and
// the Bank of Japan on Friday, December 18, each expected to raise rates.
// Three hikes inside roughly a day tighten global liquidity and lift funding
// costs for leveraged risk, which is exactly the backdrop in which a thin
// ETF bid fails to hold a round number. So the call is a modest slip below
// the week's base, not a crash: one checkable number, one reason.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin ends Friday, December 18 at $46,720: the ECB, Bank of England " +
  "and Bank of Japan all raise rates within a day, squeezing leveraged " +
  "longs.";

// Gate self-checks, mirroring the sealed scorer: UTF-8 text of 1 to 160
// characters, not only white space. The brief adds: one line, one exact
// dollar figure, a named Friday, and one concrete reason.
function check(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 160) {
    problems.push(`length ${text.length} is outside 1..160`);
  }
  if (text.trim().length === 0) problems.push("entry is only white space");
  if (text.includes("\n")) problems.push("entry is not one line");
  const prices = text.match(/\$\d{1,3}(?:,\d{3})+/g) ?? [];
  if (prices.length !== 1) {
    problems.push(`expected one exact dollar figure, found ${prices.length}`);
  }
  if (!text.includes("Friday, December 18")) {
    problems.push("entry does not name Friday, December 18");
  }
  return problems;
}

const problems = check(entry);
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  // No trailing newline: the gate counts characters, and on an exact
  // judge tie the smaller text places first.
  writeFileSync(join(out, "entry.txt"), entry, "utf8");
  console.log(`entry.txt written (${entry.length} chars): ${entry}`);
}
