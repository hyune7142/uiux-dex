import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "interaction-states",
  tagline: "Looks that change with interaction: default, hover, focus, pressed, disabled",
  summary:
    "The look that shows how a component currently relates to interaction. Material 3 defines it as \"States show the interaction status of a component or UI element\" and has six: enabled, disabled, hover, focused, pressed and dragged. Nielsen Norman Group lists the five most common button states — enabled, disabled, hover, focus and pressed — plus loading and selected. States can combine — hovering over a selected chip is both selected and hover (Material 3).",
  table: {
    head: ["State", "Material 3", "Nielsen Norman Group (buttons)", "USWDS (buttons)", "Apple visionOS (buttons)"],
    rows: [
      ["Default", "Enabled", "Enabled (also called default)", "Default", "Idle"],
      ["Hover", "Hover", "Hover", "Hover", "Hover"],
      ["Focus", "Focused", "Focus", "Focus", "—"],
      ["Pressed", "Pressed", "Pressed", "Active", "—"],
      ["Disabled", "Disabled", "Disabled", "Disabled · aria-disabled", "Unavailable"],
      ["Selected", "— (combines with other states)", "Selected (not a button state)", "—", "Selected"],
      ["Loading", "—", "Loading", "—", "—"],
      ["Dragged", "Dragged", "—", "—", "—"],
    ],
  },
  usage: [
    "Define the look for each state and apply it the same way to every component — Material 3: \"Apply states consistently across components\".",
    "Hover, focus and pressed each occur only once at a time on a screen (Material 3: \"There can only be one hover state at a time in a layout\"). There can be several disabled elements.",
    "The default state (enabled) is the usual look that means 'can be pressed'. Nielsen Norman Group writes that it's also called the \"default state\".",
    "It differs from button styles (primary, secondary, tertiary): a button has one style, but its state changes with the user's actions or the system's situation (Nielsen Norman Group).",
    "Color values per state (how many steps darker, what % of state layer) are covered in 'Interaction state colors'.",
  ],
  confusables: [
    { slug: "interaction-state-color", diff: "Interaction state colors are the color rules for how much to change the color in each state (one step darker, state layer +8% and so on). Interaction states are the kinds of states and their meaning, behavior and accessibility (whether they receive focus, how they're conveyed)." },
    { slug: "hover-state", diff: "The hover state is one of the interaction states — the look when you place the mouse pointer over it." },
    { slug: "pressed-state", diff: "The pressed state is one of the interaction states — the brief response at the moment of pressing." },
    { slug: "disabled-state", diff: "The disabled state is one of the interaction states — the look that says it can't be used right now." },
    { slug: "selected-state", diff: "The selected state is the choice or check mark that stays after the interaction ends. Nielsen Norman Group covers it separately, saying it isn't a button state." },
    { slug: "loading-state", diff: "The loading state shows it's 'in progress' after being pressed until the work finishes. Nielsen Norman Group lists it as an additional state outside the five basic ones." },
  ],
  wrong: [
    { text: "Clean up the button styles", slug: "button", why: "You get button styles (levels of emphasis) like primary, secondary and tertiary. For looks that change with interaction, like hover, pressed and disabled, say 'button states' (Nielsen Norman Group distinguishes the two)." },
    { text: "Change the state colors", slug: "semantic-color", why: "It's easily taken as colors that signal the meaning of a result, like success, error and warning (semantic colors). For changes with interaction, say 'hover and pressed states'." },
  ],
  anatomy: {
    markup: [
      "CSS: :hover (hover), :focus-visible (focus), :active (pressed), :disabled (disabled), :read-only (read-only), :checked (checked), :visited (visited link) — MDN pseudo-classes.",
      "States expressed as attributes: disabled, aria-disabled, aria-pressed, aria-selected, aria-checked, aria-busy (this dictionary's note).",
    ],
    aria: ["Hover and pressed are visible responses, so they aren't announced with ARIA. Disabled, selected, checked, pressed toggles and busy are also conveyed to screen readers through attributes (disabled, aria-*) (this dictionary's note)."],
    keyboard: ["Hover doesn't happen with the keyboard — the focus state takes its place. Material 3: the focus state is triggered with the Tab key (or an equivalent key)."],
  },
};

export default term;
