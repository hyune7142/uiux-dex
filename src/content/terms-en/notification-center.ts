import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "notification-center",
  tagline: "A list that keeps past notifications and manages read and unread",
  summary:
    "A list that opens when you press the bell (🔔) button, collecting the notifications that have come in (comments, approval requests, delivery updates) newest first and showing which are read and unread. Notifications that briefly appeared and disappeared, like toasts, also stay here so you can see them again later. The bell button carries a badge with the unread count, and the list has a 'Mark all as read' button and groupings by date or type. PatternFly calls this a 'notification drawer', shows 'Unread 3' in its header row and lets groups be collapsed and expanded. The 'Notification Center' on Apple devices is the same idea.",
  usage: [
    "Services where notifications pile up and you'll want to find them again later, such as collaboration tools, shopping and communities.",
    "Clicking an item goes to that content and marks it read. Provide 'Mark all as read' and a path to settings (turning notifications off) as well.",
    "Show unread with bold text + a dot + hidden text 'unread' — don't distinguish it by color alone.",
  ],
  confusables: [
    { slug: "toast", diff: "A toast briefly announces something that just happened and disappears. A notification center is an archive that collects those notifications, so you open it again later." },
    { slug: "badge", diff: "A badge only shows the unread count, like '3' on the bell button. A notification center is the notification list itself that opens when you press that button." },
    { slug: "popover", diff: "A popover is a 'container' — a small overlay window that appears next to a button. A notification center is the 'content' — a notification list that is often placed in that container (or a side sheet)." },
  ],
  wrong: [
    { text: "Show a notification", slug: "toast", why: "You get a toast that disappears after a few seconds, so you can't see it again later. For a list that collects them, say 'notification center (inbox)'." },
    { text: "Put a number on the bell icon", slug: "badge", why: "You only get a number badge, with no list to open and view." },
  ],
  anatomy: {
    markup: [
      "Bell <button aria-expanded aria-controls> + number badge. Inside the panel that opens (popover or side sheet): title · 'Mark all as read' · <ul> notification list.",
      "One notification = type icon · one-line summary · time · unread dot. Clicking it is a link to the relevant screen.",
    ],
    aria: [
      "Put the unread count in the button name ('Notifications, 3 unread'). When a new notification arrives, you can announce it once with role=\"status\".",
      "Show unread with hidden text as well. If the panel is shaped like a dialog, role=\"dialog\" + a linked title.",
    ],
    keyboard: ["Opening with Enter or Space moves focus to the first element in the panel. Tab passes through 'Mark all as read' and the notification links, and Esc closes it and returns to the bell button."],
  },
  libraryNotes: {
    "antd:Notification": "A notification that appears in a corner and closes (toast-like). Not a list that keeps past notifications.",
  },
};

export default term;
