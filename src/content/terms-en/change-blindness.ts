import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "change-blindness",
  tagline: "Changes outside your attention go unnoticed, even big ones",
  summary:
    "The tendency to fail to notice changes that happen in a region far from the focus of attention (NN/g definition). The Decision Lab describes it as \"a cognitive phenomenon where individuals fail to notice large or small changes in their visual field, particularly when these changes coincide with a visual disruption\", even though the changes are directly observable. In the 1990s, Rensink, O'Regan and Clark formally used the name and created the 'flicker paradigm', which alternates two scenes with a blank screen between them (The Decision Lab).",
  usage: [
    "The key is the motion cue. A change usually comes with motion, and peripheral vision catches that motion and turns the eyes toward it. When a break between scenes (a blank screen, a scene cut in a film, loading a new screen), or a blink or eye movement, erases that motion, you can't tell what changed without comparing the before and after scenes piece by piece (NN/g). It is strong enough that people miss changes even when warned in advance (NN/g).",
    "On screens it happens when users expect only the area near where they pressed to change, but the changes are scattered across several places. NN/g examples: not seeing that the top-right button turned into a search icon after opening the hamburger menu, a search box appearing far away alongside a moving hero image, and a navigation bar that appears when scrolling up but goes unseen, buried by the scrolling. Error messages, notifications and results that appear too quickly are missed for the same reason (NN/g).",
    "How to prevent it (NN/g): change one thing at a time, gather things that change together into one area, signal changes with animation but reduce competing animations, dim the areas that don't change, and show elements that appear during scrolling near where the user is looking, in a contrasting color.",
  ],
  confusables: [
    { slug: "inattentional-blindness", diff: "Inattentional blindness is failing to see something that is there, even though nothing changed, because attention is elsewhere; change blindness is failing to notice that something changed (The Decision Lab)." },
    { slug: "selective-attention", diff: "Selective attention is the process of picking out only what is relevant to your goal; change blindness is the phenomenon of missing changes outside that attention (Laws of UX — an example of selective attention)." },
    { slug: "inline-error", diff: "An inline error message is error-text UI that appears right next to the wrong field; change blindness is the phenomenon of not noticing errors or notifications that appear far away (NN/g). This dictionary's note: showing it next to the field the user is looking at is one way to avoid change blindness." },
    { slug: "toast", diff: "A toast is notice UI that appears briefly in a corner of the screen and disappears; change blindness is the phenomenon of missing such changes that happen outside attention. NN/g writes that notifications can also be ignored due to change blindness." },
  ],
  wrong: [
    { text: "When something is added, just update the cart count at the top right", why: "The user is looking at the button they pressed, so the number changing far away is easy to miss (NN/g — when changes are scattered outside where the user pressed)." },
    { text: "Briefly show the notice as a toast in a corner of the screen", slug: "toast", why: "A notice that appears briefly in a corner outside attention can go unseen (NN/g)." },
  ],
  anatomy: {
    markup: ["It is not a UI component but a perceptual phenomenon. On screen it is addressed by placing changes near where the user is looking, changing one thing at a time, and dimming the areas that don't change."],
    aria: [
      "Visible changes aren't conveyed to screen readers, so also announce results with role=status (or aria-live) (WCAG 4.1.3 Status Messages).",
      "When making something flash to signal a change, don't exceed three times per second (WCAG 2.3.1). Motion follows the reduced-motion setting.",
    ],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
