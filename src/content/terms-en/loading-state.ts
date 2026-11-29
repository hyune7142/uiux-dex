import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "loading-state",
  tagline: "A state that shows 'in progress' until the pressed task finishes",
  summary:
    "A state in which a component shows that the action you pressed is in progress. Nielsen Norman Group: \"This button state lets users know that the action corresponding to that button is being performed.\" It is used for actions that take time and \"typically uses the enabled state and adds a loading spinner or indicator to the left of the button label\" — when finished, the spinner sometimes changes into a check icon to show success. Apple: for an action that doesn't finish instantly, put an activity indicator inside the button, and you can also change its label, as in \"Checkout\" → \"Checking out…\". WAI-ARIA 1.2 aria-busy: \"Indicates an element is being modified and that assistive technologies MAY want to wait until the modifications are complete\".",
  usage: [
    "Shown inside the button, it explains the reason for the delay without taking up separate space (Apple). Carbon: \"inline indicators show that a specific selection or action is processing\".",
    "Carbon: a screen reader should notify the user when an application is loading, busy, paused or has failed. When changing the text ('Saving…' → 'Saved'), make it read through role=\"status\" (this dictionary's note).",
    "MDN: aria-busy \"can also be used outside of live regions—for example, in widgets or feeds—to signal ongoing changes or loading.\"",
    "Atlassian's token applies \"opacity.loading to content sitting underneath a loading spinner\".",
    "This dictionary's note: prevent the same button from being pressed again during processing, so the task doesn't run twice. But don't dim it like a disabled button — Nielsen Norman Group says it uses the enabled state's look.",
    "Charts also show loading (fetching data before showing the visualization) and error (data couldn't be fetched) states in text (Cloudscape).",
  ],
  confusables: [
    { slug: "spinner", diff: "A spinner is a rotating indicator (a look) that shows 'in progress'; the loading state is the state in which a button or area is working, plus the rules for that time (changing the text, aria-busy, blocking repeat presses). A spinner is used inside a loading state." },
    { slug: "skeleton", diff: "A skeleton screen first shows the shape of the content to be loaded as gray frames. The loading state is the state of the component whose pressed action is in progress." },
    { slug: "button", diff: "A button is a component, and loading is a state that the button has after being pressed until the task finishes." },
    { slug: "disabled-state", diff: "Disabled is a state that can't be used because conditions aren't met; loading is a state in which a task already pressed is in progress. Nielsen Norman Group: loading usually adds a spinner to the enabled state's look." },
    { slug: "interaction-states", diff: "Interaction states are all the states together, and loading is a state Nielsen Norman Group lists in addition to the five basic ones." },
  ],
  wrong: [
    { text: "Show loading when saving", slug: "spinner", why: "You can easily get a big spinner in the middle of the screen or a full overlay that blocks the whole screen. If only that button is processing, say 'button loading state'." },
    { text: "Disable the button while saving", slug: "disabled-state", why: "It becomes a dimmed disabled button, so you can't tell why it can't be pressed or whether the task is in progress. Say 'show in-progress + block repeat presses'." },
  ],
  anatomy: {
    markup: ["<button aria-busy=\"true\"><span class=\"spinner\" aria-hidden=\"true\"></span>Saving…</button> — the result goes in a separate role=\"status\" (this dictionary's note)."],
    aria: [
      "aria-busy=\"true\": the element is being modified, so assistive technologies may wait until it is complete (WAI-ARIA 1.2). Set it back to false when done.",
      "The spinner graphic is aria-hidden; the meaning 'in progress' is carried by the button text ('Saving…') (this dictionary's note).",
    ],
    keyboard: ["Keep focus on the button. Ignore Enter / Space during processing (this dictionary's note)."],
  },
  libraryNotes: {
    "shadcn:Button + Spinner": "An example that puts a Spinner inside the Button",
  },
};

export default term;
