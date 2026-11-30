import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "focus-visible",
  tagline: "Make it visible where the keyboard focus is",
  summary:
    "Any keyboard-operable UI must have a mode of operation where the keyboard focus indicator is visible — WCAG 2.2 success criterion 2.4.7 Focus Visible (AA). The aim is to let people know which element has the keyboard focus (W3C). 2.4.11 Focus Not Obscured (Minimum) (AA), new in 2.2, requires that a component receiving focus is not entirely hidden by author-created content (sticky headers and footers, cookie banners, etc.). In CSS, :focus-visible is a pseudo-class that matches only when the browser decides focus should be made evident (MDN).",
  usage: [
    "The \"mode of operation\" in 2.4.7 allows browsers to optimize, for example by showing the focus indicator only when the keyboard is used. The focus indicator must not disappear after a period of time (W3C).",
    "A focus indicator is usually non-text, like a border or outline, so it is also subject to 1.4.11 Non-text Contrast (3:1) (W3C). MDN also writes that focus indicators should be at least 3:1, and that this helps people with low vision and people viewing the screen in sunlight.",
    ":focus vs :focus-visible (MDN): :focus always matches when focus arrives, so clicking a button with a mouse also shows an outline. Because that looked unappealing, outlines were often removed — but removing focus styles leaves sighted keyboard users unable to use the page. :focus-visible follows the browser's judgment (e.g. not shown on a button clicked with a mouse, shown on a field you type into) while letting you change only the look.",
    "2.4.11 allows partial obscuring (AA) but says to design so focus is obscured as little as possible. Sticky headers and footers and non-modal dialogs are common causes; a cookie banner passes if it's made modal or kept from overlapping with scroll padding (scroll-padding) (W3C).",
    "Focused state (Material 3): \"A focused state communicates when a user has highlighted an element, using an input method such as a keyboard or voice.\" Nielsen Norman Group says to show focus with a border or outline, not just a color change (it's the standard signal so people expect it, and a color change alone may go unnoticed by people with low vision). Apple: use a focus ring for text and search fields, and a highlight for lists and collections.",
  ],
  confusables: [
    { slug: "skip-link", diff: "A skip link lets keyboard users skip repeated menus and usually appears only when it receives focus. Focus visible is the criterion for showing where focus is right now, so a skip link also has to be visible when focus lands on it to be usable — this dictionary's note." },
    { slug: "pour", diff: "POUR is the full set of four principles, and focus visible is a pair of success criteria (2.4.7, 2.4.11) under the operable principle." },
    { slug: "interaction-state-color", diff: "Interaction state color is the rule for color changes on hover, press and selection, while focus visible is an outline showing where the keyboard focus is. Fluent and Atlassian draw focus separately as a border rather than a color, and say to tell selection and focus apart." },
    { slug: "hover-state", diff: "Hover is the mouse pointer's position, so the keyboard never triggers it. Focus visible shows the keyboard focus position." },
    { slug: "selected-state", diff: "Selected is the result of a choice, so it stays even when focus leaves. Focus visible is where the keyboard is right now, and the two are drawn separately." },
  ],
  wrong: [
    { text: "The blue border when you click a button is ugly, so set outline: none", why: "MDN writes that removing focus styles leaves sighted keyboard users unable to use the page. To hide it only for the mouse, use :focus-visible." },
    { text: "Show the outline for just 1 second when focus arrives", why: "W3C's Understanding 2.4.7 says the focus indicator must not disappear on a time limit." },
  ],
  anatomy: {
    markup: ["Put focus styles on :focus-visible instead of :focus. If there's a sticky header or footer, use scroll-padding so the focused element isn't hidden."],
    aria: ["The focus indicator is a visible cue, and ARIA can't replace it. Screen readers announce the name and role of the focused element separately."],
    keyboard: ["Every time you move with Tab or Shift+Tab, where the focus is right now must be visible. The indicator should also show when focus is moved by script (MDN: focus styles are needed when managing focus with script too)."],
  },
};

export default term;
