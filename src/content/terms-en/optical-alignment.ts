import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "optical-alignment",
  tagline: "Align things so they look centered to the eye, not by the numbers",
  summary:
    "Nudging an element's position slightly so it looks centered to the eye rather than being at the numerical (geometric) center. Apple's HIG says \"Some icons — especially asymmetric ones — can look unbalanced when you center them geometrically instead of optically\", giving the example of a download icon with more visual weight at the bottom that looks too low when geometrically centered; in that case it says to shift the icon slightly until it looks optically centered, and that if you build the correction into the padding around the icon, simply centering it geometrically will make it optically centered. Carbon says pictograms are \"optically aligned\" to the center of the icon grid inside the bounding box, says to \"optically center in container when necessary\", and among its do's writes \"Always optically center align pictograms in their containers\".",
  usage: [
    "Shift icons whose weight leans to one side, like a download icon, slightly when placing them (Apple HIG example). That a play (▶) icon is the same kind of case is this dictionary's note.",
    "Apple: if you make the asset with the correction built into the padding around the icon, centering it geometrically anywhere makes it optically centered.",
    "Carbon: when placing pictograms in circular or square containers, center them optically when necessary.",
  ],
  confusables: [
    { slug: "optical-size", diff: "Optical size changes a font's shapes (stroke thickness) to suit the text size, and optical alignment shifts a position to suit the eye — both are 'optical', but one is about shape and the other about position." },
    { slug: "balance", diff: "Balance is the principle of spreading weight evenly across the whole screen, and optical alignment fine-tunes one element in place so it looks centered to the eye — Apple describes an asymmetric icon at the geometric center as looking \"unbalanced\"." },
  ],
  wrong: [
    { text: "Center the icon exactly", why: "Flex centering is the geometric center, so an asymmetric icon can look unbalanced (Apple HIG — the download icon example; applying it to ▶ is this dictionary's note). Say 'center it to the eye'." },
  ],
  anatomy: {
    markup: ["After centering, shift it a few px with padding or translate — decide the amount by eye for each icon (this dictionary's note; Apple: add padding)."],
    aria: ["It's a position correction, so the accessibility tree doesn't change. Give icon buttons a name (aria-label) (this dictionary's note)."],
    keyboard: ["It's a position correction, so keyboard behavior doesn't change."],
  },
};

export default term;
