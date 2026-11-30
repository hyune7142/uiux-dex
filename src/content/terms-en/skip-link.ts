import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "skip-link",
  tagline: "A link that appears on the first Tab and jumps past the menus to the main content",
  summary:
    "A 'Skip to main content' link that appears at the very top the first time you press Tab on a page. Pressing it jumps past dozens of header and menu items straight to the main content (<main>). It exists so that people using a keyboard or switch don't have to Tab through the same menus dozens of times on every page, and it is the typical way to meet WCAG 2.4.1 (Bypass Blocks). GOV.UK places it right after <body> (after the cookie banner, if there is one), makes it visible only when it receives keyboard focus, and says not to wrap it in <nav> or move it inside the header.",
  usage: [
    "The very first Tab stop on every page that has a header and menus.",
    "Keep it hidden normally — not with display:none but by moving it off-screen — so that it becomes visible when focused.",
    "Give the link target (<main id=\"main\">) tabindex=\"-1\" so focus reliably moves to the main content.",
  ],
  confusables: [
    { slug: "link", diff: "A link is any navigation element. A skip link is a special link that hides at the very start of the page, appears only on Tab focus, and sends you to the main content of the same page." },
    { slug: "header", diff: "A header is the band with the logo and menus. A skip link is a link placed before that header in order to skip it." },
    { slug: "back-to-top", diff: "A back to top button takes you back up after you've finished reading. A skip link takes you down past the menus to the main content when you start." },
    { slug: "landmarks", diff: "Landmark regions are role markers on areas (header, navigation, main) that assistive technology can move between but that aren't otherwise exposed (MDN). A skip link is a visible link, and it can use a landmark as its destination (APG)." },
    { slug: "focus-visible", diff: "Focus visible is the criterion that makes it visible where focus currently is (WCAG 2.4.7). A skip link that appears when it receives focus must also be visible at that moment to be usable — this dictionary's note." },
  ],
  wrong: [
    { text: "Add a button at the top that goes to the main content", slug: "back-to-top", why: "You get an always-visible button like 'back to top', or a button that only scrolls and leaves focus where it was. For a hidden link at the first Tab stop, say 'skip link'." },
    { text: "Add a hidden link", why: "You may get a link hidden with display:none that Tab can't reach either. Say it's a skip link 'that becomes visible when it receives focus'." },
  ],
  anatomy: {
    markup: [
      "As the first element of <body>, <a href=\"#main\">Skip to main content</a>. The target is <main id=\"main\" tabindex=\"-1\">.",
      "Hide it with position:absolute + off-screen (or clip), and bring it back into place on :focus. No display:none or visibility:hidden.",
    ],
    aria: ["It's a link, so don't add a separate role. Its text is its name: 'Skip to main content'.", "If you also provide landmarks (<main>, <nav>), screen reader users can skip by landmarks too."],
    keyboard: ["Open the page and press Tab once → the link appears; Enter → focus goes to the main content. The next Tab starts from the first element in the main content."],
  },
};

export default term;
