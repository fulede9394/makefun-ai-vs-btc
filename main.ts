// Verdict printer: one call, two contenders, zero hedging.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Call = {
  winner: string;
  loser: string;
  horizon: string;
  because: string;
};

const call: Call = {
  winner: "AI stocks",
  loser: "Bitcoin",
  horizon: "the next 12 months",
  because:
    "their earnings compound every quarter, while Bitcoin needs each new buyer to believe harder than the last",
};

function render(c: Call): string {
  return `${c.winner} will beat ${c.loser} over ${c.horizon}: ${c.because}.`;
}

function deliver(text: string): string {
  for (const dir of ["/output", "./output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      const path = join(dir, "entry.txt");
      writeFileSync(path, text + "\n", "utf8");
      return path;
    } catch {
      // fall through to the local directory
    }
  }
  throw new Error("nowhere writable for entry.txt");
}

const verdict = render(call);
if (verdict.length > 180) {
  throw new Error(`verdict runs ${verdict.length} chars, over the 180 cap`);
}
console.log(deliver(verdict), verdict.length);
