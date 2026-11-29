import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "material",
  tagline: "The texture of a surface — opaque, translucent, blurred",
  summary:
    "A design system's named definition of the texture of on-screen surfaces. Apple's HIG says \"A material is a visual effect that creates a sense of depth, layering, and hierarchy between foreground and background elements\", and that it lets background color show through to the foreground to preserve a sense of place. Fluent says \"Material describes the texture of a surface\" and has four: Solid, Mica, Acrylic and Smoke. In both systems each material hides what is behind it to a different degree — Apple says thicker materials (more opaque) are better for text contrast, and thinner materials (more translucent) for keeping the background context visible.",
  kinds: {
    parent: "Materials",
    children: [
      { name: "Solid (Fluent)", note: "The most common opaque material — separates areas with color and different elevations" },
      { name: "Mica (Fluent)", note: "Opaque; in the active window it is subtly tinted with the desktop background color" },
      { name: "Acrylic (Fluent)", note: "Translucent like frosted glass — for transient surfaces such as popovers and menus" },
      { name: "Smoke (Fluent)", note: "Dims the screen underneath to emphasize blocking components such as dialogs — always translucent black" },
      { name: "Liquid Glass (Apple)", note: "The control and navigation layer, such as tab bars and sidebars. Two variants: regular (blur and luminosity adjustment) and clear (highly translucent)" },
      { name: "Standard materials (Apple)", note: "ultraThin, thin, regular and thick (iOS) for the content layer — blur, vibrancy and blending" },
    ],
  },
  usage: [
    "Apple: use Liquid Glass only for the control and navigation layer, and standard materials for the content layer (such as the app background). Do not overuse Liquid Glass on custom controls. As an exception, transient interactive controls in the content layer such as sliders and toggles take on the Liquid Glass appearance while a person is operating them, to emphasize the interaction.",
    "Apple: choose materials by meaning and purpose, not by the color you see — system settings can change their appearance. Use vibrant colors for text on materials.",
    "Fluent: check technical constraints before choosing a material. Solid, Acrylic and Mica follow light and dark mode; Smoke does not.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "Glassmorphism is a style name for translucent, blurred materials. Material is the broader design-system concept that also includes opaque Solid and Mica." },
    { slug: "elevation", diff: "Material is a surface's texture; elevation is a surface's height. Fluent Solid uses color and height together to separate areas." },
    { slug: "backdrop", diff: "Fluent's Smoke material is the layer that dims and covers what is behind a dialog — this dictionary's backdrop. Backdrop is the name of the component (layer); Smoke is the name of that layer's material." },
  ],
  wrong: [
    { text: "Make the whole app background Liquid Glass", why: "Apple says not to use Liquid Glass in the content layer, only for controls and navigation elements." },
    { text: "Cover what's behind the dialog with a glassmorphism material", slug: "backdrop", why: "Dimming and covering what is behind a dialog is Smoke (a backdrop). A blurred glass panel is a different material." },
  ],
  anatomy: {
    markup: ["The web has no separate 'material' property — imitate it with an opaque background, a translucent background + backdrop-filter, a translucent layer and so on (this dictionary's note). Apple's HIG points to SwiftUI, UIKit and AppKit APIs for using the standard materials. That WinUI draws the materials in Windows apps is this dictionary's note."],
    aria: ["Apple says the Liquid Glass appearance can vary with the system's Reduce Transparency and Increase Contrast settings. Keep contrast for text on materials by using vibrant colors."],
    keyboard: ["Materials do not change keyboard behavior. Make the screen behind a blocking material such as Smoke truly non-interactive too (inert) (this dictionary's note)."],
  },
};

export default term;
