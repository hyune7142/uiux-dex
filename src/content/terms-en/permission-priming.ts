import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "permission-priming",
  tagline: "A screen where the app explains why it needs a permission right before the system prompt",
  summary:
    "A flow in which, right before showing a system permission prompt for notifications, location, camera and the like, the app first uses its own screen to explain why it needs that permission. ui-patterns.com (Permission Priming) addresses the problem that the system prompt gives no context and is hard to ask again once declined: show an app screen that explains the benefit of the permission in one sentence first, and then show the system prompt. It says to ask not at launch but when the user reaches for a feature that needs the permission, to include a secondary choice such as \"Not now\" so users can continue if they decline, and not to imitate the system prompt. Apple Human Interface Guidelines (the Pre-alert screens section of Privacy) says you can show an app screen before the system prompt when truly necessary, but it should have only one button, which opens the system prompt, labeled with something like 'Continue' or 'Next' rather than 'Allow', and it should not include actions such as close or cancel that leave without seeing the system prompt. Android Developers (Request runtime permissions) calls this educational UI and says to ask in context when the user starts using the feature, to explain what data is used and why when the system asks you to show a rationale (shouldShowRequestPermissionRationale), and to always include a way to cancel in an educational UI flow. Apple and the other two sources disagree on whether the app screen should offer a way out.",
  usage: [
    "When the user first tries to use a feature that needs a system permission such as notifications, location or the camera (ui-patterns.com, Android and Apple HIG all say 'ask when needed').",
    "State the benefit in one sentence ('We'll let you know when your team replies'). Let people keep using the app without that feature if they deny the permission (Android).",
    "The number of buttons on the app screen differs by platform: Apple HIG has a single 'Continue', while Android and ui-patterns.com also include cancel or 'Not now'. Follow the guidelines of the platform you are building for (this dictionary's note).",
  ],
  confusables: [
    { slug: "dialog", diff: "A dialog is the name of a component: a window for a back-and-forth exchange. Permission priming refers to the app's explanation screen that comes before the system permission prompt, and to that sequence. The system permission prompt is drawn by the operating system, and the app can't change its appearance (ui-patterns.com)." },
    { slug: "onboarding", diff: "Onboarding introduces the app as a whole to first-time users. Permission priming explains the reason for a single permission at the moment you try to use a feature that needs it — Apple HIG says not to ask for permissions at launch unless the app needs them to function." },
    { slug: "priming", diff: "Priming is the psychological phenomenon in which a stimulus seen first tilts the next response; permission priming is the name of a screen flow that explains the reason before a permission prompt. They share the same word (priming). This dictionary's sources do not discuss how the two relate." },
    { slug: "reciprocity-principle", diff: "The reciprocity principle says to give value first and ask afterward; permission priming is a screen that explains the reason before a permission prompt. NN/g writes not to ask for notification or location permission before people have even tried the app, but at the moment it's needed." },
    { slug: "nagging", diff: "Nagging is a dark pattern that keeps asking the same thing again even after it was declined. NN/g gives repeated mobile app permission requests as an example — priming is a single ask at the moment it's needed." },
  ],
  wrong: [
    { text: "Ask for notification permission as soon as the app opens", slug: "onboarding", why: "The permission is asked during the first-run flow with no reason given. To explain the reason first at the moment someone tries to use the feature, say 'permission priming'." },
    { text: "Make a notification allow dialog", slug: "dialog", why: "You may get an app dialog that imitates the system permission prompt — exactly what ui-patterns.com and Apple HIG say to avoid. Say 'an explanation screen shown before the system prompt'." },
  ],
  anatomy: {
    markup: [
      "Feature button ('Turn on reply notifications') → the app's explanation area (<h3> benefit, <p> one sentence, 'Continue' <button>[, and depending on the platform a 'Not now' <button>]) → system permission prompt (drawn by the operating system).",
    ],
    aria: [
      "In this dictionary's demo: when the explanation area opens, focus moves to its heading, and when it finishes, focus returns to the feature button. The result is read out with role=\"status\".",
      "The 'system permission prompt' in this dictionary's demo is a mock — it does not actually request any permission.",
    ],
    keyboard: ["Tab to 'Continue' (and 'Not now') and press Enter or Space."],
  },
};

export default term;
