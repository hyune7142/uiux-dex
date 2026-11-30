import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "media-object",
  tagline: "A two-part box with an image on one side and text on the other",
  summary:
    "A two-part box with an image (a photo, icon or avatar) on one side and descriptive text on the other. MDN's layout cookbook (Media objects) calls it a pattern seen all over the web, gives a social media post as the example, and lists as requirements: stacked on phones and two columns on desktop, the image on the left or right, small or large, nestable, and not overlapping the following content whichever side is longer. The example is built with grid and sets the image column to fit-content(200px), so a small icon takes only its own size while a large image stops at 200px and shrinks; it places the two columns when the screen is wider than 500px and flips left and right with a media-flip class. Salesforce Lightning Design System (version 1, the Media Objects utility) also separates an image column (slds-media__figure) from a body column (slds-media__body), with a variant that puts the image on the opposite side and a variant that stacks the two columns on narrow screens.",
  usage: [
    "When items with one image beside text repeat — MDN gives social media posts as the example.",
    "On narrow screens, stack them with the image above and the text below (MDN, SLDS).",
    "If the image is decorative, alt=\"\"; if it has meaning, give that meaning as alternative text — this dictionary's note.",
  ],
  confusables: [
    { slug: "card", diff: "A card is a single panel holding one thing's photo, title and summary. A media object is a layout of image column + text column, usable inside a card or on a list row without a card — this dictionary's note." },
    { slug: "comment", diff: "A comment is a component with fixed content, such as author, time, body and replies. Its appearance (text beside an avatar, a reply nested inside) can be built with the media object layout — MDN says media objects can be nested." },
    { slug: "list", diff: "A list is a group of same-shaped rows laid out top to bottom (ul, ol). A media object is the inner layout of one of those rows (image + text) and can be used on every list row — this dictionary's note." },
  ],
  wrong: [
    { text: "Make it a card", slug: "card", why: "You get a bordered panel, and the image tends to go on top. For text placed beside an image, say 'media object'." },
    { text: "Float the image left and wrap the text around it", why: "You get text that flows under the image and wraps around it. To separate an image column and a text column, say 'media object'." },
  ],
  anatomy: {
    markup: [
      "Wrapper → image column (<img>) + body column (heading, text, optional footer). display: grid; grid-template-columns: fit-content(200px) 1fr (MDN example).",
      "To swap sides, flip only grid-template-areas (MDN media-flip).",
    ],
    aria: ["The layout itself needs no ARIA. This dictionary's demo: even when the image moves to the right, the document order (image → text) stays the same."],
    keyboard: ["The layout itself has no key controls. The demo's options are radio buttons (←/→) and checkboxes (Space)."],
  },
};

export default term;
