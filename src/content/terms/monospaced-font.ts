import type { Term } from "../schema";

const term: Term = {
  slug: "monospaced-font",
  nameKo: "고정폭 글꼴",
  nameEn: "Monospaced font",
  category: "style",
  subcategory: "typography",
  aliases: ["고정폭 글꼴", "고정폭 폰트", "모노스페이스", "코드 글꼴", "monospaced font", "monospace", "mono font", "fixed-width font", "ui-monospace", "proportional font"],
  tagline: "모든 글자 폭이 똑같은 글꼴",
  summary:
    "모든 글자의 폭이 똑같은 글꼴. Butterick's Practical Typography는 Courier·Menlo·Consolas를 예로 들며 '모든 글자가 같은 폭이라 고정폭(monospaced)이라 부르고, 글자마다 폭이 다르면 비례(proportional) 글꼴'이라 한다. IxDF도 '모든 글자를 같은 폭으로 보여 주는 서체를 Monospace라 한다'고 쓴다. CSS 일반 글꼴 이름 monospace는 '모든 글리프가 같은 고정 폭'인 글꼴을 고른다(MDN). Butterick은 일반 본문에 고정폭 글꼴을 쓸 이유가 없다고 하고, 숫자 열을 맞추는 일은 비례 글꼴의 고정폭 숫자로 충분하다고 한다.",
  usage: [
    "코드·터미널 출력·키 이름처럼 글자 자리를 세로로 맞춰야 하는 곳(이 사전의 설명).",
    "Butterick: 일반 본문에는 쓰지 마라 — 비례 글꼴을 쓴다.",
    "MDN: font-family를 monospace 하나로만 두고 글자 크기를 정하지 않으면 브라우저가 사용자의 고정폭 글자 크기 설정을 쓴다(흔히 다른 글보다 작다).",
  ],
  confusables: [
    { slug: "tabular-numbers", diff: "고정폭 숫자는 보통 글꼴 안에서 숫자만 폭을 맞춘 모양이고, 고정폭 글꼴은 모든 글자가 같은 폭이다. 숫자 열 맞추기는 고정폭 숫자로 충분하다(Butterick)." },
    { slug: "serif-sans-serif", diff: "세리프·산세리프는 획 끝 모양, 고정폭은 글자 폭의 구분이라 서로 다른 축이다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "문서의 코드 블록과 인라인 코드에만 고정폭 글꼴을 써 줘: font-family: ui-monospace, \"SF Mono\", Menlo, Consolas, monospace; font-size는 0.9em으로 직접 정하고, 본문은 그대로 둬.",
    en: "Use a monospaced font only for code blocks and inline code: font-family: ui-monospace, \"SF Mono\", Menlo, Consolas, monospace; set font-size to 0.9em explicitly and leave body text unchanged.",
    wrong: [
      { text: "표 숫자 맞추게 표 전체를 고정폭 글꼴로", slug: "tabular-numbers", why: "글자까지 바뀌어 표가 낯설어진다. 숫자 자리만 맞추려면 고정폭 숫자(tabular-nums)." },
    ],
  },
  anatomy: {
    markup: ["<code>·<pre>·<kbd> 요소에 font-family: ui-monospace, monospace (MDN 일반 글꼴 이름)."],
    aria: ["코드를 화면 낭독기가 읽을 수 있도록 그림이 아니라 글로 둔다(이 사전의 설명)."],
    keyboard: ["글꼴이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Butterick's Practical Typography — Monospaced fonts", url: "https://practicaltypography.com/monospaced-fonts.html" },
    { title: "IxDF — Type (Monospace)", url: "https://ixdf.org/literature/topics/type" },
    { title: "MDN — font-family (monospace)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family" },
  ],
};

export default term;
