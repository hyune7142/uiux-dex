import type { Term } from "../schema";

const term: Term = {
  slug: "60-30-10-rule",
  nameKo: "60-30-10 법칙",
  nameEn: "60-30-10 rule",
  category: "style",
  subcategory: "color",
  aliases: ["60-30-10 법칙", "60 30 10", "60/30/10", "육공삼공일공", "색 비율", "색 면적 비율", "60-30-10 rule", "60/30/10 rule", "color proportion"],
  tagline: "주된 색 60, 보조 30, 강조 10으로 나눈다",
  summary:
    "화면 면적을 주된 색 60%, 보조색 30%, 강조색 10%로 나눠 칠하는 경험칙. NN/g는 '디자인 면적의 60%, 30%, 10%에 색을 쓰라는 뜻 — 60%는 주된 색, 30%는 보조색, 10%는 강조색'이라 하고, 이 비율이 균형을 만들고 알록달록하고 어지러운 화면을 막는다고 한다. 보통 주된 색과 보조색은 비교적 중립적인 색이어야 하고, 강조색은 가장 눈에 띄어야 할 것(예: 주 CTA)에 남겨 둔다. IxDF도 '화면의 60%는 주색, 30%는 보조색, 10%는 강조색'이라 쓴다. USWDS는 중립 base 색을 뺀 나머지 색(주색·보조색·강조색 무리)이 대략 60/30/10이 된다고 본다 — 이때는 중립 글자 색이 사이트에서 가장 많은 색일 수 있다.",
  table: {
    head: ["출처", "60%", "30%", "10%"],
    rows: [
      ["NN/g", "주된 색(dominant) — 보통 비교적 중립적", "보조색 — 보통 비교적 중립적", "강조색 — 주 CTA처럼 가장 눈에 띌 것"],
      ["IxDF", "주색(primary)", "보조색(secondary)", "강조색(accent)"],
      ["USWDS", "주색 무리 (중립 base 색 제외한 비율)", "보조색 무리", "강조색 무리(accent-warm·accent-cool)"],
    ],
  },
  usage: [
    "NN/g 예: 애플 뉴스 앱은 흰색·옅은 회색이 주된 색, 파랑이 보조색, 분홍이 강조색이고, 분홍은 '재생'·'1개월 무료 체험' CTA와 '기사 읽기' 같은 중요한 링크에만 쓴다.",
    "비율을 맞춘 뒤 다듬는다 — NN/g: 색 고르기가 원하는 곳으로 눈을 끄는지(시각적 위계) 확인한다. NN/g가 잘된 예로 든 애플 뉴스도 '대략(roughly)' 60-30-10이다. 정확한 퍼센트가 아니라 출발점으로 쓴다 — 이 사전의 설명.",
    "NN/g: 비율을 잘 따라도 UberEats처럼 주황 바탕 위 초록 로고가 떨려 읽기 어려울 수 있다 — 읽기 쉬운지 따로 시험한다.",
  ],
  confusables: [
    { slug: "primary-color", diff: "머티리얼 3의 주색은 '가장 강조할 동작'에 쓰는 역할이다. NN/g의 60%(주된 색)는 반대로 바탕처럼 넓게 깔리는 비교적 중립적인 색이다 — 가장 강조하는 쪽은 10%(강조색)." },
    { slug: "color-harmony", diff: "배색은 어떤 색들을 고를지, 60-30-10 법칙은 그 색을 화면에 얼마나 넓게 칠할지다." },
    { slug: "accent-color", diff: "강조색은 그 10% 자리에 들어가는 색이다. 단, 강조색은 출처마다 뜻이 달라(애플 앱 강조색·애틀래시안의 뜻 없는 색) 이 법칙의 뜻은 그중 하나다." },
  ],
  prompts: {
    ko: "60-30-10 법칙으로 랜딩 화면 색을 나눠 줘: 60%는 흰색·옅은 회색 바탕, 30%는 남색(헤더·카드 제목·푸터), 10%는 주황 강조색을 ‘무료로 시작하기’ 버튼과 가격표의 추천 배지에만. 주황 버튼 위 글자 대비도 4.5:1 넘게 해 줘.",
    en: "Apply the 60-30-10 rule to the landing page: 60% white/light-gray background, 30% navy (header, card titles, footer), 10% orange accent only on the 'Start free' button and the recommended badge in the pricing table. Keep button text at 4.5:1 or more.",
    wrong: [
      { text: "주색을 60% 써 줘", slug: "primary-color", why: "'주색'을 머티리얼 식(가장 강조할 동작 색)으로 알아들으면 강조색이 화면을 뒤덮는다. 60%는 바탕 같은 주된 색이라고 말한다." },
      { text: "강조색을 여기저기 써 줘", why: "10%는 가장 눈에 띄어야 할 것만 위한 몫이다(NN/g). 여러 곳에 쓰면 무엇이 중요한지 흐려진다." },
    ],
  },
  anatomy: {
    markup: ["이 사전의 설명: 60은 body·섹션 배경, 30은 헤더·카드·보조 면, 10은 주 버튼·배지·중요 링크 — 면적 비율이라 요소 수가 아니라 칠해지는 넓이로 본다."],
    aria: ["비율과 상관없이 각 색 위 글자의 명도 대비를 따로 확인한다(NN/g: 읽기 쉬움·접근성 시험)."],
    keyboard: ["색 배분 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
    { title: "IxDF — Color", url: "https://ixdf.org/literature/topics/color" },
    { title: "IxDF — Color Harmony (60-30-10 rule)", url: "https://ixdf.org/literature/topics/color-harmony" },
    { title: "USWDS — Theme color tokens", url: "https://designsystem.digital.gov/design-tokens/color/theme-tokens/" },
  ],
};

export default term;
