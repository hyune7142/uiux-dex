import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "interaction-state-color",
  tagline: "Interaction colors that change with hovering, pressing and selecting",
  summary:
    "Rules for how a component's color changes when you hover over it, press it or select it. Fluent says \"Generally, a component will get darker as someone interacts with it, from the lightest rest state, to a darker hover, all the way to the darkest selected state,\" and writes that the focus state thickens the border instead of changing color, and that Windows does the opposite, getting lighter with interaction. Atlassian uses hovered, pressed, selected, focused and disabled tokens and says \"Keep selected and focused states distinct\". Carbon says values from Black to Gray 70 (in Carbon, higher numbers are darker) get lighter on interaction and values from Gray 60 to White get darker, setting hover a half step, pressed (active) two steps and selected one step apart. Material 3 covers it with a semi-transparent layer of the same color (a state layer): hover +8%, focus +10%, pressed +10%, dragged +16% opacity.",
  table: {
    head: ["State", "Fluent", "Carbon", "Material 3 (state layer)"],
    rows: [
      ["Hover", "Darker than rest", "Half a step — Black–70 (the dark side) gets lighter, 60–White gets darker", "+8%"],
      ["Pressed", "—", "Two steps (e.g. Blue 60 → Blue 80)", "+10%"],
      ["Selected", "Darkest", "One step", "—"],
      ["Focus", "Color unchanged, thicker border", "2px border ($focus)", "+10%"],
    ],
  },
  usage: [
    "Apply the same rule to everything pressable, such as buttons, list items and menu items, so responses are consistent.",
    "Selection persists after the interaction ends, and focus is where the keyboard is now — Atlassian: when both apply, keep the selected treatment and add the focus indicator. Pair selection with cues other than color, such as a check mark, underline or border.",
    "Hover and pressed are momentary states, so they're layered on top of the current state (rest or selected) (Atlassian).",
    "Carbon: the disabled state is exempt from contrast requirements and is deliberately faded, always painted in grays. Use hover colors only for hover.",
    "Material 3: \"A state layer is a semi-transparent covering on an element that indicates its state.\"",
  ],
  confusables: [
    { slug: "semantic-color", diff: "Semantic colors (status colors) signal the meaning of a result, such as success or error, while interaction state colors respond to interaction, such as hovering, pressing and selecting." },
    { slug: "focus-visible", diff: "Focus visible is the outline that shows where keyboard focus is (an accessibility requirement). Interaction state colors are the rules for color changes on hover, press and selection, and Fluent and Atlassian draw focus separately with a border rather than color." },
    { slug: "opacity", diff: "Opacity is the degree of transparency itself, and the Material 3 state layer is one way of using it to show state by covering with a same-color layer at 8–16%." },
    { slug: "interaction-states", diff: "Interaction states are the kinds of states — rest, hover, focus, pressed, disabled — and their meaning, behavior and accessibility. Interaction state colors are the rules for how much to change the color for each of those states." },
  ],
  wrong: [
    { text: "Show the selected item in the focus color", slug: "focus-visible", why: "Atlassian distinguishes selected from focused and says not to use focus tokens to show selection." },
    { text: "Change the color on hover", why: "It leaves out whether darker or lighter, and by how much, so every state ends up different. Say it in steps (half a step, one step) or as a state layer %." },
  ],
  anatomy: {
    markup: [
      "CSS: change the color variable per state — :hover, :active (pressed), :focus-visible (focus), [aria-selected=\"true\"], [aria-pressed=\"true\"], :checked (selected), :disabled (this dictionary's note).",
      "Material 3 state layer: cover with a layer painted in the content color (usually an on color) at the opacity for each state — only one state layer at a time.",
    ],
    aria: ["Also convey selection with aria-selected, aria-pressed or aria-checked (this dictionary's note). Pair color with cues such as a check, underline, border or shape change (Atlassian)."],
    keyboard: ["A focused element is shown with a focus ring, not a color — Carbon writes that the focus indicator must exceed 3:1 contrast."],
  },
};

export default term;
