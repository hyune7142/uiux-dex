import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "hard-to-cancel",
  tagline: "Signing up takes seconds; cancelling is hidden, dragged out and redirected",
  summary: "A dark pattern that makes signing up or subscribing easy but cancelling very hard. It hides the cancel menu, makes cancellation possible only by calling customer service, or makes the cancellation process overly complicated and long, so users give up and keep paying (deceptive.design — also called 'Roach Motel'). Appendix A of the FTC report calls it 'Roadblocks to Cancellation' — making sign-up easy while putting cancellation through a tedious, time-consuming process.",
  usage: [
    "Examples from FTC Appendix A: signing people up online but accepting cancellation only through another channel. Allowing cancellation only by phone and then hiding the number, understaffing the cancellation line, narrowing the hours it is answered, or making people who want to cancel listen to sales pitches and upsells.",
    "FTC report body: under the US ROSCA, sellers of recurring charges must make the cancellation method at least as easy as the sign-up or purchase method, allow cancellation through the same medium used to sign up (website or app), and must not make new offers or similar retention attempts that unreasonably delay cancellation (citing the FTC's enforcement policy statement).",
    "deceptive.design's example: signing up for a New York Times subscription takes seconds, but in one test cancelling took about 8 minutes of chatting with an agent. It gives Roach motel (Brignull, 2010) and obstruction (Gray et al. 2018, Mathur et al. 2019) as reference names. NN/g also cites, as an example of obstruction, the FTC suing over Amazon Prime's cancellation process.",
    "Korean law (current text, in force from 2026-07-21): Article 21-2(1)4 of the Korean Act on Consumer Protection in Electronic Commerce covers acts that, without justifiable grounds, obstruct consumers' purchase cancellation, membership withdrawal, contract termination and the like by method (a) (designing cancellation, withdrawal or termination procedures to be more complicated than purchase, sign-up or contract procedures) or method (b) (restricting cancellation, withdrawal or termination to methods different from those used to purchase, sign up or contract). This dictionary does not judge whether a given screen falls under it (not legal advice).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Dark pattern is the name for deceptive design as a whole; hard to cancel is one type of it that blocks the 'way out'." },
    { slug: "confirm", diff: "A confirmation dialog asks once before an action that's hard to undo. Hard to cancel is design that delays cancellation by stacking confirmations or slipping in retention offers — the FTC writes that sellers must not make retention attempts that unreasonably delay cancellation." },
    { slug: "wizard", diff: "A wizard is a flow that helps by splitting long input into steps. Spreading cancellation over more steps than sign-up turns it into the tedious, time-consuming cancellation process the FTC describes — this dictionary's note." },
    { slug: "hidden-subscription", diff: "A hidden subscription 'gets you in' to recurring payments without your knowing; hard to cancel 'keeps you from getting out' when you knowingly try to leave. deceptive.design writes that hidden subscriptions are typically paired with hard to cancel." },
    { slug: "sludge", diff: "Sludge is a behavioral science term for friction in general that makes beneficial choices harder. The Decision Lab gives a tedious cancellation call as an example of sludge." },
  ],
  wrong: [
    { text: "Accept cancellations only by calling customer service", why: "This is a method FTC Appendix A gives as an example of roadblocks to cancellation. Article 21-2(1)4 of the Korean Act on Consumer Protection in Electronic Commerce also covers obstructing cancellation without justifiable grounds by method (b) (restricting cancellation to a method different from sign-up) — this dictionary does not judge whether this screen falls under it (not legal advice)." },
    { text: "Ask 'Are you sure you want to cancel?' once before cancelling", slug: "confirm", why: "If it's hard to undo, one confirmation is a confirmation dialog. Stacking several confirmations or slipping in benefit offers is what makes it hard to cancel — this dictionary's note." },
  ],
  anatomy: {
    markup: ["Place cancellation as a visible <button> in the same place as sign-up (account or subscription management). Finish cancellation with one confirmation and immediately show the result (remaining access period) — this dictionary's note."],
    aria: ["Name the cancel button with its result as is, like 'Cancel subscription'. Give it the same role (button) as other buttons — this dictionary's note."],
    keyboard: ["Every step up to cancellation must be completable with the keyboard alone — don't put it in a hidden menu reachable only by mouse."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
    "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982": "Korean National Law Information Center — E-Commerce Act, Article 21-2(1)4",
  },
};

export default term;
