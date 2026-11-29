import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "tooltip",
  tagline: "A one-line description that appears on hover or keyboard focus",
  summary: "A short description that appears next to an element when you hover over it or it receives keyboard focus. It contains only text with nothing to press, and disappears when the pointer or focus leaves.",
  usage: [
    "To give the name of an icon-only button ('Delete', 'Share').",
    "For a supplementary note of about one line. If you need links or buttons, use a popover.",
    "Touch screens have no hover, so do not deliver important information through a tooltip alone.",
    "Data points in a chart use a chart tooltip, not a regular tooltip — multiple values, grouping along an axis and press-to-pin are different (T-18).",
  ],
  confusables: [
    { slug: "popover", diff: "A tooltip is one line of text that appears on hover or focus, with nothing to press. A popover opens when pressed and can contain buttons." },
    { slug: "label", diff: "A label is a name always visible next to an input field. If a field's name is only in a tooltip, it is normally hidden and cannot do the job of a label." },
    { slug: "coachmark", diff: "A coach mark is guidance the app shows first to point out a feature to first-time users; a tooltip is a one-line name that appears every time you hover or focus." },
    { slug: "icon-button", diff: "An icon button is the button you press; a tooltip is the name tag that shows that button's name. Give the icon button its own aria-label as well." },
    { slug: "hover-card", diff: "A hover card is a large preview card with a photo, bio and links, and the links inside can be clicked. A tooltip is one line of text with nothing to press." },
    { slug: "toggletip", diff: "A toggletip looks like a tooltip but opens only when a button is pressed, closes when pressed again or with Esc, and can contain interactive elements (Carbon). A tooltip is short text that appears on hover or focus." },
    { slug: "kbd", diff: "A keyboard key indicator is a text element that shows the key to press in the shape of a keycap. It is used when writing a shortcut inside a tooltip." },
    { slug: "chat-bubble", diff: "A chat bubble is one message that stays in the conversation history. A tooltip is a description that appears briefly on hover or focus; even if it is called a 'bubble', it is not a conversation." },
    { slug: "chart-tooltip", diff: "A chart tooltip shows multiple values for a data point, and is grouped along an axis or pinned by pressing. A tooltip is a one-line description attached to a button or icon. Libraries name them differently too — MUI ChartsTooltip, shadcn ChartTooltip." },
  ],
  wrong: [
    { text: "Show a help popover", slug: "popover", why: "You get a popover that opens only when pressed. If it's a short description that appears just on hover, it's a tooltip." },
    { text: "Put the description in a title attribute", why: "The browser's default bubble does not appear on keyboard focus and shows up late, so it does not do the job of a tooltip properly." },
  ],
  anatomy: {
    markup: ["A trigger button + a role=\"tooltip\" element. The button points to the tooltip with aria-describedby.", "Do not put focusable elements inside the tooltip."],
    aria: ["role=\"tooltip\" is a description. An icon button that needs a name gets its own aria-label as well."],
    keyboard: [
      "It appears when focus arrives and disappears when focus leaves. It must be dismissable right away with Esc.",
      "It must not disappear when the pointer moves onto the tooltip (WCAG 1.4.13 Content on Hover or Focus).",
    ],
  },
  libraryNotes: {
    "swiftui:.help(_:)": "macOS and visionOS",
    "compose:TooltipBox + PlainTooltip": "Experimental API (opt-in required)",
  },
};

export default term;
