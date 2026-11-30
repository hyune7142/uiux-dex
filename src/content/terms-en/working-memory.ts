import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "working-memory",
  tagline: "A mental scratchpad that briefly holds and works with information",
  summary:
    "The cognitive system that briefly holds and works with the information needed while doing a task. Laws of UX: \"A cognitive system that temporarily holds and manipulates information needed to complete tasks\"; The Decision Lab writes that it differs from short-term memory, which only stores information briefly. NN/g likens it to a buffer or scratchpad holding information relevant to the current task, and to an egg carton with only a few slots. The name was coined by Miller, Galanter and Pribram (1960, according to The Decision Lab), and it became widely established through the experiments and model of Baddeley & Hitch (1974) (NN/g, The Decision Lab).",
  table: {
    head: ["Source", "Capacity of what", "Figure"],
    rows: [
      ["Laws of UX — Working Memory", "Working memory", "4–7 chunks, each fading after 20–30 seconds"],
      ["Miller (1956) — Miller's law", "Short-term memory", "7 ± 2"],
      ["The Decision Lab — Working Memory", "Working memory", "Miller's number was inflated by chunking, and later research reduced it to 4"],
      ["NN/g — Working Memory and External Memory", "Working memory", "The exact size varies from person to person (rising with education and IQ, and the opposite with age)"],
    ],
  },
  usage: [
    "The figures differ by source (table above). This dictionary doesn't settle on any one of them — what they share is that it's 'only a few'. NN/g distinguishes Miller's 7 as a rough capacity of short-term memory, not working memory, and explains working memory as a task-centered concept that ties perception, attention and memory together under one task. Laws of UX, on the other hand, writes that most theorists today use working memory to replace or include short-term memory.",
    "When users forget information from an earlier step midway, it's not because they're careless but because the screen made them hold more than their heads can hold (NN/g). The system, not the user, carries the memory burden: carry the necessary information over from screen to screen, and make already-seen things recognizable with visited link colors and breadcrumbs (Laws of UX).",
    "Provide external memory — tools or UI features where users themselves store and retrieve information needed during a task (NN/g). Comparison tables and putting candidates in a shopping cart are examples. Tools that store information, like favorites and wish lists, also help people recognize instead of recall (NN/g, the recognition and recall article). On a small screen the 'paper' is small and earlier paragraphs aren't visible, so the same understanding takes longer (NN/g).",
    "The working memory of the people building it may be larger than users' — a flow the team finds easy can be overwhelming for real users (NN/g).",
  ],
  confusables: [
    { slug: "millers-law", diff: "Miller's law (7±2) is the capacity of short-term memory, which holds things briefly; working memory is a system that holds and also works with things while doing a task. Capacity also differs by source: Laws of UX writes 4–7 chunks and 20–30 seconds for working memory, The Decision Lab writes 4." },
    { slug: "cognitive-load", diff: "Cognitive load is the burden a screen puts on the mind, and working memory is the container that burden is placed in (NN/g)." },
    { slug: "comparison-table", diff: "A comparison table is UI that places several products side by side, and working memory is the resource that runs short when doing that comparison in your head. A comparison table is external memory that stands in for working memory (NN/g, Laws of UX)." },
    { slug: "recognition-over-recall", diff: "Recognition rather than recall is a design principle saying 'let people see and choose', and working memory is the resource saved by doing so. Laws of UX gives design that supports recognition as a way to save working memory." },
  ],
  wrong: [
    { text: "Show product details only one at a time", why: "Making people compare by going back and forth between details forces them to hold the previous product's values in their heads — the working-memory burden grows." },
    { text: "Cut the menu down to 7 items or fewer", slug: "millers-law", why: "A visible menu doesn't need to be remembered. The working-memory burden arises when people have to hold on to information that isn't visible." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a cognitive system. On screen it shows up as external memory (comparison tables, saving items, summaries of previous steps), visited-link distinction and breadcrumbs.",
      "Show values from previous steps as text on the next screen too — so users don't have to remember and re-enter them.",
    ],
    aria: ["WCAG 3.3.7 (Redundant Entry): don't make people re-enter information they already entered in the same process.", "Don't rely on information that disappears after a while — if it's essential, let people extend or turn off the time limit, as in WCAG 2.2.1."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
