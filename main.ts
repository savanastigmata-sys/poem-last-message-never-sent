// A Poem for the Last Message You Never Sent
// make.fun bounty u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
// The program writes ONE poem, in English, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The poem is original work, drafted with AI. It is deterministic: every run
// writes the exact same bytes, so the grader's two runs agree.
//
// The poem: an apology to a father who died before it could be sent. The
// sender re-types it every year on his birthday, then deletes it — because
// sending it would reach a stranger on a reassigned number. The unsent
// message is kept, not sent, and the keeping is the message.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `Dad, I wrote it the night you died:
"I'm sorry. I should have called."
I never sent it. I couldn't.
Your number still sits in my phone,
first in my favorites, first in my contacts,
and every year on your birthday
I type it again, word for word,
then I press delete, because the only thing
worse than never saying sorry
is hearing a stranger say
the number you dialed is no longer in service.
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outputDir, "entry.txt");

// Gate (sealed scorer): entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Fail loudly here so a bad poem
// never reaches the judge.
const chars = [...POEM].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`poem is ${chars} characters, must be 1-1000`);
}
if (POEM.trim().length === 0) {
  throw new Error("poem is only white space");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outFile, POEM, "utf8");
console.log(`wrote ${outFile} (${chars} characters)`);
