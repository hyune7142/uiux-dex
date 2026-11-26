import type { Term } from "../schema";

const term: Term = {
  slug: "golden-ratio",
  nameKo: "황금비",
  nameEn: "Golden ratio",
  category: "style",
  subcategory: "spacing",
  aliases: ["황금비", "황금 비율", "황금분할", "1.618", "golden ratio", "golden mean", "divine proportion", "phi"],
  tagline: "약 1 : 1.618의 비율",
  summary:
    "약 1 : 1.618의 비율. IxDF는 황금비를 '약 1.618033987과 같은 수학 상수(그리스 문자 Φ로 표시)'라 하고, 자연·건축·예술·디자인에 있으며 디자이너가 조화로운 화면 구성을 만드는 데 쓴다고 쓴다 — 사이드바 폭, 글 덩어리 사이 간격, 이미지 크기를 정하는 예를 든다. Smashing Magazine은 '어떤 맥락 안에 놓인 대상들 사이에 성립하는 1.618의 비율'이라 하고, 960px 화면을 본문 593px과 사이드바 367px로 나누는 계산을 보이면서도 '웹 디자인이 꼭 황금비로 짜여야 하는 것은 아니다'라고 덧붙인다. A List Apart는 1.618을 곱하고 나눠 글자 크기 단계(모듈러 스케일)를 만드는 예를 든다.",
  usage: [
    "두 영역을 나눌 때 큰 쪽 : 작은 쪽 ≈ 1.618 (Smashing Magazine 960px 예: 593 : 367).",
    "타입 스케일 비율로 1.618을 쓴다(A List Apart) — 타입 스케일 항목.",
    "Smashing Magazine: 황금비가 아니어도 블록끼리 같은 비율이면 균형 잡혀 보일 수 있다 — 반드시 따라야 할 규칙은 아니다.",
  ],
  confusables: [
    { slug: "type-scale", diff: "타입 스케일은 글자 크기 단계표이고, 황금비는 그 단계를 만드는 비율 후보 하나(1.618)다(A List Apart 모듈러 스케일)." },
    { slug: "balance", diff: "균형은 무게를 고르게 나누는 원리이고, 황금비는 크기를 나누는 특정 비율이다. Smashing Magazine은 황금비가 아니어도 같은 비율로 맞추면 균형 잡혀 보인다고 한다." },
  ],
  prompts: {
    ko: "블로그 본문과 사이드바를 황금비로 나눠 줘: grid-template-columns: 1.618fr 1fr. 좁은 화면(768px 이하)에서는 한 단으로 쌓아 줘.",
    en: "Split the blog content and sidebar by the golden ratio: grid-template-columns: 1.618fr 1fr. Stack into one column at 768px and below.",
    wrong: [
      { text: "모든 크기를 황금비로 맞춰 줘", why: "Smashing Magazine도 웹 디자인이 꼭 황금비일 필요는 없다고 한다. 어디(두 단 비율, 글자 단계)에 쓸지 정해 말한다." },
    ],
  },
  anatomy: {
    markup: ["grid-template-columns: 1.618fr 1fr; 또는 글자 단계 --step-n = 기준 × 1.618ⁿ (이 사전의 설명)."],
    aria: ["비율이라 접근성과 직접 관계는 없다. 좁은 화면에서 두 단을 억지로 유지해 글이 너무 좁아지지 않게 한다(이 사전의 설명)."],
    keyboard: ["비율이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "IxDF — Golden Ratio", url: "https://ixdf.org/literature/topics/golden-ratio" },
    { title: "Smashing Magazine — Applying Divine Proportion To Your Web Designs", url: "https://www.smashingmagazine.com/2008/05/applying-divine-proportion-to-web-design/" },
    { title: "A List Apart — More Meaningful Typography", url: "https://alistapart.com/article/more-meaningful-typography/" },
  ],
};

export default term;
