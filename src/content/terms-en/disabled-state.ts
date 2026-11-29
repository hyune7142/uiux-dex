import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "disabled-state",
  tagline: "A faded look telling you it can't be used right now",
  summary: "A state that tells you a component isn't working right now. Material 3: \"A disabled state communicates when a component or element isn't interactive\" — shown through color changes and reduced elevation, and it can't be focused, dragged or pressed. Carbon: it prevents interaction when permissions, dependencies or prerequisites are unmet. WAI-ARIA 1.2 aria-disabled: \"perceivable but disabled, so it is not editable or otherwise operable.\" There are two implementations — HTML disabled is removed from the tab order, while aria-disabled=\"true\" stays in the tab order but the app must block activation (USWDS).",
  kinds: {
    parent: "Disabled state",
    children: [
      { name: "disabled attribute", note: "Doesn't receive focus and is removed from the tab order. Isn't submitted with the form (MDN)." },
      { name: "aria-disabled=\"true\"", note: "Stays in the tab order so screen readers can find it. The app must block mouse and keyboard activation itself (USWDS)." },
      { name: "Hidden (Carbon Hidden)", note: "Not shown at all, so users don't know the option exists (one of Carbon's disabled variants)." },
    ],
  },
  table: {
    head: ["Source", "Focus and reading", "Contrast", "Look"],
    rows: [
      ["Material 3", "Doesn't receive focus", "Doesn't need to meet contrast requirements", "Color change + reduced elevation"],
      ["Carbon", "Default disabled isn't read by screen readers", "—", "Component 50% and text 25% opacity, no hover, not-allowed cursor"],
      ["Nielsen Norman Group", "Let it receive Tab focus with aria-disabled", "Can be low but should stay readable", "Gray, desaturated, lower contrast"],
      ["USWDS", "disabled is removed from the tab order; aria-disabled stays", "—", "Style aria-disabled to match disabled"],
      ["W3C APG", "disabled if it can be inferred from context; items inside menus receive focus (aria-disabled)", "—", "—"],
    ],
  },
  usage: [
    "Carbon: when it's temporarily unavailable because of dependencies or prerequisites (a temporary state caused by the user's action or inaction). When the condition is met it returns to the default state, and meanwhile it shouldn't disappear from the screen.",
    "Explain why it can't be used and how to make it usable (USWDS). If it affects several items or the primary action, you can put a warning notification above it (Carbon).",
    "If users need to read the content, use read-only instead of disabled (Carbon).",
    "Material 3: if a floating action button's action is unavailable, don't disable it — don't show it at all.",
    "Sources disagree about focus (see the table above). This dictionary's note: if the reason must be readable, keep focus with aria-disabled, and let items inside a group you scan with arrow keys, such as a menu, receive focus too (APG).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "Interaction states are the whole set of states; disabled is the one that says 'can't be used right now'. Material 3: there can be several disabled elements on a screen." },
    { slug: "read-only-state", diff: "Read-only only stops the content from being changed; it can still be focused, selected, copied and submitted (MDN, WAI-ARIA 1.2: \"not editable, but is otherwise operable\"). Disabled can't even receive focus and isn't submitted." },
    { slug: "loading-state", diff: "A loading state makes you wait briefly because what you pressed is in progress; disabled means it can't be used because a condition isn't met. Loading usually adds a spinner to the default look (Nielsen Norman Group)." },
    { slug: "button", diff: "A button is a component, and disabled is one state it can have. A disabled button should explain why, and you decide whether to keep it in the tab order (aria-disabled)." },
  ],
  wrong: [
    { text: "Make the button unpressable", why: "Just adding disabled makes it gray and removes it from the tab order, so nobody knows why it can't be pressed. Also say whether to explain the reason and whether to keep focus (aria-disabled)." },
    { text: "Disable the input so it can't be edited", slug: "read-only-state", why: "A disabled input can't be focused or copied and isn't submitted with the form (MDN). To only show it and not allow changes, say 'read-only (readonly)'." },
  ],
  anatomy: {
    markup: [
      "<button disabled> — removed from the tab order and can't be pressed. For a whole group, <fieldset disabled>.",
      "<button aria-disabled=\"true\"> — stays in the tab order. Block activation yourself on click and keydown (USWDS).",
    ],
    aria: [
      "aria-disabled: \"perceivable but disabled, so it is not editable or otherwise operable\" (WAI-ARIA 1.2). Screen readers can also tell it's disabled (this dictionary's note).",
      "Link the reason it can't be used with aria-describedby (this dictionary's note).",
    ],
    keyboard: ["Tab skips disabled. Tab stops on aria-disabled, but Enter and Space must not activate it."],
  },
};

export default term;
