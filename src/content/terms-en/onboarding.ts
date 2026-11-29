import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "onboarding",
  tagline: "A separate flow that introduces and sets up the app for first-time users",
  summary:
    "A guided flow shown apart from the usual screens when an app is first opened (or when a new feature is released). Nielsen Norman Group (Alita Kendrick, 2020) divides it into three kinds — feature promotion, customization (picking interests) and instructions — and recommends that professionals \"avoid creating app onboarding whenever possible and instead spend your resources making the UI more usable\"; if you do build it, keep it short and make Skip highly visible. Introductions read by swiping through cards (deck of cards) are not recommended because they strain memory. Apple HIG also says to make it fast and optional and to let people learn by doing, and onboarding comes after the launch screen ends.",
  usage: [
    "When you need essential customization (topics of interest, notification consent) or want people to try an unfamiliar interaction once. Avoid onboarding that is only feature-introduction cards to swipe through.",
    "Three steps or fewer, show which step you are on, and 'Skip' on every step. Don't force it again on the next launch for people who skipped it; keep it available to view again from settings or help (Apple HIG).",
    "If you are pointing out a single button, a coachmark in place or an empty state hint works better.",
  ],
  confusables: [
    { slug: "coachmark", diff: "A coachmark is a callout on the real screen that points at one button. Onboarding is a separate flow made of several screens." },
    { slug: "splash-screen", diff: "A splash screen is a single brand image shown briefly while the app starts up, with nothing to interact with. Onboarding is the guided flow that comes after it, where you swipe, choose and skip." },
    { slug: "empty-state", diff: "An empty state teaches 'here's how to fill this' in an empty spot inside the real screen. Onboarding is shown separately, before you enter the real screens." },
    { slug: "page-indicator", diff: "A page indicator is the dots below onboarding cards that show which card you are on. Onboarding is the whole guided flow." },
    { slug: "task-list-screen", diff: "A task list screen lays out tasks and their status (done, not started), lets the user pick which to do, and appears again every time they come back. Onboarding is a flow of guide screens shown one after another on first use." },
    { slug: "permission-priming", diff: "Permission priming is a screen that explains the reason for one permission at the moment you try to use a feature that needs it. Onboarding introduces the app as a whole to first-time users." },
  ],
  wrong: [
    { text: "Add 5 feature-introduction slides on first launch", slug: "carousel", why: "You get introduction cards that are only swiped through. Nielsen Norman Group does not recommend this card-style introduction because people don't remember it well." },
    { text: "Show a logo screen when the app opens", slug: "splash-screen", why: "You get a single brand image (a splash screen). For a guide and setup flow, say 'onboarding'." },
  ],
  anatomy: {
    markup: [
      "Each step has a heading (h2) + content + 'Next' (primary button) + 'Skip'. The step indicator is '1 / 3' text or a list of dots with aria-current=\"step\".",
      "Store whether it was finished or skipped so it isn't shown again on the next launch.",
    ],
    aria: [
      "When the step changes, move focus to the new step's heading (or announce 'Step 2 of 3' with role=\"status\").",
      "Don't indicate the step with dots alone — put '2 / 3' in text as well. Turn off the swipe motion when the reduce-motion setting is on.",
    ],
    keyboard: ["Tab reaches 'Skip' and 'Next', and Enter or Space presses them. If it is shown as a full-screen dialog, treat Esc the same as 'Skip'."],
  },
};

export default term;
