// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes tomorrow's BTC call to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Fully deterministic: fixed text, no network, no clock,
// no randomness — two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, researched 2026-12-08 08:10 Beijing time: BTC $47,469 (+1.99% / 24h),
// V-bounce off the $43,000 capitulation low after a -28% flush from ~$59,600.
const CALL =
  "Tomorrow BTC climbs to $49,500 as dip-buyers keep chasing the V-shaped bounce off the $43,000 capitulation low, and the call is dead if BTC breaks back below $45,000.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 400 characters,
// not only white space. Fail loudly here instead of shipping an invalid entry.
if (CALL.length < 1 || CALL.length > 400 || !CALL.trim()) {
  throw new Error(`entry length ${CALL.length} is outside the 1-400 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${CALL.length} chars)`);
