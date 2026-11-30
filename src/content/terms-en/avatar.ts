import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "avatar",
  tagline: "A small round photo that represents a person or account",
  summary:
    "A small image that represents a person or an account. It's usually a profile photo in a circle; without a photo it falls back to the name's initials, and without those to a default person icon. It's used to show a comment's author, an assignee or the signed-in user, and when there are several people they overlap slightly and are shortened like '+5' (an avatar group). If the name is written right next to it, the image is decorative and its alt text is left empty; if there is only the image, give the name as its alt text.",
  usage: [
    "Comment and message authors, task assignees, people editing together, and my account menu in the header.",
    "Fall back in the order photo → initials → default icon. Fix each person's initials background color (computed from the name), with text contrast of at least 4.5:1.",
    "A small dot or number on an avatar (online, notification count) is a badge. Don't show status with color alone; also say it with the name or text.",
  ],
  confusables: [
    { slug: "badge", diff: "A badge is a small marker that shows a count or status, and an avatar is an image that represents a person. Badges (an online dot, a notification count) are often attached to an avatar's corner, which causes the confusion." },
    { slug: "hover-card", diff: "A hover card is a profile preview card that appears when you hover over an avatar or name. An avatar is the small photo representing the person itself." },
    { slug: "status-dot", diff: "A status dot is a small dot attached to the corner of an avatar that shows whether that person is online." },
  ],
  wrong: [
    { text: "Add a profile badge", slug: "badge", why: "You get a small badge that shows a count or status. For the spot for a person's photo, say 'avatar'." },
    { text: "Add a profile icon", why: "It tends to give everyone the same person-shaped icon. If it's a different photo or initials for each person, say 'avatar (photo → initials → default icon)'." },
  ],
  anatomy: {
    markup: [
      "<img src alt width height> with border-radius: 50%; object-fit: cover;. If the photo fails to load, switch to initials in onerror.",
      "Initials: the initials in a <span>. Avatar group: an overlapping list (negative margin-left) and a '+N' slot.",
    ],
    aria: [
      "If the name is visible next to it, alt=\"\" (decorative); if there is only the avatar, alt=\"Hana Kim\". The same rule applies to an initials-only slot (role=\"img\" + aria-label, or aria-hidden).",
      "Give an avatar group one name for the whole group, '8 collaborators: …', and hide the images inside.",
      "Wrap a pressable avatar (my account menu) in <button aria-label=\"My account\">.",
    ],
    keyboard: ["If it only displays, there is no keyboard interaction. If it's pressable, reach it with Tab and open it with Enter or Space."],
  },
};

export default term;
