import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "splash-screen",
  tagline: "A logo or brand screen shown briefly while an app starts",
  summary:
    "A full screen shown briefly after you open an app until the first screen is ready. Usually an app icon or logo in the center on a solid background. Platforms use different terms: from Android 12, every app starts with a system splash (icon + solid background, gone once the app draws its first frame), and custom splash screens made the old way should be migrated to this API. Apple HIG distinguishes a 'launch screen' (an empty frame nearly identical to the first screen, with no text or ads) from a 'splash screen' (a branded graphic, shown briefly at the very start of onboarding if needed). For web apps (PWAs), the browser builds it from the manifest's name, icon and background_color.",
  usage: [
    "Only as long as the app actually takes to get ready. An ad or logo sequence that deliberately holds people for a few seconds only adds waiting (Apple HIG: the launch screen isn't an opportunity for artistic expression).",
    "Match the background color to the first screen's background so there's no flash on transition, with two versions for light and dark.",
    "If data is still loading once the app is ready, don't extend the splash — show the first screen and let people wait inside it with skeletons.",
  ],
  confusables: [
    { slug: "onboarding", diff: "Onboarding is a guide and setup flow after the splash where you swipe, choose and skip. A splash shows briefly and disappears with nothing to interact with." },
    { slug: "skeleton", diff: "A skeleton screen shows gray placeholders where content goes after the first screen is already up. A splash covers the whole screen with a logo and shows only until the app is up. Apple's launch screen is in effect an empty frame of the first screen, so it's close to a skeleton." },
  ],
  wrong: [
    { text: "Show the logo for 3 seconds when the app opens", why: "It holds people for 3 seconds even when the app is ready, only adding waiting. Say it should show 'only until it's ready'." },
    { text: "Put an app introduction on the first launch screen", slug: "onboarding", why: "You get a swipe-through guide flow (onboarding). For a screen that briefly shows only the logo, say 'splash'." },
  ],
  anatomy: {
    markup: [
      "Native: Android SplashScreen API (windowSplashScreenBackground, AnimatedIcon), iOS launch screen (storyboard, Info.plist). Web: the manifest's name, icons and background_color.",
      "If you draw it yourself in the app: a full-screen <div> + a logo <img alt=\"App name\">, removed as soon as the app is ready.",
    ],
    aria: [
      "A self-drawn splash announces its state with aria-busy and role=\"status\" ('Loading'), and when it ends, focus goes to the first screen's main heading.",
      "Keep logo motion short (Android recommends 1 second or less), and use a still image under the reduced motion setting.",
    ],
    keyboard: ["There is no keyboard interaction. While the splash is shown, keep focus off the screen behind it, and when it disappears, start Tab at the beginning of the first screen."],
  },
  sourceTitles: {
    "https://developer.apple.com/design/human-interface-guidelines/onboarding": "Apple HIG — Onboarding (splash screens are brief)",
  },
};

export default term;
