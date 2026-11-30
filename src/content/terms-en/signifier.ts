import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "signifier",
  tagline: "A cue that tells you what you can do, and where",
  summary:
    "A perceivable cue that tells you what action is possible (the affordance) and where and how to do it — signals like marks, sounds, text, arrows and icons (IxDF). Don Norman brought it into design in the 2013 edition of The Design of Everyday Things. Because the word affordance was so often misused, he wanted to separate the signal (the signifier) from the actual action possibility (the affordance) (IxDF). On screen, the typical examples are cues that tell you what can be clicked — blue underlined text, buttons with borders or a raised look (NN/g).",
  usage: [
    "NN/g eyetracking experiment (71 participants, 9 sites): on designs with weak cues (links styled like static text, ghost buttons), finding the target took 22% longer on average and there were 25% more fixations. That doesn't mean people were more \"engaged\" — it means they had trouble finding it or weren't confident.",
    "Make clickable things look clickable (NN/g): make links clearly different from body text (blue is the safest), and don't use blue or underlines on text that isn't clickable. Even if you drop 3D effects, keep the rounded-rectangle shape of buttons, and don't fill headings with a background color so they look like buttons. Unless an icon is a standard one that's easy to recognize, add a text label.",
    "Signifiers and affordances can exist separately (IxDF): an affordance may have no cue, or a cue may point the wrong way — a flat push-style plate on a door you have to pull.",
    "Without cues, users don't know how to use a control and make mistakes (NN/g) — see the slips and mistakes entry.",
  ],
  confusables: [
    { slug: "affordance", diff: "An affordance is the possible action itself, and a signifier is the cue that announces it. IxDF: \"Affordances are possible interactions; signifiers are design properties that announce affordances. We need both.\"" },
    { slug: "link", diff: "A link is UI that takes you somewhere else, and blue text and underlines are the signifiers that tell you it's a link. NN/g says to make links clearly different from body text and not to use link styling on text that isn't clickable." },
    { slug: "button", diff: "A button is UI that performs an action, and its rounded-rectangle shape, border and raised look are signifiers that announce it can be clicked. Weakening the cues, as with ghost buttons, makes things take longer to find (NN/g)." },
    { slug: "discoverability", diff: "Discoverability is the quality of how easily features catch the eye, and signifiers are the individual cues that make it up. NN/g lists cues that something can be tapped as a factor affecting the discoverability of mobile navigation." },
    { slug: "flat-design", diff: "Flat design is a visual style that drops gloss and 3D effects. NN/g names the loss of signifiers on clickable elements as its biggest usability problem, and offers Flat 2.0, which brings back subtle shadows, as an alternative." },
  ],
  wrong: [
    { text: "Clean it up — turn every button into a ghost button", why: "In NN/g's experiment, designs with weak cues (ghost buttons, etc.) took 22% longer to find things on average. Keep strong cues on primary buttons." },
    { text: "Give the button more affordance so it's clickable", slug: "affordance", why: "If the button already works when clicked, what you need is a cue that announces it can be clicked — that is, a signifier." },
  ],
  anatomy: {
    markup: ["Build clickable things with <a href> and <button> so you also get the browser's default cues (link underline, hand pointer, focus outline)."],
    aria: ["Visible cues (an icon's shape) aren't heard by screen readers, so give icon buttons an accessible name (aria-label or hidden text)."],
    keyboard: ["The keyboard focus outline is also a cue that tells you what you can click right now — don't remove it (see the focus visible entry)."],
  },
};

export default term;
