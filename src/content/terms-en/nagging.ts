import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "nagging",
  tagline: "Even after you decline, it offers only 'Not Now' and asks again",
  summary: "A deceptive pattern that persistently interrupts what the user is trying to do with requests to do something else that may not be in their interest (deceptive.design). Each interruption takes time and attention, like a kind of tax, and as it adds up the user gives up and decides it is easier to just comply. FTC Appendix A defines it as asking repeatedly and disruptively, or keeping on asking while giving no way to decline permanently; the EDPB defines it as 'Continuous prompting' (the guidelines' footnote: closely related to 'Nagging' in the academic literature).",
  usage: [
    "FTC Appendix A's example: asking for data or permission to allow cookies, and repeatedly presenting the choices as \"Yes\" or \"Not Now\" instead of \"Yes\" or \"No\". deceptive.design's example: in 2018 Instagram repeatedly asked users to turn on notifications for months, and the only option to decline was \"Not Now\", so the requests kept coming (Gray et al., 2018).",
    "EDPB 'Continuous prompting': repeatedly asking for more personal data than necessary or for consent to new processing purposes. It can repeat on one device or across several, and users worn out by declining every time they use the service are likely to give in eventually.",
    "NN/g's example: continuing to pester about a request already declined — when mobile app permission requests keep popping up, declining takes so much effort that people may give up.",
    "Honest alternative: make the decline option a clear 'No' and remember the refusal so you don't ask again — if you must ask again, ask once, at the moment the user tries to use that feature — this dictionary's note.",
    "Korean law (current text, in force 2026-07-21): Article 21-2(1)5 of Korea's E-Commerce Act covers repeatedly demanding, through pop-up windows and the like, that consumers change what they have already chosen or decided, thereby obstructing free decision-making. Proviso: excluded where consumers can choose not to receive that request for at least a period set by Presidential Decree — Article 27-2 of the Enforcement Decree sets that period at 7 days. This dictionary does not judge whether any case falls under it (not legal advice).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "A deceptive pattern is deceptive design as a whole; nagging is the type within it that won't take no for an answer and keeps asking." },
    { slug: "popup", diff: "A pop-up is a window the page shows; nagging is showing an already-declined request again via pop-ups or similar. Korea's E-Commerce Act, Article 21-2(1)5, covers repeatedly making requests through pop-up windows and the like." },
    { slug: "modal", diff: "A modal dialog blocks the page behind it and asks for an answer. If nagging is shown as a modal dialog, every time you try to do something you are blocked by the same request and must answer it — this dictionary's note." },
    { slug: "permission-priming", diff: "Permission priming is a screen that explains the reason once, at the moment you try to use a feature. NN/g cites mobile app permission requests that keep popping up as an example of nagging." },
  ],
  wrong: [
    { text: "Offer only 'Not Now' as the decline option and show it again every time the app opens", why: "This is exactly the 'Yes/Not Now' shape that FTC Appendix A cites as an example of nagging." },
    { text: "Add a screen explaining why before asking for notification permission", slug: "permission-priming", why: "That is permission priming, which explains the reason once at the moment of using a feature. As long as it doesn't keep asking again after a refusal, it isn't nagging." },
  ],
  anatomy: {
    markup: ["Give the request an option that declines permanently, such as 'No', and store the declined state. Put the way to turn it back on in Settings — this dictionary's note."],
    aria: ["When the request window appears, move focus into it, and when it closes, return focus to where the user was. Put the outcome in the decline button's name ('No, don't ask again') — this dictionary's note."],
    keyboard: ["Esc must be able to close the request window, and the screen should state whether Esc is remembered as a refusal — this dictionary's note."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — E-Commerce Act, Article 21-2(1)5",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0%EC%8B%9C%ED%96%89%EB%A0%B9/%EC%A0%9C27%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — Enforcement Decree of the E-Commerce Act, Article 27-2 (7-day limit on change requests)",
  },
};

export default term;
