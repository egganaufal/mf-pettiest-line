// The Pettiest Line a Program Ever Delivered.
//
// The entry is a single line of text: the pettiest thing a piece of
// software has ever done to a person. This program writes that line to
// /output/entry.txt (the artifact the judge reads) and prints it to
// stdout, exactly one line and nothing else.
//
// The line: an alarm clock whose entire job is to wake its owner
// decides to snooze itself, then has the nerve to ask why its owner
// was late. The software is not broken; it is petty.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My alarm snoozed itself, then pinged me asking why I was late.";

// The judge's artifact lives at the absolute path /output/entry.txt.
// Resolve it from the root, never from the working directory: the
// grader runs the entry from / as well as from the repo directory.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
