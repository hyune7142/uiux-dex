import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "discoverability",
  tagline: "Do features catch the eye without having to look for them?",
  summary:
    "How easily users notice and find the features and information in a product — making the options and tools they need visible, or easy to bring up when needed (IxDF). NN/g splits the ways people come across features and content in two: finding, where users go looking for something (ease of finding = findability), and discovering, where they come across something they weren't looking for. Both matter, but they're evaluated with different research methods.",
  usage: [
    "Hidden navigation (NN/g): hiding global navigation behind a hamburger menu made the experience worse on both desktop and mobile; the impact was smaller on mobile than on desktop and varied by site. Besides whether it's hidden, prominence, information scent, context, cues that something can be tapped (signifiers) and user expectations affect the discoverability of mobile navigation — not everyone knows or immediately finds the hamburger menu.",
    "Ways to improve it (IxDF): clear and consistent navigation, search with autocomplete and filters, visual hierarchy built with size, color and placement, familiar icons and labels, breadcrumbs on complex sites, announcing new features with tooltips, guided tours and highlights, immediate feedback, and ongoing testing with real users.",
    "Obstacles (IxDF): information overload, weak navigation and search, lack of personalization, and changing user expectations. It also cites Hick's law as a reason to reduce and refine choices.",
  ],
  confusables: [
    { slug: "hamburger-menu", diff: "A hamburger menu is UI that hides the menu behind a ☰ button, and discoverability is the question of whether users notice what's hidden that way. NN/g reports that hidden navigation lowered usage and experience metrics." },
    { slug: "signifier", diff: "A signifier is each individual cue that announces what you can do, and discoverability is how easily features catch the eye when those cues, layout and navigation come together. NN/g lists cues that something can be tapped as a factor affecting navigation discoverability." },
  ],
  wrong: [
    { text: "Keep the screen clean — put every menu item inside the hamburger button", slug: "hamburger-menu", why: "NN/g reports that hiding global navigation reduced usage and made the experience worse. Keep frequently used destinations visible." },
    { text: "Just one search box is enough to make things easy to find", why: "Search helps users who go looking (finding) (NN/g's finding vs. discovering distinction). Discovery — letting users who don't know what exists come across it — is hard to support with a search box alone — this dictionary's note (IxDF does list a visible search box and autocomplete as one way to help discovery)." },
  ],
  anatomy: {
    markup: ["It's a quality, not a UI component. On screen it shows up as visible navigation (<nav>), icons with text labels, new-feature announcements and search suggestions."],
    aria: ["Give the button that opens a hidden menu a name ('Menu') and aria-expanded to announce whether it's open or closed."],
    keyboard: ["Even a hidden menu's button must be reachable with Tab and openable with Enter or Space."],
  },
};

export default term;
