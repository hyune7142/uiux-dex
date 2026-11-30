import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "pour",
  tagline: "Perceivable, Operable, Understandable, Robust — the backbone of WCAG",
  summary:
    "The four principles that group the guidelines and success criteria of the Web Content Accessibility Guidelines (WCAG). For anyone to use web content, it has to be Perceivable, Operable, Understandable and Robust; if any one of them fails, users with disabilities can't use the web (W3C). There are 13 guidelines under the four principles (WCAG 2.2). Calling it POUR, after the initials, makes it easy to remember (WebAIM).",
  table: {
    head: ["Principle", "W3C definition", "Groups of requirements W3C lists (some)"],
    rows: [
      ["Perceivable", "Information and user interface components must be presentable to users in ways they can perceive", "Text alternatives for images, icons and buttons, captions, presenting in multiple ways, easy to see and hear (contrast, etc.)"],
      ["Operable", "User interface components and navigation must be operable", "All functionality from a keyboard, enough time, not causing seizures, finding your way, input modalities beyond the keyboard"],
      ["Understandable", "Information and the operation of the user interface must be understandable", "Readable text (identifying the page language, etc.), predictable behavior, helping users avoid and correct mistakes"],
      ["Robust", "Content must be reliably interpretable by a wide variety of user agents, including assistive technologies", "Valid markup, giving non-standard components a name, role and value"],
    ],
  },
  usage: [
    "WCAG 2.2 includes only those usability guidelines that are especially problematic for people with disabilities (W3C).",
    "MDN explains the four principles in plain terms: content must be perceivable with one or more senses, the UI must be operable in any way — mouse, keyboard, voice and so on — it must be understandable, and it must be built with widely used web standards so it works in a range of browsers now and in the future.",
    "WebAIM writes that memorizing only techniques can produce a site that is technically conformant but hard to use in practice, so keep the principles (people) at the center.",
    "This dictionary's other accessibility principle entries are one success criterion per principle — color contrast and use of color (perceivable), focus visible and target size (operable).",
  ],
  confusables: [
    { slug: "landmarks", diff: "Landmark regions are a piece of markup — region markers like header, nav and main — that help people find their way, while POUR is the four principles that group all such requirements (operable — finding your way; robust — valid markup)." },
    { slug: "reduced-motion", diff: "Reduced motion is one technique for respecting the user's motion setting, while POUR is the full set of four principles. W3C puts not causing seizures and physical reactions under the operable principle." },
    { slug: "color-contrast", diff: "Color contrast is one set of success criteria (1.4.3, 1.4.11) under the perceivable principle." },
    { slug: "focus-visible", diff: "Focus visible is one success criterion (2.4.7) under the operable principle." },
  ],
  wrong: [
    { text: "If the automated checker passes, accessibility is done", why: "WebAIM writes that meeting only the technical standards can produce websites that are \"possible for people with disabilities to access, but only with great difficulty\". W3C also says that meeting the success criteria doesn't mean people with a range of disabilities can always use the content, recommends usability testing, and says to include users with disabilities in it. Try it yourself with a keyboard and a screen reader." },
    { text: "POUR means building a separate screen for people with disabilities", why: "W3C says to make the same web content follow the four principles so anyone can use it. A separate screen appears nowhere in the principles." },
  ],
  anatomy: {
    markup: ["It's a principle, not a UI component. On screen it shows up as images with alt, standard elements like <button> and <a href>, <html lang=\"en\">, and labeled input fields."],
    aria: ["Use role and aria-* to give a name, role and value only to components that can't be built from standard elements (robust)."],
    keyboard: ["Every function you can do with a mouse can also be done with a keyboard, and focus never gets trapped anywhere (operable, W3C)."],
  },
};

export default term;
