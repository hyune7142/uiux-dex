import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "button",
  tagline: "Something that, when pressed, makes a task happen right on this screen",
  summary:
    "An element that makes a 'task' happen when pressed, such as saving, sending or opening. If it 'navigates' to another address, it is not a button but a link. Buttons on one screen take different looks according to their importance — the single most important one is a filled primary button, and the rest are toned down to outlined secondary buttons or text-only text (ghost) buttons. Using HTML <button> gives you keyboard (Enter, Space) and screen reader support automatically.",
  kinds: {
    parent: "Button — looks split by importance",
    children: [
      { name: "Primary button", note: "A filled button. Only for the single most important action on that screen." },
      { name: "Secondary button", note: "Outlined only, or a pale background. For less important actions placed alongside, such as Cancel or Back." },
      { name: "Ghost / text button", note: "Text only, with no border or background. For the lightest actions, such as 'See more' inside a card." },
      { name: "Destructive button", note: "Red. For actions that are hard to undo, such as Delete — usually paired with a confirmation dialog." },
    ],
  },
  usage: [
    "To 'run' something on this screen, such as saving, sending, adding to cart or opening a dialog.",
    "Only one primary button per area. If everything is painted bold, no one can tell what matters.",
    "Write button labels as verbs that say what will happen, such as 'Place order' rather than 'OK'.",
    "For a state that can't be pressed (disabled), say next to it why it can't be pressed. A gray button alone leaves the reason unknown.",
  ],
  confusables: [
    { slug: "link", diff: "A button runs a task on this screen; a link navigates to another address (page or section). Choose by 'where pressing takes you', not by looks." },
    { slug: "icon-button", diff: "An icon button is a button with only a picture and no text. Use it only when the picture alone is clear, and give it a separate name (aria-label)." },
    { slug: "split-button", diff: "A split button attaches a ▾ button next to a default-action button to let you choose similar alternative actions. A button does only one action." },
    { slug: "toggle-button-group", diff: "A toggle button stays pressed when pressed and has an on/off state (aria-pressed). A regular button does the same thing every time it is pressed and has no state." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the principle of deciding what to see first among many elements, and buttons are the part it is most often applied to. This dictionary's note: only the single primary button gets the filled accent color; the rest are toned down to outlined or text buttons." },
    { slug: "signifier", diff: "A signifier is a cue that something can be pressed, and the rounded-rectangle shape, border and depth are a button's signifiers. When the cues are weak, as with ghost buttons, it takes longer to find them (NN/g)." },
    { slug: "visual-interference", diff: "Visual interference is a dark pattern that tones down the 'cancel/decline' option the user is looking for into a pale text link to steer them elsewhere (FTC False Hierarchy). Dividing weight between primary and secondary buttons is itself normal design." },
    { slug: "confirmshaming", diff: "Confirmshaming is a dark pattern that writes the text of a decline button or link in words that belittle the user. Button text says plainly what will happen when pressed." },
    { slug: "primary-color", diff: "Primary and secondary buttons divide the weight of buttons; primary and secondary colors are color roles. Primary buttons just often use the primary color — Material 3 gives a close button as an example of the secondary color role." },
    { slug: "disabled-state", diff: "Disabled is one state a button can have — disabled removes it from the tab order, while aria-disabled keeps it (USWDS)." },
    { slug: "loading-state", diff: "The loading state is the state in which a button shows 'in progress' after being pressed until the task finishes (Nielsen Norman Group: the default look + a spinner left of the label)." },
  ],
  wrong: [
    { text: "Add a Place order link", slug: "link", why: "It gets built as <a>, so Space won't press it and screen readers read it as 'link'. If it's an action run on this screen, say 'button'." },
    { text: "Order toggle button", slug: "toggle-button-group", why: "You get an aria-pressed button that stays pressed. If it's an action run with one press, just say 'button'." },
  ],
  anatomy: {
    markup: [
      "<button type=\"button\">text</button>. For submitting inside a form, type=\"submit\". Don't build it with <div onclick>.",
      "Show importance by changing only the look (filled, outlined, text only) of the same <button>.",
    ],
    aria: [
      "The name is the text inside the button. Without text, use aria-label.",
      "When making it unpressable, disabled also removes focus. If you want the reason to be read, keep it with aria-disabled=\"true\" and block only the press.",
    ],
    keyboard: ["Focus with Tab, press with Enter / Space.", "Don't remove the focus outline (:focus-visible)."],
  },
};

export default term;
