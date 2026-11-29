import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "full-bleed",
  tagline: "Keeping content to a set width while letting a few items reach the screen edges",
  summary:
    "A layout that keeps the content within a set width in the center and spreads only a few elements (large photos, banded background sections) out to both edges of the screen. The MDN layout cookbook (Grid wrapper) describes it as a pattern that aligns grid content to a central max-width 'wrapper' while letting some items break out and align to the edge of the containing element or the page, and lists the requirement that items can align to the central max-width wrapper, to the outer edges of the grid, or both. The center column sets a maximum size with minmax(), and the two outer columns fill the remaining space with 1fr. The NICE Design System (Full Bleed) describes it as a component that makes the content within span the full width of the page, saying it expands out of any container to span the full width of the screen and is typically used with a background image or colour as a major separator or header. It advises wrapping the content inside in a container so it aligns with other content on the page, meeting WCAG AA contrast for text over background images (4.5:1 for small text, 3:1 for large text), and giving images suitable alt text.",
  usage: [
    "Content in the central max-width wrapper; only the items to spread out reach the outer edges (MDN Grid wrapper).",
    "Use it for promotional or marketing content that needs to draw attention, or for a major separator band. Wrap the text inside the band in a container so it aligns with other content (NICE).",
    "Even though grid lets you place items anywhere, keep the underlying markup in a logical order (MDN accessibility section).",
  ],
  confusables: [
    { slug: "grid-system", diff: "A grid system is an alignment framework of columns, gutters and margins. Full-bleed divides that framework into outer and center columns, keeps most items in the center and brings only some out to the outer edges (MDN Grid wrapper)." },
    { slug: "hero", diff: "A hero is the first-screen section at the top of a page (large heading, primary button). Full-bleed is a layout that widens part of the page to the screen edges regardless of position, and NICE says it is used as a major separator or header — a hero can also be built full-bleed." },
    { slug: "safe-area", diff: "A safe area is the inner boundary that text and buttons must stay within even when things extend to the screen edges; full-bleed is a layout that extends backgrounds and photos to the edges." },
    { slug: "container", diff: "A container is the maximum width of the content (the baseline); full-bleed breaks out of that width to the screen edges." },
  ],
  wrong: [
    { text: "Make the whole page stretch full width", why: "Even the body text may stretch to the screen edges. To widen only some parts to the edges, say 'full-bleed (grid wrapper)'." },
    { text: "Build a hero", slug: "hero", why: "You get only the first-screen section at the top. To widen photos or bands in the middle of the content to the screen edges, say 'full-bleed'." },
  ],
  anatomy: {
    markup: ["Divide the grid columns into outer and center (center minmax(0, max width), outer 1fr); default items go in the center, and only items to spread out reach the outer edge lines (MDN Grid wrapper). Inside a spread band, text is aligned back to the center width (NICE container)."],
    aria: ["The layout itself needs no ARIA. Take care of alt text for spread images and AA contrast for text on backgrounds (NICE)."],
    keyboard: ["The layout itself has no keyboard interaction. The demo's options are radio buttons (←/→) and checkboxes (Space)."],
  },
};

export default term;
