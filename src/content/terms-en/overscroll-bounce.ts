import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "overscroll-bounce",
  tagline: "Pulls a little past the end of a scroll, then springs back",
  summary:
    "Movement where pulling past the end of a scroll area pushes the content a little further, and then it springs back. MDN overscroll-behavior: by default, mobile browsers tend to provide a \"bounce\" effect or even a page refresh when the top or bottom of a page (or other scroll area) is reached. Apple UIScrollView.bounces: a value that controls whether the scroll view bounces past the edge of content and back again.",
  table: {
    head: ["overscroll-behavior", "Meaning (MDN)"],
    rows: [
      ["auto", "Default behavior — scrolling can continue to other scroll containers"],
      ["contain", "Scrolling doesn't continue outward — a bounce can still happen"],
      ["none", "Doesn't continue outward and also prevents the bounce"],
      ["chain", "Continues outward but prevents the bounce — limited support (MDN compatibility table: Chrome and Edge 150, Firefox 157, no Safari)"],
    ],
  },
  usage: [
    "A natural response that tells you you've reached the end — most platforms provide it by default (MDN, Apple).",
    "If the page behind scrolls along when a list inside an overlay reaches its end (scroll chaining), stop it with overscroll-behavior: contain (MDN).",
    "If your own pull-to-refresh overlaps with the browser's default refresh, turn it off with none (MDN: it can remove unwanted pull-to-refresh-style behavior).",
  ],
  confusables: [
    { slug: "bounce", diff: "Bounce (easing) is a speed curve that reaches the target and bounces a few times, like a ball on the floor. Overscroll bounce is a scroll response that springs back when you pull past the end of a scroll — they only share a name." },
    { slug: "pull-to-refresh", diff: "Pull to refresh is a feature that reloads when you pull further at the top. MDN covers both in the same paragraph — mobile browsers show a bounce or a refresh at the end." },
  ],
  wrong: [
    { text: "Add a bounce effect at the end of scrolling", slug: "bounce", why: "You may get a ball-bouncing easing (easeOutBounce). If it pulls at the end and comes back, say 'overscroll bounce (rubber banding)'." },
  ],
  anatomy: {
    markup: ["CSS overscroll-behavior: auto | contain | none (horizontal and vertical separately with -x and -y). It only works on scroll containers (MDN)."],
    aria: ["It's a visible response, so it needs no ARIA."],
    keyboard: ["Keyboard scrolling stops at the end. The bounce is mainly a touch and trackpad response (this dictionary's note)."],
  },
};

export default term;
