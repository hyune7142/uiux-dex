import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hover-card",
  tagline: "A preview card that appears when you hover over a link",
  summary: "A small card that appears beside a user name or link shortly after you hover over it or it gets focus. It holds content to 'preview before clicking through', such as a profile photo, bio and follower count. It's larger than a tooltip and can contain photos and links, but since it's extra information that appears only on hover, phone and screen reader users may not see it — so don't put essential information in it, and make pressing the link itself lead to the same content. Once open, the card must stay when you move the mouse onto it and close with Esc (WCAG 1.4.13).",
  usage: [
    "To preview a person's name, repository or document link in text before you click through (profile cards in GitHub and Slack).",
    "So it doesn't pop up for every passing mouse, wait about 0.5 seconds before opening and about 0.3 seconds before closing.",
    "Put only 'nice to have' content in it. If it must be seen, also put it on the page behind the link.",
  ],
  confusables: [
    { slug: "tooltip", diff: "A tooltip is one line of text, such as a button's name, with nothing to press inside. A hover card is a large preview card with a photo, bio and links, and you can move the mouse onto it to press the links inside." },
    { slug: "popover", diff: "A popover opens when pressed and closes when you press outside. A hover card appears without pressing, just on hover or focus (pressing goes to the link)." },
    { slug: "avatar", diff: "An avatar is a small round photo representing a person. A hover card is the profile preview that appears when you hover over that avatar or name." },
    { slug: "card", diff: "A card is a content panel always placed in the page. A hover card floats up only briefly when you hover over a link." },
    { slug: "toggletip", diff: "A toggletip opens only when you press its button and closes when you press it again. A hover card appears just on hover or focus." },
    { slug: "hover-state", diff: "A hover state is the change in the look of the element under the pointer itself; a hover card is the new preview card that appears at that moment." },
  ],
  wrong: [
    { text: "Add a tooltip to the name", slug: "tooltip", why: "You get a one-line text box that can't hold photos or links, and you can't press anything inside it." },
    { text: "Popover when the name is clicked", slug: "popover", why: "It becomes a window that opens on press, clashing with pressing the name to go to the profile. If it previews on hover, say 'hover card'." },
  ],
  anatomy: {
    markup: ["The trigger is a real link <a href>. The card is an overlay attached beside it (popover=\"hint\"/\"manual\" or an absolutely positioned box).", "Add delays when opening and closing (about 500ms to open, about 300ms to close)."],
    aria: ["Since it's extra information seen only with a mouse, also put the key content behind the link.", "If the card contains links, make it a plain region rather than role=\"tooltip\"; you can link a short summary to the link with aria-describedby."],
    keyboard: ["It appears when the link gets focus. Esc closes only the card.", "Place it right after the link in the order so Tab can move into the links inside the card."],
  },
};

export default term;
