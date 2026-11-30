import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "badge",
  tagline: "A small marker, like a number or dot on an icon's corner, that signals status",
  summary:
    "A small marker attached to the corner of an icon or name that signals an unread count ('3'), something new (a dot) or a status ('Shipping'). Material Design 3 divides them into a small dot with no number and a large badge that holds a number. It only displays; it can't be pressed itself.",
  usage: [
    "The unread count on a notification, cart or message icon. Shorten large numbers, like '99+'.",
    "A short status tag on a list row, like 'New' or 'Shipping'.",
    "Hide it at 0. Badges that stay up all the time get ignored, so attach them only to things that are really new.",
  ],
  confusables: [
    { slug: "pulse", diff: "A pulse is a motion where opacity rises and falls to signal that something is in progress. The effect of a ring spreading out and fading around a badge is called ping in Tailwind CSS — the badge is the marker (the part), and those two are motions applied to it." },
    { slug: "chip", diff: "A chip is a button you press to filter or to add and remove things; a badge only displays a number or status." },
    { slug: "label", diff: "Design systems also call status tags 'labels' or 'tags', but in this dictionary a label is the name of an input field. If it's a small tag that signals status, call it a badge." },
    { slug: "social-proof", diff: "Social proof is the principle of seeing what others chose and choosing the same; a badge is the small tag UI that carries that signal ('Best', 'Popular')." },
    { slug: "von-restorff-effect", diff: "The von Restorff effect is the principle that the one thing that's different stays in the eye and in memory; a badge is a small marker that uses that principle to make new things and status stand out. Put badges everywhere and the effect disappears." },
    { slug: "avatar", diff: "An avatar is a picture that represents a person; a badge is the count or status marker attached to its corner (an online dot, a notification count)." },
    { slug: "status-dot", diff: "A status dot always shows the current state, like 'Online' or 'Outage'. A badge signals new things and counts that go away once checked." },
    { slug: "notification-center", diff: "A notification center is the notification list itself, opened by pressing the bell button that carries the badge. The badge only signals the unread count." },
    { slug: "tag", diff: "A tag is that item's category, like 'Design' or 'Mobile', so it stays attached. A badge signals counts and new things and disappears once checked." },
    { slug: "added-to-cart", diff: "An added-to-cart confirmation is a confirmation step that shows the product just added and the next paths. Nielsen Norman Group says a badge on the cart icon alone isn't enough and recommends using the two together." },
    { slug: "preattentive-attributes", diff: "Preattentive visual properties are qualities like color, shape and position that are perceived before you search; a badge is a small marker that uses those qualities to make new things and status pop out. This dictionary's note: it should pop out through shape and position too, not just color." },
    { slug: "fake-scarcity", diff: "Fake scarcity is a dark pattern that dresses up markers like '1 left' or 'Almost sold out' to differ from the real stock. A badge is just the UI that attaches such markers — this dictionary's note." },
  ],
  wrong: [
    { text: "Show a toast on the notification icon", slug: "toast", why: "You get a notification strip that pops up briefly and disappears. If it's a number that stays on the icon, it's a badge." },
    { text: "Put a chip next to the notification button", slug: "chip", why: "You get a pill button you can press. If it's a small marker that only signals a count, it's a badge." },
  ],
  anatomy: {
    markup: [
      "A small <span> inside the icon button, placed in the corner with position: absolute. Fix the width of numbers with tabular-nums.",
      "A dot badge is 6–8px in diameter; a numeric badge is a pill 16–20px tall.",
    ],
    aria: [
      "The badge text alone doesn't say what it's a count of — put the number in the button's name (aria-label=\"Notifications, 3 unread\") and make the badge aria-hidden.",
      "If the moment a new notification arrives needs to be announced, announce it separately with role=\"status\". Don't convey meaning with color (red) alone.",
    ],
    keyboard: ["The badge itself has no keyboard interaction. The button it's attached to is reached with Tab, and that button's name must include the count."],
  },
  libraryNotes: {
    "shadcn:Badge": "The examples are only the text-tag kind — the document has no example of a number on an icon's corner",
  },
};

export default term;
