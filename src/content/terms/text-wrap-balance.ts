import type { Term } from "../schema";

const term: Term = {
  slug: "text-wrap-balance",
  nameKo: "글줄 균형",
  nameEn: "Balanced text wrapping",
  category: "style",
  subcategory: "typography",
  aliases: ["글줄 균형", "줄 바꿈 균형", "제목 줄 맞추기", "외톨이 단어", "과부 줄", "text-wrap", "text-wrap balance", "text-wrap pretty", "balanced wrapping", "widow", "orphan"],
  tagline: "줄마다 글자 수를 고르게 나눠 줄을 바꾼다",
  summary:
    "여러 줄로 넘어가는 글에서 줄마다 길이가 고르도록, 또는 마지막 줄에 단어 하나만 남지 않도록 줄 바꿈 위치를 고르는 것. CSS text-wrap 속성의 balance는 '줄마다 글자 수를 가장 고르게 나누는' 방식으로 배치와 판독성을 높이지만, 글자를 세고 나누는 계산이 비싸서 정해진 줄 수 이하의 글 덩어리(Chromium 6줄 이하, Firefox 10줄 이하)에서만 동작한다(MDN). pretty는 wrap과 같되 속도보다 배치를 앞세우는 느린 계산을 써서 본문용이며, 외톨이 줄(orphan)을 줄이고 싶을 때 쓴다(MDN). Chrome 문서는 손으로 줄을 끊어 제목을 맞추던 오래된 조판 기법이 CSS로 들어왔다고 하고, 혼자 남은 단어 — 글 덩어리 맨 위에 혼자 있으면 widow, 맨 끝에 혼자 있으면 orphan — 가 훑어 읽기를 끊는다고 설명한다.",
  kinds: {
    parent: "text-wrap 값 (MDN)",
    children: [
      { name: "wrap (기본)", note: "알맞은 곳에서 줄을 바꿔 넘침을 줄인다" },
      { name: "balance", note: "줄마다 글자 수를 고르게 — 제목·짧은 글(6~10줄 이하)" },
      { name: "pretty", note: "느리지만 더 나은 배치 — 본문, 외톨이 줄 줄이기" },
      { name: "nowrap", note: "줄을 바꾸지 않는다" },
    ],
  },
  usage: [
    "제목·인용처럼 두세 줄 넘어가는 짧은 글에 balance를 준다(Chrome 문서: 제목 줄 바꿈 예). 단, Chrome 문서는 카드처럼 테두리·그림자가 있는 상자 안의 제목에는 balance가 줄 길이를 줄여 오히려 상자 안에서 불균형을 만든다고 주의한다.",
    "긴 본문에는 balance 대신 pretty — balance는 줄 수 제한이 있다(MDN).",
    "한글은 기본 줄 바꿈이 글자 단위라 word-break: keep-all과 함께 쓰면 단어가 덜 잘린다(이 사전의 설명 — 이 사이트도 keep-all을 쓴다).",
  ],
  confusables: [
    { slug: "line-length", diff: "줄 길이는 한 줄의 최대 폭(상자 너비)이고, 글줄 균형은 그 폭 안에서 줄을 어디서 바꿀지 고르게 나누는 것이다 — Chrome 문서 예도 max-inline-size: 50ch 상자에 balance를 준다." },
  ],
  prompts: {
    ko: "페이지 제목(h1~h3)에 text-wrap: balance를(테두리 있는 카드 안 제목은 빼고), 기사 본문 문단에는 text-wrap: pretty를 줘. 한글이 단어 중간에서 끊기지 않게 word-break: keep-all도 함께.",
    en: "Apply text-wrap: balance to page headings (h1–h3) — not headings inside bordered cards — and text-wrap: pretty to article paragraphs. Add word-break: keep-all so Korean words don't break mid-word.",
    wrong: [
      { text: "긴 본문 전체에 text-wrap: balance", why: "MDN: balance는 계산이 비싸 몇 줄 이하(Chromium 6줄)에서만 동작한다. 본문은 pretty." },
      { text: "제목 줄은 <br>로 직접 끊어 줘", why: "화면 폭·글자 크기가 바뀌면 엉뚱한 곳에서 끊긴다 — Chrome 문서: 브라우저는 글자 크기·언어·영역을 알아 고르게 나눌 수 있다." },
    ],
  },
  anatomy: {
    markup: ["h1, h2 { text-wrap: balance; } p { text-wrap: pretty; } — text-wrap은 text-wrap-mode·text-wrap-style의 단축 속성(MDN)."],
    aria: ["줄 바꿈 위치만 바뀌고 내용·읽는 순서는 같다(이 사전의 설명)."],
    keyboard: ["배치 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — text-wrap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap" },
    { title: "Chrome for Developers — CSS text-wrap: balance", url: "https://developer.chrome.com/docs/css-ui/css-text-wrap-balance" },
    { title: "Chrome for Developers — CSS text-wrap: pretty", url: "https://developer.chrome.com/blog/css-text-wrap-pretty" },
  ],
};

export default term;
