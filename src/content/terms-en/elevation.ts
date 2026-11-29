import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "elevation",
  tagline: "Levels for how far a surface appears to float",
  summary:
    "Defined levels for how far a surface on screen appears to float above the surface behind it. Material 3 calls it \"the distance between two surfaces on the z-axis\" and measures it in dp. Fluent calls it \"the perceived distance between an object and the surface behind it using shadows and light\", and says elevation creates visual cues that aid scanning and signal importance. How elevation is drawn differs by source — Fluent uses the blur size of shadows, Material 3 uses shadows or surfaces of a different color (tonal surface), and Atlassian pairs a surface color with a shadow (in dark mode, the higher the surface, the lighter it is).",
  table: {
    head: ["Source", "Levels", "How elevation is drawn"],
    rows: [
      ["Material 3", "Levels (distance measured in dp)", "Shadows or surfaces of a different color — unlike M2, shadows only when needed, with color expressing elevation"],
      ["Fluent 2", "Shadow 2, 4, 8, 16 (low levels), 28, 64 (high levels)", "Number = blur in px. Sharp shadows mean close, large soft shadows mean far"],
      ["Atlassian", "sunken, default, raised, overlay (+ special overflow)", "Surface color + shadow pair. Only raised and overlay have shadows. In dark mode, higher surfaces are lighter"],
    ],
  },
  usage: [
    "Which level goes where: Fluent's table has separate light and dark columns — shadow 16 is for borderless cards and pressed FABs in light and for callouts and hover cards in dark; 28 is for bottom sheets, side navigation and raised tab bars in both; 64 is for popup dialogs in light and for panels and popup dialogs in dark. Atlassian puts overlay on modals, dialogs, dropdown menus and floating toolbars.",
    "Interaction: Material 3 says all Material buttons rise one level on hover (e.g. FAB 3 → 4). Atlassian raises UI being dragged to overlay and returns it to its original elevation when dropped.",
    "Use it sparingly: Material 3 says to use only a small number of levels, and Atlassian says overusing raised and overlay clutters the screen, so use borders or spacing when they're enough.",
    "Dark mode: Atlassian says shadows are hard to see, so it changes the surface color too. Material 3's 'tonal elevation (tonal surface)' also expresses elevation with color — grouping the two as the same approach is this dictionary's note.",
  ],
  confusables: [
    { slug: "shadow", diff: "Elevation is a level (distance) of 'how far it floats', and a shadow is one of the means of drawing it. Material 3 tokens hold no shadow or color; the platform defines the shadow values for each level." },
    { slug: "material", diff: "Elevation is the height of a surface; material is the surface's texture (opaque, translucent, blurred). Fluent's Solid material separates areas with color and different elevations." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the principle of what to make people see first, and elevation is one way of creating that hierarchy with z-axis height (Fluent: elevation increases visual weight to create hierarchy)." },
    { slug: "surface-color", diff: "Elevation is how far a surface floats, and surface is that surface's color. Carbon makes the surface one step lighter each time a layer is added in dark themes to show the layers." },
  ],
  wrong: [
    { text: "Give the card a strong shadow", slug: "shadow", why: "Saying only 'shadow' doesn't set a level. When several surfaces overlap, say 'how many levels high' so the order lines up with menus and dialogs." },
    { text: "Separate elevation only with shadows in dark mode too", why: "Atlassian says shadows are hard to see in dark mode, so it changes the surface color too." },
  ],
  anatomy: {
    markup: [
      "Define levels as tokens (e.g. the pair elevation.surface.raised + elevation.shadow.raised — Atlassian). Set stacking order separately with z-index or the top layer (this dictionary's note).",
      "Material 3 tokens hold only the z-axis distance; the platform defines the shadows and values for each level.",
    ],
    aria: ["Elevation is a visual cue. Check text contrast on higher surfaces in dark mode separately (Atlassian: don't assume it passes in dark just because it passed in light)."],
    keyboard: ["Focus order stays the same even when elevation changes. When the highest surface appears, like a dialog, move focus into it (this dictionary's note)."],
  },
};

export default term;
