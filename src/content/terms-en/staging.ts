import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "staging",
  tagline: "Directing motion so the eye goes to the one thing that matters",
  summary:
    "An animation principle (number 3 of Disney's 12 principles) that directs motion so it is clear what matters in a scene. IxDF: motion that guides the viewer's eye and draws attention to what's important in the scene. If elements all compete for attention, users would probably be confused, so use animation to show where to focus and keep the motion of less important things to a minimum. Smashing Magazine (Rachel Hinman): good staging makes the central idea of an animation completely clear, and in mobile UX it is \"most relevant\" when thinking about transitions between screens and interactions — combining light, color, composition and motion to direct the user's eye to exactly where it needs to be.",
  usage: [
    "Smashing Magazine's example: Keynote for iPad shows where the file you're working on sits in the app's file structure, making the user feel grounded. Screens with weak staging feel disconnected.",
    "In practice, keep one thing in a scene moving in a big way and lower the rest to quiet motion such as a fade, or keep it still. What's new or what changed tends to be that one thing — this dictionary's note.",
  ],
  confusables: [
    { slug: "choreography", diff: "Choreography is planning what moves first and in what order among several elements; staging is the principle of making clear where the eye should go in one scene. Choreography sets the order, and staging picks the lead within it — this dictionary's note." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy divides the importance of a still screen through size, color and position; staging decides where to look now through motion — this dictionary's note. Smashing Magazine says staging combines light, color, composition and motion." },
    { slug: "secondary-action", diff: "A secondary action is added motion that supports the primary action; staging is the principle that makes clear what the primary action is. If a secondary action draws attention away, the staging falls apart — this dictionary's note. Smashing Magazine: a secondary action should emphasize the primary action, not draw attention away from it." },
  ],
  wrong: [
    { text: "Make all the dashboard cards move in together", slug: "choreography", why: "If elements all compete for attention, users can get confused (IxDF). Say both choreography, which sets the order, and staging, which picks the one place to look." },
    { text: "Make the new alert stand out", slug: "pulse", why: "You may get a repeating pulse that keeps pulling attention. If it should appear once and draw the eye, say 'staging — move only that and keep the rest still' — this dictionary's note." },
  ],
  anatomy: {
    markup: ["Put the entrance animation only on the lead element, and leave the rest without a transition or change only their opacity — this dictionary's note."],
    aria: ["Visual direction alone doesn't tell screen reader users there's a 'new alert'. Also announce new content through an aria-live region or an alert role — this dictionary's note."],
    keyboard: ["Don't move focus for the sake of the staging. If users need to go to that content, connect it with a button or link — this dictionary's note."],
  },
};

export default term;
