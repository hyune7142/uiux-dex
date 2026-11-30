import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "landmarks",
  tagline: "Role markers for large regions like the header, menu, main content and footer",
  summary:
    "Markers that put roles on a page's large regions (header, navigation, main content, complementary, footer, search, form, named region) so assistive technologies can also understand the structure that is shown visually through layout, spacing and color. W3C APG (the Landmarks pattern and the Landmark Regions practice) describes landmarks as eight roles that identify a page's major regions (banner · navigation · main · complementary · contentinfo · search · form · region), and says they help browsers and assistive technologies move quickly between regions with the keyboard. HTML elements such as <header> · <nav> · <main> · <aside> · <footer> · <search> create landmarks; all visible content should be inside an appropriate landmark, and since landmarks lose value as their number grows, about seven or fewer are recommended. If the same role is used twice, give each a different name, but don't put the role word in the name ('Site', not 'Site Navigation'). MDN (ARIA landmark role) says landmarks are regions important enough that users want to jump straight to them, and that for screen reader users they effectively become 'skip links', but since landmarks aren't surfaced in other ways they shouldn't replace in-page navigation.",
  usage: [
    "Put all visible content inside landmarks, and don't nest banner · main · complementary · contentinfo inside other landmarks (APG).",
    "One main per page. <section> and <form> become region and form landmarks only when they have a name (aria-labelledby, aria-label) (APG).",
    "Also provide visible in-page navigation such as 'Skip to content' — MDN says landmarks don't replace it, and APG says landmarks can be the targets of skip links.",
  ],
  confusables: [
    { slug: "header", diff: "A header is the visible logo and menu region at the top of a site. A landmark is the role marker put on such a region; a <header> that isn't inside article · aside · main · nav · section becomes a banner landmark (APG)." },
    { slug: "footer", diff: "A footer is the information region at the bottom of a page. That region becomes a contentinfo landmark (common information such as copyright, privacy and accessibility notices), and APG says a page can have up to one (Each page may have one contentinfo landmark)." },
    { slug: "skip-link", diff: "A skip link is a visible link that appears on Tab focus and sends you straight to the main content. A landmark is a region marker that can be its target (APG). MDN says landmarks aren't surfaced in other ways, so they shouldn't replace in-page navigation." },
    { slug: "sidebar-layout", diff: "A sidebar layout is an arrangement that puts a menu strip and the main content side by side (where it appears). A landmark is the role that marks that menu strip as navigation and the content as main (what it is) — this dictionary's note." },
    { slug: "pour", diff: "POUR is the whole set of four accessibility principles, and landmark regions are one piece of markup that helps with the wayfinding and correct-markup requirements under it." },
  ],
  wrong: [
    { text: "Make a skip to content link", slug: "skip-link", why: "You get just one skip link. To put a role and name on each region, say 'landmarks'." },
    { text: "Split the page into top, side, center and bottom with divs", why: "You get only the visual layout with no region roles, so assistive technologies can't jump between regions. Say to use header · nav · main · aside · footer elements." },
  ],
  anatomy: {
    markup: ["<header> (banner) · <nav> (navigation) · <main> (main) · <aside> (complementary) · <footer> (contentinfo) · <search> (search) · named <form> (form) · named <section> (region) — APG Landmark Regions. A header or footer inside article · aside · main · nav · section isn't banner or contentinfo."],
    aria: [
      "If there are two or more of the same role, give each a different name without the role word — screen readers read 'Site Navigation' as 'Site Navigation Navigation', so use 'Site' (APG).",
      "There's no need to wrap modal dialog content in a landmark (APG). Don't use role=\"landmark\" itself (MDN).",
    ],
    keyboard: ["Moving between landmarks is handled by the browser and assistive technologies, not the page (APG). This dictionary's demo imitates that list with buttons."],
  },
};

export default term;
