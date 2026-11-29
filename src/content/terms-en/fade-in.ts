import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "fade-in",
  tagline: "An entrance that appears in place by changing only opacity",
  summary: "An entrance effect where an element gradually becomes visible in place, starting from transparent. With no movement it is the calmest, and it can be used even under a reduced-motion setting.",
  usage: [
    "To keep images or content from popping in abruptly once they have loaded.",
    "When the position stays the same and you only need to signal presence, as with the dark backdrop of an overlay window.",
    "Keep it short (150–300ms). Longer feels slow.",
  ],
  confusables: [
    { slug: "scale-in", diff: "A scale-in changes size along with opacity (e.g. 95%→100%). A fade-in changes only opacity, in place." },
    { slug: "fade-up", diff: "A fade-in changes only opacity; a fade-up also rises slightly from below along with the opacity change." },
    { slug: "slide-up", diff: "A fade-in appears in place; a slide-up pushes in from below without an opacity change." },
    { slug: "stagger", diff: "A fade-in is the name of an effect; a stagger is an ordering rule that brings several elements in one after another with a time offset." },
    { slug: "ease-in", diff: "Ease in is a curve that describes 'at what speed' something moves (starting slow and speeding up); fade in is the name of an effect that 'appears'. They are confused because both contain 'in'." },
    { slug: "fade-out", diff: "A fade-out moves the same opacity in reverse (visible → transparent) and disappears." },
    { slug: "crossfade", diff: "In a crossfade, the new item fades in at the same spot while the old one disappears, so it 'changes'. A fade-in only appears." },
  ],
  wrong: [
    { text: "Make it appear smoothly", slug: "fade-up", why: "A fade-up that rises upward is likely to be added. If it stays in place, say 'fade in, no movement'." },
    { text: "Make it slide in softly", slug: "slide-up", why: "You may get a slide that pushes in." },
  ],
  anatomy: {
    markup: ["Only opacity moves — it does not trigger a layout recalculation, so it is the lightest.", "Hiding with visibility or display makes the transition invisible, so use opacity."],
    aria: ["No ARIA attributes are needed. Screen readers still read it while it is transparent, so handle content that must be hidden separately."],
    keyboard: ["No key interaction. Make sure an element in its transparent state does not receive focus."],
  },
  libraryNotes: {
    "compose:fadeIn()": "The enter transition of AnimatedVisibility",
  },
};

export default term;
