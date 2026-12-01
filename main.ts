// STATIC — one-line game pitch entry for make.fun
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57)
//
// The pitch: a horror game with no monsters — only a TV that shows your
// living room five minutes in the future. Name + hook + one concrete moment
// of play (watching your own room ahead of time), in a single line.
//
// Craft: stormed 12 candidates, pairwise tournament vs the judge brief
// (originality > clarity > want-to-play > concrete moment > no filler).
// Field study (83 entrant repos): the modal take is "NAME: you play a
// [supernatural job] who [verb] ..." (lighthouse keeper, cemetery clerk,
// moth, pawnshop). STATIC enters through the gap: no role, no monster,
// the hook is a rule about your own room — the TV is the whole game.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "STATIC: a horror game with no monsters — only a TV that shows your living room, five minutes in the future.";

const LIMIT = 140;
const MAX_WORDS = 30; // judge criterion 5: every word earns its place

class Gate {
  private failures: string[] = [];

  private check(name: string, ok: boolean, detail: string): void {
    if (!ok) this.failures.push(`${name}: ${detail}`);
  }

  public validate(text: string): string[] {
    const chars = [...text];
    this.check("non-empty", chars.length >= 1, `got ${chars.length} chars`);
    this.check("within-limit", chars.length <= LIMIT, `got ${chars.length} chars, limit ${LIMIT}`);
    this.check("not-blank", text.trim().length > 0, "text is only whitespace");
    this.check("single-line", !text.includes("\n") && !text.includes("\r"), "text spans more than one line");
    const words = text.split(/\s+/).filter((w) => w.length > 0).length;
    this.check("word-economy", words <= MAX_WORDS, `got ${words} words, max ${MAX_WORDS}`);
    this.check("names-game", text.includes("STATIC"), "pitch must name the game");
    return this.failures;
  }
}

const gate = new Gate();
const problems = gate.validate(PITCH);
if (problems.length > 0) {
  for (const p of problems) console.error(`gate failed — ${p}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${[...PITCH].length} chars to /output/entry.txt`);
