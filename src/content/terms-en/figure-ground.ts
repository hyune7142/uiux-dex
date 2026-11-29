import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "figure-ground",
  tagline: "We split what we see into front (figure) and back (ground) and focus on the front",
  summary:
    "The principle that people perceive what they see by splitting it into the figure in front and the ground around it. NN/g explains that \"Users perceive interface design elements that differentiate the foreground (figure) from the background (ground) as something to focus on or interact with\", and IxDF describes it as \"how humans perceive an image as they separate it into the figure—foreground—and ground—background\". The classic example is a picture like Rubin's vase (a black vase or two faces looking at each other), which is seen as only one of the two and never both at the same time (IxDF).",
  usage: [
    "When a window appears, darken or blur the rest of the screen to make the window the focus (The Decision Lab). Add depth with shadows and layering so a card or modal window rises from the flat background (IxDF).",
    "Separate with contrast: contrast of color and shape between figure and ground — like a blue search button on a white background, or text over a large, muted photo — helps people find what matters (IxDF). When there are several objects, the smaller one is often seen as the figure (The Decision Lab).",
    "Correcting a common misconception: figure-ground and multistability (two interpretations alternating, like Rubin's vase) are not the same thing. Usually figure and ground are stable, and they alternate only in ambiguous pictures (IxDF).",
    "When you place text over a photo, contrast wavers with the photo's light and dark areas — keep text contrast at 4.5:1 (WCAG 1.4.3) everywhere the text sits (this dictionary's note).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "The Gestalt principles are a set of principles about how we group what we see; figure-ground is the one among them that separates front from back." },
    { slug: "backdrop", diff: "A backdrop is a UI component, the translucent layer covering what's behind an overlay window; figure-ground is the reason the window appears to rise to the front (the figure) thanks to that layer (The Decision Lab — darken or blur what's behind)." },
    { slug: "modal", diff: "A modal is a window component that blocks the screen behind and takes a response; figure-ground is the perceptual principle that makes the window look like it's in front. Darkening what's behind is only a visual signal; actually blocking it is the job of inert and aria-modal." },
  ],
  wrong: [
    { text: "Show the modal in the same color as the screen behind, with no shadow", why: "Without contrast between figure and ground, it's hard to tell what's in front (IxDF — separate with contrast)." },
    { text: "Just put a layer behind it", slug: "backdrop", why: "You only get the layer component. Actually blocking the screen behind and moving focus into the window must be stated separately." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a perceptual principle. On screen it shows up as contrast (color, brightness), shadows and layering, and a layer that darkens or blurs what's behind.",
      "The covering layer is dialog::backdrop or a position: fixed layer (e.g. rgb(0 0 0 / 0.4)); blur is backdrop-filter: blur().",
    ],
    aria: [
      "Darkening is only a visual signal — block the screen behind with showModal() or inert, and give the window aria-modal=\"true\".",
      "Text over photos needs a contrast of at least 4.5:1 (WCAG 1.4.3).",
    ],
    keyboard: ["If it's a modal window, Esc closes it, and on close focus returns to the button that opened it (WAI-ARIA APG dialog pattern)."],
  },
};

export default term;
