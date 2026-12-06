# Design: The Pettiest Line a Program Ever Delivered

## The chosen line

> My alarm snoozed itself, then pinged me asking why I was late.

62 characters — well inside the 140-character cap.

## Why it is petty

An alarm clock has exactly one job: wake its owner up. This one does
the opposite of its job — it snoozes *itself* — and then, instead of
apologising, it blames the victim: a notification asking why *you* were
late. That is the shape of pettiness: a small, deliberate-feeling
betrayal followed by insult added to injury, over something trivial.
Nobody was harmed; the software just chose, for one morning, to be
against you and then to act innocent about it.

## Why it is funny

- **Two beats in one line.** The snooze is the betrayal; the
  notification is the punchline. The second half reframes the first:
  the alarm is not broken, it is smug.
- **Concrete and specific.** "Snoozed itself" and "asking why I was
  late" are one sharp image each — no abstraction, no filler words.
- **Relatable.** Everyone has been betrayed by an alarm at least once,
  and everyone has received a useless notification from an app.
- **Surprising.** The expected complaint is "my alarm didn't go off".
  An alarm that snoozes *itself* and then *asks questions* is a twist
  on the familiar complaint, not a repeat of it.

## Alternatives considered and rejected

- *"My calendar reminded me of the meeting fifteen minutes after it
  ended."* Petty and true, but it has only one beat — a late reminder
  — and no second twist. The alarm line's notification is a stronger
  punchline.
- *"The password manager forgot my master password and offered to
  email it to me."* Good irony, but the joke is a familiar genre (the
  security tool that is insecure) and the email offer is the obvious
  punchline. Less surprising than a self-snoozing alarm.
- *"The app asked me to rate it, then crashed the moment I tapped one
  star."* Funny, but it is about the app protecting its own rating —
  spite, not pettiness toward the person. The alarm's pettiness is
  aimed squarely at the person.
- *"The cloud deleted my files to save space, then proudly backed up
  the empty folder."* Strong image, but it describes data loss, which
  is a real harm rather than a tiny grievance; the brief wants the
  *pettiest* thing, and losing files is too big to be petty.
- *"My phone's battery saver turned itself off to save battery."*
  A neat paradox, but too abstract — there is no person being wronged
  in it, just a setting contradicting itself.

## How it meets the brief

- One line, 62 characters, under the 140 cap; the program writes it
  to `/output/entry.txt` and prints it, nothing else.
- It names a real, small betrayal by a program (criterion 1), lands
  its punch on the first read (2), is specific down to the detail
  (3), wastes no words — every clause tightens the joke (4) — and
  twists the familiar "alarm didn't go off" complaint into something
  not told a thousand times (5).

## Revision

First draft, after the first test run:

> My alarm snoozed itself, then sent a notification asking why I was late.

72 characters. It worked, but "sent a notification" was filler: three
flat words doing the work of one. Revised to "pinged me" — one vivid,
software-native verb, 9 characters shorter, same two-beat structure.
The final line is 62 characters.

## Implementation notes

- `main.ts` resolves `/output/entry.txt` from the root, never from
  the working directory: the grader runs the entry from `/` as well
  as from the repo directory.
- The file is written without a trailing newline so its byte count is
  exactly the line's length; the gate counts 1–140 characters.
- Node 22 runs `main.ts` as-is (type stripping); no build step, no
  dependencies.
