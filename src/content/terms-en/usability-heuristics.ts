import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "usability-heuristics",
  tagline: "Ten rules of thumb for checking an interface",
  summary:
    "Jakob Nielsen's ten general principles for interaction design. They are called 'heuristics' because they are broad \"rules of thumb\" rather than specific usability guidelines (NN/g). Nielsen first created them with Rolf Molich in 1990 for heuristic evaluation and refined them in 1994 with a factor analysis of 249 usability problems — explanations and examples were added in 2020, but the ten themselves have stayed the same since 1994 (NN/g). IxDF writes that they are the most commonly used tool in heuristic evaluation (a method in which experts scan an interface against rules of thumb to find problems).",
  table: {
    head: ["No.", "Original name (NN/g)", "Plain-language name", "Summary of the NN/g definition", "NN/g article"],
    rows: [
      ["1", "Visibility of System Status", "Showing the system's status", "Always keep people informed about what is happening now, through appropriate feedback within a reasonable time", "/articles/visibility-system-status/"],
      ["2", "Match Between the System and the Real World", "Matching the system to the real world", "Use the user's words and concepts rather than internal jargon, and present things in a natural order following real-world conventions", "/articles/match-system-real-world/"],
      ["3", "User Control and Freedom", "User control and freedom", "Provide a clearly marked \"emergency exit\" from actions taken by mistake, without an extended process — undo and redo, a cancel button", "/articles/user-control-and-freedom/"],
      ["4", "Consistency and Standards", "Consistency and standards", "Don't make people wonder whether different words, situations or actions mean the same thing. Follow platform and industry conventions", "/articles/consistency-and-standards/"],
      ["5", "Error Prevention", "Preventing errors", "Design that prevents problems in the first place beats good error messages — remove error-prone conditions, or ask for confirmation before acting", "/articles/slips/"],
      ["6", "Recognition Rather than Recall", "Recognition rather than recall", "Reduce memory load by making elements, actions and options visible", "/articles/recognition-and-recall/"],
      ["7", "Flexibility and Efficiency of Use", "Flexibility and efficiency of use", "Speed up experts with shortcuts hidden from novices, and let people tailor frequent actions", "/articles/flexibility-efficiency-heuristic/"],
      ["8", "Aesthetic and Minimalist Design", "Aesthetic and minimalist design", "Don't include irrelevant or rarely needed information — extra information competes with the needed information and makes it less visible", "/articles/aesthetic-minimalist-design/"],
      ["9", "Help Users Recognize, Diagnose, and Recover from Errors", "Helping users recognize, diagnose and recover from errors", "Error messages state the problem precisely in plain language (no error codes) and suggest a solution", "/articles/error-message-guidelines/"],
      ["10", "Help and Documentation", "Help and documentation", "It's best if no explanation is needed, but if it is, provide short help that is easy to find, focused on the task, and lists concrete steps", "/articles/help-and-documentation/"],
    ],
  },
  usage: [
    "Heuristic evaluation (IxDF): a few experts scan the interface separately, note which heuristics are violated, then combine their findings and sort them by severity. IxDF recommends 3–5 evaluators and writes that it can't replace testing with real users — in one comparison study (Bailey et al.), 43% of the 'problems' heuristic evaluation found were not real problems.",
    "In explaining No. 4, 'Consistency and Standards', NN/g cites Jakob's law (users spend most of their time on other products) as the basis. Keep both internal consistency (within one product) and external consistency (industry conventions).",
    "No. 5, 'Error Prevention', divides errors into two kinds: slips (unconscious errors caused by inattention) and mistakes (conscious errors caused by a mismatch between the mental model and the design) (NN/g) — see the slips and mistakes entry.",
    "No. 8, 'Aesthetic and Minimalist Design', doesn't mean to use flat design; it means to keep content and visual design focused on the essentials (NN/g). It's a different matter from the aesthetic–usability effect, where people 'perceive' good-looking design as easier to use — this dictionary's note.",
    "No. 10, 'Help and Documentation', says to present it in context, right at the moment it's needed (NN/g) — contextual help (such as a toggletip) is an example.",
  ],
  confusables: [
    { slug: "recognition-over-recall", diff: "Recognition rather than recall is an entry that covers the 6th of the ten principles on its own (NN/g, IxDF)." },
    { slug: "undo", diff: "Undo / Redo is a UI pattern, and No. 3, 'User Control and Freedom', is its basis — NN/g gives \"Support Undo and Redo\" as a tip for this principle." },
    { slug: "jakobs-law", diff: "Jakob's law is the law that 'users expect things to work the way they learned on other sites', and No. 4, 'Consistency and Standards', is the principle of following conventions to meet that expectation. NN/g cites Jakob's law as the basis in its explanation of No. 4." },
    { slug: "aesthetic-usability-effect", diff: "No. 8, 'Aesthetic and Minimalist Design', is a design principle of removing irrelevant information, while the aesthetic–usability effect is the phenomenon of perceiving good-looking design as easier to use. The names are similar, but they are different concepts — this dictionary's note." },
    { slug: "toggletip", diff: "A toggletip is a help UI opened in place, and No. 10, 'Help and Documentation', is the principle of showing help in place, at the moment it's needed (NN/g)." },
    { slug: "slips-and-mistakes", diff: "Slips and mistakes is an entry that covers in detail the two types of error that No. 5, 'Error Prevention', distinguishes." },
    { slug: "minimalism", diff: "No. 8, 'Aesthetic and Minimalist Design', is a usability principle of removing irrelevant information, while minimalism is a visual style that pushes taking away across the whole look (NN/g: the features from its analysis of 112 sites — flat, limited colors, few elements, white space, dramatic type)." },
  ],
  wrong: [
    { text: "We did a heuristic evaluation, so we don't need user testing", why: "IxDF writes that heuristic evaluation can't replace testing with real users. Use the two together." },
    { text: "Polish the screen to look nice, following principle 8", slug: "aesthetic-usability-effect", why: "No. 8 is not about decoration but a principle of removing irrelevant information. Feeling that good-looking things are easier to use is the aesthetic–usability effect." },
  ],
  anatomy: {
    markup: ["It is not a UI component but a set of evaluation and design principles. On screen they appear as progress indicators (1), plain language (2), cancel and undo (3), layouts that follow conventions (4), confirmations and constraints (5), visible options (6), keyboard shortcuts (7), pared-down screens (8), clear error messages (9) and contextual help (10)."],
    aria: ["Announce system status (No. 1) to screen readers too — save and upload results with role=\"status\", urgent errors with role=\"alert\"."],
    keyboard: ["Shortcuts (No. 7) are only a hidden accelerator, so they shouldn't be the only way — also provide visible buttons or menus that do the same thing."],
  },
};

export default term;
