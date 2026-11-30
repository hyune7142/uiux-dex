import type { Term } from "../schema";

const term: Term = {
  slug: "kerning",
  nameKo: "커닝",
  nameEn: "Kerning",
  category: "style",
  subcategory: "typography",
  aliases: ["커닝", "글자 짝 간격", "커닝 쌍", "kerning", "font-kerning", "kern", "kerning pairs"],
  tagline: "특정 글자 짝 사이만 맞춰 좁힌다",
  summary:
    "특정 글자 짝(예: A와 V, T와 o) 사이의 간격만 맞추는 것. Butterick's Practical Typography는 '간격과 어울림을 좋게 하려고 특정 글자 짝을 조정하는 것'이라 하고 '모든 짝에 작용하는 자간과 다르다'고 쓴다. 대부분의 글꼴에는 디자이너가 넣은 수백~수천 개의 커닝 짝이 들어 있어 보통은 내장 커닝이면 충분하고, '늘 커닝을 켜라'고 한다. MDN은 font-kerning이 '글꼴에 저장된 커닝 정보를 쓸지 정한다'고 하고, 잘 커닝된 글꼴은 특정 글자 조합의 여백을 줄여 간격을 고르고 읽기 좋게 한다고 설명한다.",
  kinds: {
    parent: "font-kerning 값 (MDN)",
    children: [
      { name: "auto (기본)", note: "브라우저가 정한다 — 작은 글자는 읽기를 해칠 수 있어 끄는 브라우저도 있다" },
      { name: "normal", note: "글꼴의 커닝 정보를 반드시 적용" },
      { name: "none", note: "글꼴의 커닝 정보를 끈다" },
    ],
  },
  usage: [
    "로고·큰 제목처럼 글자가 클 때 짝 사이 틈이 잘 보인다 — 큰 영문 제목에서 커닝이 켜져 있는지 확인한다(이 사전의 설명).",
    "Butterick: 손으로 짝마다 커닝하는 것은 전문 조판가의 일이고, 그 밖에는 글꼴 내장 커닝이면 충분하다. CSS에서는 OpenType 기능 kern을 켠다.",
    "커닝은 글꼴에 짝 정보가 있어야 효과가 있다(MDN: 글꼴에 저장된 커닝 정보).",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "자간은 모든 글자 사이에 같은 양을 더하고, 커닝은 글꼴이 정한 특정 짝만 맞춘다(Butterick). IxDF는 글자·줄 간격을 각각 커닝·레딩이라고도 부른다고 써서 섞여 쓰이니, AI에게는 무엇을 원하는지 말한다." },
  ],
  prompts: {
    ko: "랜딩의 큰 영문 제목 'WAVE TOWN'에 font-kerning: normal을 켜서 글꼴의 커닝 짝(AV·WA·TO 등)이 적용되게 해 줘. 전체 자간은 바꾸지 마.",
    en: "Turn on font-kerning: normal for the large English heading 'WAVE TOWN' on the landing page so the font's kerning pairs (AV, WA, TO …) apply. Don't change overall letter-spacing.",
    wrong: [
      { text: "제목 자간 -0.05em으로 커닝 맞춰 줘", slug: "letter-spacing", why: "letter-spacing은 모든 글자 사이를 줄여 이미 좁은 짝까지 붙어 버린다. 짝만 맞추려면 커닝." },
    ],
  },
  anatomy: {
    markup: ["font-kerning: normal; 또는 font-feature-settings: \"kern\" 1; — Butterick은 text-rendering: optimizeLegibility와 OpenType kern 기능을 안내한다."],
    aria: ["MDN: 작은 글자에 커닝을 적용하면 읽기를 해칠 수 있어 auto에서 끄는 브라우저도 있다."],
    keyboard: ["글자 간격이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Butterick's Practical Typography — Kerning", url: "https://practicaltypography.com/kerning.html" },
    { title: "MDN — font-kerning", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-kerning" },
    { title: "IxDF — Typography", url: "https://ixdf.org/literature/topics/typography" },
  ],
};

export default term;
