import type { Term } from "../schema";

const term: Term = {
  slug: "rem-font-size",
  nameKo: "상대 단위 글자 크기",
  nameEn: "Relative font size (rem)",
  category: "style",
  subcategory: "typography",
  aliases: ["상대 단위 글자 크기", "rem", "렘", "rem 단위", "em 단위", "상대 크기", "relative font size", "relative units", "root em", "rem units"],
  tagline: "글자 크기를 px 대신 기본 크기의 배수로",
  summary:
    "글자 크기를 고정 px 대신 '기본 글자 크기의 몇 배'로 정하는 것. MDN은 rem이 '루트 요소(보통 <html>)의 글자 크기'를 나타내고, 흔한 브라우저 기본값은 16px이지만 사용자 설정으로 바뀔 수 있다고 한다. 애틀래시안은 글자 토큰에 px 대신 rem을 쓰며 '절대(고정) 단위인 픽셀과 달리 rem은 루트 요소 크기에 따라 바뀌는 상대 단위로, 사용자가 필요나 브라우저 설정에 따라 글자 크기를 바꿀 수 있게 한다'고 쓴다. GOV.UK는 CSS를 em·rem 같은 상대 단위로 내보내 확대·배율 조정 때 글자가 더 잘 커지게 한다고 하고, USWDS도 최종 글자 크기를 px가 아니라 rem으로 낸다.",
  table: {
    head: ["단위", "기준", "쓰임"],
    rows: [
      ["px", "고정", "사용자 기본 글자 크기를 바꿔도 그대로(애틀래시안: 절대 단위)"],
      ["rem", "루트(html) 글자 크기", "어디서나 같은 기준 — 1rem은 기본 16px(MDN, 애틀래시안)"],
      ["em", "그 요소(상속된) 글자 크기", "안쪽에 겹치면 곱해진다 — MDN line-height: em 값은 예상 밖 결과를 낼 수 있다"],
    ],
  },
  usage: [
    "글자 크기·행간 토큰을 rem으로 둔다(애틀래시안). 사용자가 브라우저 기본 글자 크기를 키우면 화면 글자가 함께 커진다.",
    "web.dev: vw만으로 글자 크기를 정하면 사용자가 크기를 바꿀 수 없으니 rem 같은 상대 단위를 섞는다 — 유동 타이포그래피 항목.",
    "애플 앱의 Dynamic Type도 사용자가 글자 크기를 고르게 한다는 같은 목적이다(애플 HIG) — 웹에서는 rem과 브라우저 설정이 그 몫을 한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "fluid-typography", diff: "rem은 사용자 기본 크기에 맞춰 커지는 단위이고, 유동 타이포그래피는 화면 폭에 따라 글자 크기가 이어서 변하게 하는 방법이다. 둘을 섞어 clamp(1rem, 0.75rem + 1.5vw, 2rem)처럼 쓴다(web.dev)." },
    { slug: "type-scale", diff: "타입 스케일은 크기 단계표이고, rem은 그 단계를 적는 단위다 — GOV.UK는 스케일을 px로 보여 주지만 CSS는 rem·em으로 낸다." },
  ],
  prompts: {
    ko: "글자 크기와 행간을 모두 rem으로 바꿔 줘(기준 1rem = 16px): 본문 1rem, 작은 글 0.875rem, 제목 1.5rem·2rem. html의 font-size는 지정하지 말고 브라우저 기본을 존중해 줘.",
    en: "Convert all font sizes and line heights to rem (1rem = 16px): body 1rem, small text 0.875rem, headings 1.5rem and 2rem. Don't set font-size on html — respect the browser default.",
    wrong: [
      { text: "html { font-size: 62.5% } 해서 1rem = 10px로", why: "사용자가 키운 기본 크기를 다시 줄이는 방향이 될 수 있다 — 출처들은 사용자 설정을 따르게 하라고 한다(애틀래시안·GOV.UK). 1rem = 기본 크기 그대로 둔다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: ["font-size: 1.125rem; — rem = 루트 글자 크기 기준(MDN). 중첩된 요소에서 em은 부모 크기에 곱해진다(이 사전의 설명)."],
    aria: ["WCAG 1.4.4(글자 크기 200%까지 키우기)를 돕는다 — 글자를 rem으로 두면 사용자 설정을 따른다(이 사전의 설명, 애틀래시안: 사용자가 필요에 따라 글자 크기를 바꿀 수 있게)."],
    keyboard: ["단위라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — <length> (rem)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length" },
    { title: "Atlassian Design — Typography (Rem units in tokens)", url: "https://atlassian.design/foundations/typography" },
    { title: "GOV.UK Design System — Type scale", url: "https://design-system.service.gov.uk/styles/type-scale/" },
    { title: "USWDS — Typesetting (Rem-based font sizing)", url: "https://designsystem.digital.gov/design-tokens/typesetting/overview/" },
    { title: "web.dev — Learn Responsive Design: Typography", url: "https://web.dev/learn/design/typography" },
  ],
};

export default term;
