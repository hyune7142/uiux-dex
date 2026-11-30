import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "visited-link",
  tagline: "A state that marks links you've already visited in a different color",
  summary:
    "The state that shows links the user has already visited differently from those not yet visited. Nielsen Norman Group (Jakob Nielsen, 2004): when the same link color is used for visited and new destinations, people get lost and move in circles — use different colors for the two. MDN :visited: matches links the user has visited. For privacy reasons, the styles you can change with this selector are very limited: only color properties such as color, background-color, border-color, outline-color and text-decoration-color (fill and stroke for SVG) work, and opacity is ignored.",
  usage: [
    "In places where you open several items one after another, like article lists and search results, it helps you avoid reopening ones you've already seen (Nielsen Norman Group: it reduces getting lost and moving in circles).",
    "The CSS order is :link → :visited → :hover → :active (LVHA). That's because the user-action pseudo-classes that come later (:hover, :active) override a :visited of the same specificity (MDN).",
    "MDN: getComputedStyle always returns the unvisited color, and querySelector(':visited') always returns an empty result — mark visits with CSS color only.",
    "If they're distinguished only by color, people who have trouble telling colors apart can't see the difference. Distinguish the links themselves with underlines too, and use the visited color as a secondary cue (this dictionary's note).",
  ],
  confusables: [
    { slug: "link", diff: "A link is the element itself that takes you to another address, and a visited link is that link's state when it points somewhere you've already been (:visited)." },
    { slug: "hover-state", diff: "Hover is how it looks with the pointer on it now, and a visited link is a color based on your history of having been there. When both apply, :hover wins because of the CSS order (LVHA) (MDN)." },
  ],
  wrong: [
    { text: "Fade read articles and add a 'Read' label", why: "MDN: :visited can change only colors — not opacity, text or icons. To add a read badge, you have to store reading history separately on the server or in storage." },
    { text: "Make all links one color", slug: "link", why: "Visited and new places get the same color, and as Nielsen Norman Group says, people get lost and move in circles." },
  ],
  anatomy: {
    markup: ["a:link { color: … } a:visited { color: … } a:hover { … } a:active { … } — LVHA order (MDN).", ":visited matches only <a> and <area> elements with an href (MDN)."],
    aria: ["The visited mark is just a CSS color, so it isn't announced separately with ARIA (this dictionary's note)."],
    keyboard: ["Keyboard use is the same as for regular links — Tab to focus, Enter to follow."],
  },
};

export default term;
