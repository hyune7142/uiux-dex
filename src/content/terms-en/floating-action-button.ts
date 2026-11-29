import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "floating-action-button",
  tagline: "A button floating in a screen corner that performs the screen's one main action",
  summary:
    "A round button that floats in the same spot at the bottom right of the screen even when you scroll. It handles only the single most important action on that screen (new note, compose, create). The wider version with text is called an 'extended FAB' (Material Design).",
  usage: [
    "When the screen has exactly one key action, like writing an email or a new note. Only one per screen.",
    "Not for risky or less important actions like delete or archive, or for a group of actions — that's a menu button.",
    "Leave space so it doesn't cover the last list item, the bottom tab bar or a snackbar, and if it has only an icon, always give it a name (aria-label).",
  ],
  confusables: [
    { slug: "menu-button", diff: "A menu button is pressed to choose one of several actions; a floating action button performs the screen's one main action directly." },
    { slug: "bottom-tab-bar", diff: "A bottom tab bar is a menu for moving between sections of the app; a floating action button doesn't move you anywhere but performs an action (create new)." },
    { slug: "snackbar", diff: "A snackbar is a brief message that appears at the bottom. So the two don't overlap in the same spot, the floating action button moves up out of the way when a snackbar appears." },
    { slug: "fitts-law", diff: "Fitts's law is the principle that a target is pressed faster the larger and closer it is; a floating action button is button UI that follows it, floating large where the thumb reaches." },
    { slug: "back-to-top", diff: "A back-to-top button may float at the same bottom right, but it only moves the page to the top and doesn't perform an action. Keep the two from overlapping." },
    { slug: "icon-button", diff: "An icon button is a small picture button placed in its spot. A floating action button floats in a screen corner and handles one main action." },
    { slug: "speed-dial", diff: "A speed dial is when pressing a floating action button fans out a few related actions. A floating action button does one thing immediately when pressed." },
  ],
  wrong: [
    { text: "Float a menu button at the bottom right", slug: "menu-button", why: "You get a menu that fans out several actions. To perform one action directly, it's a floating action button." },
    { text: "Add a compose tab at the bottom", slug: "bottom-tab-bar", why: "It goes in as one slot of a bottom tab bar and looks like a navigation menu." },
  ],
  anatomy: {
    markup: ["Place a <button> at the bottom right with position: fixed (or sticky). The icon is aria-hidden.", "Offset it by the bottom safe area (env(safe-area-inset-bottom)) and the height of the bottom tab bar."],
    aria: ["If it is icon-only, give it a name with aria-label ('New note'). In the extended version, keep the name the same as the visible text.", "Target at least 24×24 (WCAG 2.5.8), usually 56px."],
    keyboard: ["Even though it floats over the screen, Tab order follows document order — place it where it makes sense, before or after the main content.", "Enter or Space to activate."],
  },
};

export default term;
