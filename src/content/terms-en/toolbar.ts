import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "toolbar",
  tagline: "A bar that gathers frequently used tool buttons in one row",
  summary: "A bar that gathers tool buttons frequently used for the current task in one row, like bold, italic, align and link in a writing app. Even with many buttons, on the keyboard one Tab enters the bar, the arrow keys move between buttons, and one more Tab leaves it (the WAI-ARIA APG toolbar pattern) — you don't have to Tab through ten buttons one by one. Inside, icon buttons, toggle buttons and menu buttons are usually grouped with separators.",
  usage: [
    "When there are several tools for one target of work, as in text or image editors or a tool row above a table.",
    "Group tools of the same kind with separators (text style | alignment | insert).",
    "If width runs short, move less-used tools into a 'More' menu.",
    "The site-wide menu and logo row is not a toolbar but a header (navigation).",
  ],
  confusables: [
    { slug: "button-group", diff: "A button group is a simple grouping (role=\"group\") where Tab stops on every button. A toolbar is entered with one Tab and navigated with the arrow keys." },
    { slug: "toggle-button-group", diff: "A toggle button group is a set of a few on/off buttons; a toolbar is a larger bar that holds such groups along with ordinary buttons and menus in one row, navigated with the arrow keys." },
    { slug: "icon-button", diff: "An icon button is one button placed inside the bar; a toolbar is the container that holds those buttons and ties their keyboard movement together." },
    { slug: "header", diff: "A header is the logo and menu row at the top of a site that takes you to other pages. A toolbar gathers tools for the content you are editing now." },
    { slug: "rich-text-editor", diff: "A rich text editor is the whole input combining a formatting toolbar and the writing area. A toolbar is the set of buttons above it." },
    { slug: "navigation-bar", diff: "A navigation bar (top app bar) centers on the screen title and back navigation, with only a few actions alongside. A toolbar is a set of editing tools." },
    { slug: "menubar", diff: "A menubar lists menu names, and pressing one opens a list of commands. In a toolbar, buttons act immediately. Both use one Tab + arrow-key movement." },
    { slug: "divider", diff: "A divider (role=\"separator\") is a single vertical line that splits groups of buttons inside a toolbar. A toolbar is the whole bar holding the buttons." },
    { slug: "settings-screen", diff: "Settings is where preferences you rarely change are gathered. ui-patterns.com says not to put frequently used actions in settings but to move them to a toolbar." },
  ],
  wrong: [
    { text: "Put a header above the editor", slug: "header", why: "You get a site header with a logo and menu. If it's a row that gathers editing tools, it's a 'toolbar (tool bar)'." },
    { text: "Formatting button group", slug: "toggle-button-group", why: "You get only a few on/off buttons, missing alignment, insert link and arrow-key movement. If it's a bar for all the tools, it's a 'toolbar'." },
  ],
  anatomy: {
    markup: ["<button>s + role=\"separator\" dividers inside <div role=\"toolbar\" aria-label=\"Text formatting\">.", "A horizontal bar keeps the aria-orientation default (horizontal)."],
    aria: ["Give the toolbar a name (aria-label). If there is more than one toolbar on the screen, the names tell them apart.", "aria-pressed for on/off tools; aria-haspopup and aria-expanded for tools that open menus."],
    keyboard: ["Tab: enters the bar once and leaves it at once (remembering the last focus position).", "←/→: move between buttons (sometimes wrapping from the end to the start); Home/End: first and last. Enter or Space: press."],
  },
  libraryNotes: {
    "swiftui:.toolbar(content:)": "For a bottom bar, use ToolbarItemPlacement.bottomBar",
  },
};

export default term;
