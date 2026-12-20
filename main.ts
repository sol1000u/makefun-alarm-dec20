// Funniest One-Line Alarm Clock Review — candidate lines considered:
//
// A. "★★★★★ Glows like a nightlight, shrieks at 6:30, then its snooze button sells me my own sleep back, nine minutes at a time."
//    CHOSEN: star-rating review voice; names this clock's bedside glow, its
//    exact 6:30 shriek and its snooze button; the twist — being sold back
//    sleep that was already mine, in nine-minute slices — is the punchline,
//    and every clause sets it up. No Monday / hating-mornings stock gag.
//
// B. "One star for the 6:30 shriek, five for the snooze button apologizing in nine-minute installments while its glow watches me forgive it."
//    Rejected: the split-rating flip is a familiar review trope, and
//    "watches me forgive it" spends words without sharpening the joke.
//
// C. "Bought it for the soft bedside glow; kept it because at 6:30 it screams like it caught me cheating on it with sleep."
//    Rejected: funny image, but no snooze button, and the cheating gag is
//    about the relationship in general rather than this exact clock.
//
// D. "★★★★☆ The 6:30 shriek is unforgivable, but the snooze button negotiates like a hostage negotiator who wants me to stay in bed."
//    Rejected: the long simile eats the character budget and lands softer
//    than a concrete transaction; also drops the bedside glow.
//
// E. "Perfect alarm clock: I hate it every morning at 6:30, then press snooze and schedule our next fight in nine minutes."
//    Rejected: "hate it / next fight" is the generic alarm-clock complaint
//    the brief warns against; nothing only this clock could earn.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★★★★ Glows like a nightlight, shrieks at 6:30, then its snooze button sells me my own sleep back, nine minutes at a time.";

const chars = [...entry].length;
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (entry.includes("  ") || entry.includes("\t")) {
  throw new Error("entry must not contain double spaces or tabs");
}
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters)`);
console.log(entry);
