import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "visual-interference",
  tagline: "Steering an important choice with size, color and position",
  summary:
    "A dark pattern that hides, obscures or disguises information that users expect to be clear and to look the way they expect (deceptive.design). The methods are small, low-contrast text, a chaotic, overwhelming interface, and important information placed in a style or location people don't expect. FTC Appendix A calls it 'Misdirection' (focusing attention on one thing to distract from another) and 'False Hierarchy' (steering toward a particular choice through contrasting visual prominence), and the EDPB calls it 'Hidden in plain sight'.",
  usage: [
    "Examples from FTC Appendix A — False Hierarchy: during cancellation, 'Keep subscription' is a bright orange button while 'Cancel subscription' is hidden below it as a small, pale gray link. Misdirection: the subtotal is highlighted in a bright green box while the mandatory taxes and fees sit lower down without emphasis, so people don't see that the final amount is larger.",
    "deceptive.design's example: on a Tesla app purchase screen, the notice that \"upgrades cannot be refunded\" was the lowest-contrast text on that screen. It gives Misdirection (Brignull, 2010), False hierarchy (Gray et al., 2018) and Visual interference (Mathur et al., 2019) as reference names.",
    "EDPB 'Hidden in plain sight': placing privacy-related information and settings in a less noticeable form (small text, hard-to-read low contrast and so on) to lead people toward more data collection. The same guidelines write that not every option has to look the same, but if one is emphasized, it should be the one that uses the least personal data (in the context of privacy settings).",
    "A hierarchy with one primary button is normal design in itself. The problem is demoting the choice users are looking for (decline, cancel, necessary only) so it doesn't look like a button, or burying it — this dictionary's note.",
    "Korean law (current text, in force from 2026-07-21): Article 21-2(1)3 of the Korean Act on Consumer Protection in Electronic Commerce covers displaying options concerning purchase or use, membership sign-up, contract conclusion, or purchase cancellation, membership withdrawal or contract termination with a visually conspicuous difference in size, shape, color and the like, where it falls under (a) (risk of misleading people into thinking only a particular option can be chosen) or (b) (risk of misleading people into thinking a particular option must be chosen). This dictionary does not judge whether a given screen falls under it (not legal advice).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "A deceptive pattern (dark pattern) is the name for deceptive design as a whole, and visual interference is the type that deceives through 'how things look'." },
    { slug: "button", diff: "A button is a pressable component, and dividing weight between primary and secondary buttons is normal design. Visual interference is demoting the 'cancel or decline' option users are looking for to a faint text link to push them toward the other (the FTC's False Hierarchy example)." },
    { slug: "visual-hierarchy", diff: "Visual hierarchy is the principle of deciding what people see first, and visual interference is arranging that hierarchy against the user — the FTC calls it 'False Hierarchy'." },
    { slug: "von-restorff-effect", diff: "The Von Restorff effect is the phenomenon that the one thing that differs stays in the eye and memory. The FTC's Misdirection focuses attention on one side that way to draw the eye away from the other (fees, conditions) — that it is an abuse of the principle is this dictionary's note." },
  ],
  wrong: [
    { text: "Hide 'Cancel subscription' below as a small gray link", why: "That is exactly the look FTC Appendix A gives as an example of False Hierarchy." },
    { text: "Emphasize just the one primary button", slug: "visual-hierarchy", why: "Emphasizing the primary button that goes to the next step is visual hierarchy. As long as it doesn't hide the other choices the user can make, it isn't deception." },
  ],
  anatomy: {
    markup: ["Build the options the user can choose from as the same kind of element (two <button>s, or radios in the same group). Put important information such as conditions, fees and non-refundability at body size and contrast, close to the button being pressed — this dictionary's note."],
    aria: ["Don't make the decline option plain text with no role. Give both choices names that state their result as is ('Only necessary') — this dictionary's note."],
    keyboard: ["Both choices must be in the Tab order. If the side demoted on screen is also dropped from Tab, keyboard users can't choose it — this dictionary's note."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — E-Commerce Act, Article 21-2(1)3",
  },
};

export default term;
