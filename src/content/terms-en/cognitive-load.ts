import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "cognitive-load",
  tagline: "The share of brain power it takes to understand and use a screen",
  summary:
    "The amount of mental resources needed to understand and operate a screen. Laws of UX defines it as \"The amount of mental resources needed to understand and interact with an interface\", and NN/g as \"the amount of mental resources that is required to operate the system\" — more formally, \"slots in working memory\". Cognitive load theory is a learning design theory that John Sweller developed in the late 1980s from research on problem solving and set out in a 1988 paper (Laws of UX, The Decision Lab).",
  table: {
    head: ["Type", "Meaning", "In screen design"],
    rows: [
      ["Intrinsic", "The difficulty of the content itself (The Decision Lab)", "It can't and shouldn't be removed — the effort of taking in new information and keeping hold of your own goals (NN/g, Laws of UX)"],
      ["Extraneous", "The effort caused by the way the content is presented (The Decision Lab)", "The thing to reduce — whatever uses up resources without helping understanding. E.g. several fonts mixed for no meaning (NN/g)"],
      ["Germane (schema building)", "The effort of organizing new knowledge into mental frameworks (schemas) (The Decision Lab)", "The third type in learning theory. The screen-focused explanations from Laws of UX and NN/g cover only intrinsic and extraneous"],
    ],
  },
  usage: [
    "When incoming information exceeds what people can handle, understanding slows down, they miss important things, and they may get overwhelmed and give up on the task (NN/g, Laws of UX). Cognitive load can't be removed entirely — people come to a screen to learn something they don't know (NN/g). What to reduce is extraneous load.",
    "Three things NN/g lists: ① Remove visual clutter — redundant links, irrelevant images, meaningless font styling (links, images and fonts that carry meaning are valuable, and only harmful in excess) ② Build on mental models people already know — using labels and layouts they've seen on other sites means less to learn ③ Offload tasks — images instead of text, re-displaying information entered earlier, smart defaults.",
    "Basic guidelines such as chunking and fast response times are mostly meant to reduce cognitive load too (NN/g). Cognitive load is a concept close to Miller's law (Laws of UX).",
  ],
  confusables: [
    { slug: "working-memory", diff: "Working memory is the container that holds information while you work, and cognitive load is the burden placed in that container. High cognitive load usually means a heavy burden on working memory (NN/g)." },
    { slug: "millers-law", diff: "Miller's law is the capacity limit that short-term memory holds only a few chunks, while cognitive load is the whole burden a screen places on that mind. Laws of UX groups the two as related concepts." },
    { slug: "hicks-law", diff: "Hick's law is a single relationship — the more options there are, the longer it takes to choose — while cognitive load is the sum of all the mental effort of reading, remembering and deciding. This dictionary's note: reducing options is one of several ways to reduce cognitive load." },
    { slug: "progressive-disclosure", diff: "Progressive disclosure is a screen pattern that defers less-used features, and cognitive load is what such patterns aim to reduce. This dictionary's note: deferring what isn't needed now reduces how much has to be handled at once." },
    { slug: "mental-model", diff: "A mental model is the user's belief about how a system works, and cognitive load is the effort it takes to use a screen. Following a familiar mental model means less to learn, so cognitive load goes down (NN/g)." },
  ],
  wrong: [
    { text: "Strip as much information off the screen as possible", why: "If you also remove information users need to know (intrinsic load), they can't do what they came to the screen for. What to reduce is unhelpful extraneous load (NN/g)." },
    { text: "Just cut down the options so people choose faster", slug: "hicks-law", why: "That deals only with time to choose. Cognitive load is the whole effort of reading, remembering and deciding." },
  ],
  anatomy: {
    markup: [
      "It's a design principle, not a UI component. On screen it shows up as less decoration, re-displaying earlier steps' values, defaults and familiar layouts.",
      "Use emphasis (bold, color) only where it means something — meaningless font changes are extraneous load (NN/g).",
    ],
    aria: ["WCAG 3.3.7 (Redundant Entry): don't make people re-enter information they already entered in the same process — prefill it or let them select it."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
