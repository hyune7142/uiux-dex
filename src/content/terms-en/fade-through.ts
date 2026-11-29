import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fade-through",
  tagline: "Switching between top-level screens with a fade instead of sliding",
  summary:
    "A transition that, when moving between an app's or site's top-level destinations (Material's examples: bottom tabs, the navigation bar), changes screens with a fade rather than moving or sliding them. Material Design 3 and Fluent 2 call it the 'Top level' transition. Fluent 2 says top-level elements are large and take up much of the screen, so use a quick fade instead of moving or sliding UI elements. Material goes a step further: the incoming screen appears after the outgoing screen has fully disappeared (no overlap), and it calls this 'fade through' — in Material Design 2, the incoming item scales from 92% to 100% as it appears. The absence of overlap is Material's description; Fluent does not say whether the screens overlap.",
  table: {
    head: ["Source", "Name", "Source description (summary)"],
    rows: [
      ["Material Design 2", "Fade through", "Between elements without a strong relationship. The outgoing one disappears first, and the incoming one appears while scaling 92%→100%. Example: tapping a bottom navigation destination"],
      ["Material Design 3", "Top level", "Between top-level destinations (navigation bar, rail, drawer). The incoming screen appears after the outgoing screen quickly disappears"],
      ["Fluent 2", "Top level", "Between pages and destinations. Use a quick fade instead of moving or sliding large elements (does not say whether they overlap)"],
    ],
  },
  usage: [
    "When moving between top-level screens, as with a bottom tab bar or a navigation rail (Material Design 2 and 3; Fluent 2 says between pages and destinations).",
    "Material Design 2 gives the reasons fade through suits bottom navigation destinations: destinations may have little relationship to each other, and it does not mislead users into thinking they can swipe sideways between them.",
    "Material Design 2's container transform also has a 'fade through variant' — used to reduce how much of the overlapping, semi-transparent scene is visible.",
  ],
  confusables: [
    { slug: "crossfade", diff: "By Material's definition: in a crossfade, disappearing and appearing happen at the same time so the two briefly overlap; in fade through, the new item appears only after the old one has fully disappeared, so they do not overlap. Fluent 2's Top level transition is described only as a quick fade and does not make this distinction." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is a component; this transition is the fade used when tapping its tabs changes the top-level destination (Material Design 2 and 3's example; Fluent 2 only says moving between pages and destinations)." },
  ],
  wrong: [
    { text: "Switch screens with a smooth overlap", slug: "crossfade", why: "You get a crossfade that overlaps as both change at once. To make the new screen appear only after the old one has fully disappeared, say 'fade through'." },
    { text: "Make it slide sideways when switching tabs", why: "You get a sliding transition (Material Design 3's Lateral), which can mislead users into thinking they can swipe sideways." },
  ],
  anatomy: {
    markup: [
      "Start the new screen after the old screen's fade out ends — new screen's animation-delay = the old screen's duration.",
      "This dictionary's note: the prompt's 90ms and 210ms are example values chosen by this dictionary (not figures from the Material source).",
    ],
    aria: [
      "After the old screen disappears, remove it from the DOM or make it inert/aria-hidden — so the two screens are not read together.",
      "When the destination changes, move focus to the new screen's heading or announce the heading.",
    ],
    keyboard: ["There is no keyboard interaction. In this dictionary's demo, the 'New screen starts' select box switches between 'after it fully disappears' (fade through) and 'at the same time' (crossfade)."],
  },
};

export default term;
