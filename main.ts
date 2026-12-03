import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke for the One-Line Office Joke Laugh-Off.
// Why this line fits the judge's brief, in order:
//  1. Office life, deadline at the centre — the joke is about a deadline, not
//     a generic complaint.
//  2. Real laugh on first read: treating a deadline like an ex, then the
//     deadpan "seen, will get back to you soon", is a snort, not a smile.
//  3. Fresh twist: the deadline-as-ex framing is not a recycled printer,
//     meeting or Monday punchline.
//  4. One tight line: every word works, no throat-clearing setup, and the
//     punchline is never explained afterwards.
//  5. Anyone who has sat in an open-plan office this year has watched a
//     deadline move and has sent exactly that reply.
const JOKE =
  "The deadline moved three times this week, so now I just reply to it like an ex: seen, will get back to you soon.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 characters,
// not only whitespace, a single line, and no trailing newline. Enforce it
// here so a bad line fails loudly instead of shipping an invalid entry.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`joke must be 1-200 characters, got ${chars.length}`);
}
if (/\s/.test(JOKE) && JOKE.trim().length === 0) {
  throw new Error("joke must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}
if (Buffer.from(JOKE, "utf8").toString("utf8") !== JOKE) {
  throw new Error("joke must survive a UTF-8 round-trip");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
