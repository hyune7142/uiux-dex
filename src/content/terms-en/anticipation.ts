import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "anticipation",
  tagline: "Shows what's about to happen before it moves",
  summary:
    "An animation principle (number 2 of Disney's 12 principles) that puts a preparatory movement before the main motion to signal what is about to happen. IxDF: it prepares the viewer for what's about to happen — people bend their knees just before they jump — and in digital interfaces it is used to tell users what will happen if they take a particular action; one of its main uses is hover animations (a button moves when you hover over it, showing that it can be pressed). Smashing Magazine (Rachel Hinman): anticipation is the principle used to prepare an object for movement, and in UI it gives clues about the speed and direction objects can move in and which gestures they allow.",
  usage: [
    "Smashing Magazine's examples: the aperture animation in a smartphone camera app prepares you to take a photo, and the blinds animation on the Windows Phone 7 home screen gives a little peek at the tile UI.",
    "Morningstar: show the intent of motion, and anticipate an object's acceleration and deceleration (\"Show the intent of motion. Anticipate the acceleration and deceleration of an object.\").",
    "On the web, pull back a few px in the direction opposite the main movement before going (when swiping a card away), or lift a draggable sheet slightly at first. Keep the pull-back a short part of the whole — this dictionary's note.",
  ],
  confusables: [
    { slug: "hover-state", diff: "The hover state is the state when the pointer is over something; anticipation is the principle of moving ahead of time at that moment to show 'what happens if you press'. IxDF names hover animations as the main use of anticipation." },
    { slug: "follow-through", diff: "Smashing Magazine: anticipation deals with the preparation (start) of an action, follow-through with its end. The two are the front and back of one movement — this dictionary's note." },
    { slug: "affordance", diff: "Affordance is the quality that lets people recognize what they can do; anticipation is one way to show it in advance through motion (this dictionary's note). Smashing Magazine says anticipation can be used to give affordances for gesture UI." },
  ],
  wrong: [
    { text: "Make the card bounce as it leaves", slug: "spring", why: "A spring (overshoot the target and come back) is a wobble at the end. Pulling back slightly in the opposite direction before starting is 'anticipation'." },
    { text: "Make it shake a little before it leaves", slug: "shake", why: "You may get a shake that jitters side to side several times (an error cue). If it pulls back once in the opposite direction and then leaves, say 'anticipation (pull back slightly in the opposite direction first)' — this dictionary's note." },
  ],
  anatomy: {
    markup: ["Three keyframes: 0% in place → about 20–25% a few px in the opposite direction (transform: translateX(-8px)) → 100% the target. Ease-out for the pull-back, ease-in for the exit — this dictionary's note."],
    aria: ["The preparatory movement is decoration, so it has no ARIA. Don't make the next interaction wait until the motion ends — this dictionary's note."],
    keyboard: ["Triggering it from the keyboard shows the same motion. Anticipation tied to hover should also apply to :focus-visible — this dictionary's note."],
  },
};

export default term;
