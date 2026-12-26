# Question quality audit - grammar and vocabulary

Read 26 December 2026, against each session's own deck and its stated grammar point and word
list. 1542 questions across the 69 built sessions: 749 grammar, 757 vocabulary, 36 practice.
Nothing in this file has been rewritten except the three stems listed under item 2.

How it was produced: `/workspace/auto/audit.js` loads every session file in node with a stub
window and writes `/tmp/audit.json` (bank items, deck text, stated grammar and vocabulary).
`/workspace/auto/audit_report2.py` runs the checks. Both are re-runnable; the extractor is the
one to reuse, because it is what makes the deck text and the item bank available without a
browser.

## 1. Questions with no per-option explanations - 156 in 11 sessions

Every other session carries one explanation line per option, with an empty line at the answer.
These carry none at all. Not rewritten: whether a reason under every distractor helps or is
noise is Ahmed's call, and in the kids and L2 sessions it may well be noise.

| Session | Count | Question ids |
| --- | --- | --- |
| fu4s1 | 16 | g1, g2, g3, g4, g5, g6, g7, g8, v1, v2, v3, v4, v5, v6, v7, v8 |
| fu4s2 | 16 | g1, g2, g3, g4, g5, g6, g7, g8, v1, v2, v3, v4, v5, v6, v7, v8 |
| fu4s3 | 16 | g1, g2, g3, g4, g5, g6, g7, g8, v1, v2, v3, v4, v5, v6, v7, v8 |
| l2s1 | 42 | p1-p36 (all), v1, v2, v3, v4, v5, v6 |
| l2s2 | 28 | g1-g15, v1-v13 |
| l2s3 | 27 | g1-g14, v1-v13 |
| l2s4 | 3 | v13, v14, v15 |
| l2s5 | 2 | v15, v16 |
| l2s6 | 2 | v14, v15 |
| l2s7 | 2 | v14, v15 |
| l3s3 | 2 | v15, v16 |

## 2. Questions that printed their own answer - 4 found, 3 fixed

Fixed by rewriting the stem only; the tested word, the options and the explanations are
untouched, and each file was checked so that the only changed text is the question line.

| Session | Item | Was | Now |
| --- | --- | --- | --- |
| eb3s4 | v2 | In ___ we read stories and write in English. | In ___ we read stories and write about them. We also learn a language. |
| l5s3 | v12 | I do not ___ the day, but I remember the bus. | The day is not in my mind any more, but the bus is. I do not ___ the day. |
| l6s7 | v10 | Jim and Katy are going to have a baby, so they are not ___ anywhere. | Jim and Katy expect a baby, so they are not ___ to move to another city. |

Not a fault: l3s2 v8, "Food from Thailand is ___" with the answer Thai. The check flagged it
because Thai sits inside Thailand, but the country name is the point of the question - it tests
forming the adjective from the country, and the distractors are wrong formations of it.

## 3. Decks with no readable text - 14 sessions, and what is really wrong

eb2s1, eb3s3, eb3s6, fu4s1, fu4s2, fu4s3, l3s1, l3s2, l4s4, l4s6, l5s6, l5s7, l7s2, l8s1.

The decks are not the problem. Every deck file in hand has a real text layer - between 36 and
330 text runs per deck, measured by opening the pptx files themselves. The reason these
sessions read as picture-only is that twelve of the fourteen do not carry their deck at all:
they are the older class-built sessions, with no deck parts in the file and no deck folder on
the platform, so there is nothing to read rather than nothing readable. l4s6 and l7s2 do carry
deck parts and their decks have text, so those two can be re-extracted from the deck as it
stands. The twelve need the same rebuild the 21 corrected sessions went through, deck by deck.

Consequence for this audit: for those 14 sessions a vocabulary question may be taught by a
picture, so no item in them is called untaught. Everywhere the deck has text, the tested word
appears in it.

## 4. Read as a teacher

The items hold up. In the sample read line by line the distractors are real learner errors
rather than filler (recklessness / reckless / recklessly; blocks / streets / corners; subjects /
classrooms / teachers), each carries a reason that says why it is wrong, and the answer is
reachable from the question. The four in item 2 were the only self-answering questions found.

## 5. Recorded, not a question fault

The recording of l4s7 line s02 that I measured on 26 December was at natural speed ("gonna",
1.1 s for the whole question) while its part is labelled "broken up, slowly", and its head
carried the previous line, "Oh, that's right.". The file live that evening is a different
recording: it says only the question, enunciated slowly. So both points were true of the older
recording and are worth re-checking only if that file changes again.
