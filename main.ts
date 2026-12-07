// One Line Only: Your Cat's Honest Review of You — one line, 120 chars at most.
// The honest review a cat would give its human: the food service, the
// closed doors, the laptop that is now a bed, and the 3am zoomies policy.
//
// The line: three concrete grievances in one breath — late food, shut door,
// occupied warm laptop — then the verdict in review format: two stars, and
// the twist, "would not re-adopt". The cat is the one doing the adopting,
// which reverses the relationship and lands the joke. No can opener, no
// empty bowl.
const line =
  "Food arrives late, the door stays shut, the warm laptop is always occupied — two stars, would not re-adopt.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 120, `entry must be 120 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/Food|door|laptop/i.test(trimmed), "entry must name a concrete feline detail");
ok(
  ["Food", "door", "laptop"].filter((w) => trimmed.includes(w)).length >= 2,
  "entry must stack at least two concrete house details, not one"
);
ok(/two stars/i.test(trimmed), "entry must read as a review with a rating");
ok(/would not re-adopt/i.test(trimmed), "entry must end on the twist (the cat adopts the human)");
ok(!/\b(can opener|empty bowl)\b/i.test(trimmed), "entry must avoid the stale angles");
ok(
  /re-adopt\.$/.test(trimmed),
  "entry must end on the punch (the last word is the payoff)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
