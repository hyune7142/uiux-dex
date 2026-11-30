import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "status-dot",
  tagline: "A colored dot + label that shows a state such as on, off or error",
  summary:
    "A small colored dot beside a name that shows the current state of that thing (online, away, offline; OK, under maintenance, outage). The green dot on the corner of a profile picture and the '● OK' in a server list are this. Carbon Design System says that people who have trouble telling colors apart miss a state shown by color alone, so combine two or more of color, shape and symbol and add a text label, and that a single screen should not have more than 5–6 kinds of status. Unlike a badge, which signals a count or something new, a status dot always shows 'what state is it in right now'.",
  usage: [
    "Presence in messengers and collaboration tools, the operating state in lists of servers, services and devices, and the processing state in lists of orders and jobs.",
    "Put text such as 'OK' or 'Outage' next to the dot. In a tight spot with no room for text, vary the shape (filled circle, hollow circle, triangle) and give it a name with hidden text.",
    "Use meanings consistently across the whole interface, such as red = error, yellow = warning, green = OK, gray = off.",
  ],
  confusables: [
    { slug: "badge", diff: "A badge signals news that goes away once checked, like '3 new notifications' or 'NEW'. A status dot always shows the thing's current state, like 'Online' or 'Outage'." },
    { slug: "avatar", diff: "An avatar is a photo or initials that represent a person. A status dot sits on the corner of that avatar and shows whether the person is online." },
    { slug: "tag", diff: "A tag is a label for a classification that doesn't change, like 'Design'. A status dot shows the current state with a colored dot + text." },
    { slug: "use-of-color", diff: "Not relying on color alone (WCAG 1.4.1) is the basis for not conveying status with a colored dot alone but adding shape and text." },
  ],
  wrong: [
    { text: "Put a red dot next to the server name", slug: "badge", why: "It looks like a new-items badge, and showing status by color alone means people who have trouble telling colors apart miss it. Say 'status dot + text label'." },
    { text: "Show online status on the profile picture", slug: "avatar", why: "Only the avatar gets decorated, and the state's name tends to be left out. Say 'status dot on the avatar's corner + hidden text \"Online\"'." },
  ],
  anatomy: {
    markup: [
      "Dot (<span aria-hidden> or svg) + a text label. When there's only a dot, use hidden text (sr-only) such as 'Online'.",
      "The dot has at least 3:1 contrast against the background; on top of an avatar, give it a white ring so it stands apart.",
    ],
    aria: [
      "It's a display only, so it gets no role. Its name is given in text.",
      "If it changes in real time, announce only the fact that it changed with role=\"status\" (polite).",
    ],
    keyboard: ["There is no keyboard interaction. If a state needs more explanation, make the whole row a link or button, not the dot."],
  },
};

export default term;
