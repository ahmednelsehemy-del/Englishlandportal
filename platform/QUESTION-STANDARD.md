# Question-writing standard for Grammar and Vocabulary items

Set by Ahmed on 19 December 2026, after reviewing EB3 Session 3. It applies to every Grammar and
Vocabulary item in every session, and to every new session from its first draft. A session that
does not meet it is not finished.

## The test that decides everything

Take the story away. If the item can still be answered, it is measuring the form and the word, which
is the point. If removing the lecture, the reading, the recording or the characters' names makes the
item unanswerable, it was measuring recall of the lesson and it has to be rewritten.

## Grammar items

1. Exactly one option is grammatically correct in the blank. Not "the best one": the only one that
   English allows.
2. Every other option is a real learner error of form, not a different meaning. The distractors are
   the mistakes students actually make: a contraction where a possessive is needed, an object
   pronoun before a noun, a missing possessive marker, a plural verb with a singular subject, a
   question word that needs a different word order.
3. The context must not give the answer away. A name, a family relation or a detail from the lecture
   cannot be the only way to choose: if the student can answer because Leo is a boy, the item is
   testing what he remembers about Leo.
4. No tag may announce the answer type. Labels such as "Possessive adjectives", "The 's",
   "Short answers" tell the student which rule to apply before he reads the sentence, so they are
   removed. The context label names the scene ("In the living room"), never the grammar.
5. Two defensible answers means the item is rewritten, not patched.

## Vocabulary items

1. The word is tested in a sentence the student has not met in the lecture or the reading. A sentence
   copied from the lesson measures memory of the lesson.
2. Meaning, use or collocation is what is tested, and the sentence must make the choice depend on
   the word, not on a detail of the story.
3. Distractors are the same type of word as the answer: family nouns against family nouns, household
   objects against household objects, and every one of them plausible in that position.
4. A definition-style item is allowed only when the sentence still tests meaning, and never when the
   sentence itself contains the answer.

## Every item carries its reasons

Each item stores a reason for every wrong option, in the item's own data:

```
{ "id": "g1", "ctx": "In the living room",
  "q": "This is my brother. ___ name is Sam.",
  "o": ["His", "He's", "Him", "His's"], "a": 0,
  "why": { "en": "...", "ar": "..." },
  "w": ["", "He's is the contraction of he is, so a verb would stand where a possessive is needed.", "...", "..."] }
```

`w` is aligned to `o`; the correct option's slot is empty. The results review shows the reasons for
the options that are not the answer, so a student learns why his own choice fails.

## Checklist before a session ships

- [ ] Every grammar item has exactly one grammatical option.
- [ ] Every distractor is a form error that a learner really makes, and its reason is written.
- [ ] No item can be answered from the story, the reading or a character's name alone.
- [ ] No tag or label announces the answer type.
- [ ] Every vocabulary item is in a sentence that is not from the lecture or the reading.
- [ ] Vocabulary distractors are the same type of word and plausible.
- [ ] No option uses a word the session did not teach.
- [ ] No item has two defensible answers.
- [ ] Both ambiguity questions asked and answered honestly: is it measuring the rule or the story, and is another answer also right?
- [ ] The reasons for the wrong options are stored with the item.

## The rest of his wording, added 19 December 2026

Two more rules came with the examples below, and they gate delivery.

**No untaught words in the options.** Every option has to be a word the session itself taught. His
review of the old EB3 Session 3 found "mother" demanded as an answer when only "mom" had been taught,
and options built from words the session never taught: nephew, grandpa, family tree. An option a
student cannot have learned is not a distractor, it is a trap.

**The ambiguity gate, asked twice before any item ships.**
1. Does this measure the rule or the word itself, or does it measure the story?
2. Is there another answer that is also right?

If either answer is uncomfortable, the item is rewritten, not patched.

### His own examples, verbatim

Grammar:
- "This bag is ___." (mine / my / I / me) — mine
- "The ___ toys are on the floor." with a picture of two children (children / childrens / children's / child's) — children's
- "___ coming to class today?" (Who's / Whose / Who / Whom) — Who's
- "Sara and ___ brother are here." (her / hers / she / her's) — her

Vocabulary:
- "My father's sister is my ___." (aunt / cousin / grandmother / sister) — aunt
- "I put my books in my ___ and go to school." (bag / photo / family / band) — bag
- "We take a ___ of our family at the park." (photo / cousin / uncle / sister) — photo

Forbidden in a vocabulary item: recall-of-fact questions such as who Liz is or how old she is. Those
belong in Listening and Reading, where the point is understanding what was heard or read.

## Status

- EB3 Session 3: rewritten to this standard on 19 December 2026. 24 items, all rewritten, none
  removed; each carries a reason for every wrong option.
- Other built sessions: queued for the same sweep.
