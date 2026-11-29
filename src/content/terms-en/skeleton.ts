import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "skeleton",
  tagline: "A screen that first shows the shape of incoming content as grey placeholders",
  summary:
    "A screen that, while content loads, first draws the places where text lines, photos and cards will go as grey placeholders. It hints at what shape is coming so the wait feels shorter, and the layout does not shift when the content arrives.",
  usage: [
    "When first loading the whole screen's content, such as a feed, product list or profile — a wait of roughly 10 seconds or less (Nielsen Norman Group).",
    "For a small wait such as processing one button, a spinner is better; for long tasks over 10 seconds, a progress bar is better.",
    "Make the placeholders the same size and layout as the real content so the screen doesn't jump when the content comes in.",
    "Motion: Fluent offers two, wave (the default, which provides the smoothest transition) and pulse, and says to keep the motion of multiple skeletons in sync. Atlassian calls the same motion shimmer (isShimmering).",
  ],
  confusables: [
    { slug: "pulse", diff: "Pulse is a motion in which opacity slowly rises and falls. It is often applied to skeleton placeholders (Tailwind CSS, Material Design 3), but the skeleton is the component and pulse is the motion." },
    { slug: "spinner", diff: "A spinner is a single spinning circle with no shape; a skeleton draws the shape of the coming content in advance." },
    { slug: "progress-bar", diff: "A progress bar tells you what percent is done; a skeleton does not tell you how much is left." },
    { slug: "placeholder", diff: "An input field's placeholder is example text inside an empty field. A skeleton is also called a 'loading placeholder', but it is a grey block in place of content." },
    { slug: "doherty-threshold", diff: "The Doherty threshold is the standard of cutting the response itself to within about 0.4 seconds; a skeleton is a placeholder that makes the wait less tedious when it is slower than that." },
    { slug: "empty-state", diff: "An empty state explains why and what to do next when loading has finished but there is no content. A skeleton signals that content is about to arrive, so if there are 0 results it must change to an empty state." },
    { slug: "splash-screen", diff: "A splash screen is a logo screen covering the whole screen before the app opens. A skeleton appears in the content areas after the first screen has opened." },
    { slug: "loading-state", diff: "A loading state is the state of a component whose triggered action is in progress; a skeleton is a screen that first shows the places for incoming content as grey placeholders." },
  ],
  wrong: [
    { text: "Add a loading spinner", slug: "spinner", why: "You get a single spinning circle in the middle, so you can't tell what's coming, and the whole screen changes at once when it arrives." },
    { text: "Add a loading placeholder", slug: "placeholder", why: "It may be taken as an input field's placeholder attribute. If it's grey blocks in place of content, say 'skeleton screen'." },
  ],
  anatomy: {
    markup: ["Grey blocks (divs) imitate the layout of the real content. They are decorative, so aria-hidden=\"true\".", "The shimmer is an opacity or background-position animation. Turn it off under reduced motion."],
    aria: ["aria-busy=\"true\" on the loading area, false when done.", "Instead of the grey placeholders, announce 'Loading' to screen readers via role=\"status\"."],
    keyboard: ["There is no keyboard interaction. Keep focus off the grey placeholders (no links or buttons); focusable elements appear once the content arrives."],
  },
};

export default term;
