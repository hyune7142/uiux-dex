import type { Term } from "../schema";

const term: Term = {
  slug: "brand-color",
  nameKo: "브랜드 색",
  nameEn: "Brand color",
  category: "style",
  subcategory: "color",
  aliases: ["브랜드 색", "브랜드 컬러", "대표 색", "제품 색", "brand color", "brand colour", "brand colors", "product color"],
  tagline: "제품을 한눈에 알아보게 하는 대표 색",
  summary:
    "그 제품·회사를 바로 알아보게 하는 대표 색. 플루언트는 '색은 제품을 즉시 알아보는 데 핵심'이라며 M365 앱마다 전용 브랜드 색을 두고, 브랜드 색을 '눈에 띄게 하고 사람들을 그 제품 경험에 붙잡아 두는' 데 쓰라고 한다(버튼·CTA, 선택 상태). 애틀래시안은 brand 역할을 '주 동작이나 애틀래시안 브랜드를 알리는 요소에 쓴다'고 한다. GOV.UK는 기능 색 중 하나로 brand(#1d70b8)를 두되 hex를 복사하지 말고 함수로 쓰라고 한다. 애플 HIG는 내용이 주로 단색인 앱에서는 '브랜드 색을 앱 강조색으로 고르는 것이 회사 정체성을 드러내는 효과적인 방법'이라고 쓴다.",
  usage: [
    "주 버튼·CTA·선택 상태처럼 눈에 띄어야 할 작은 곳에 쓴다(플루언트).",
    "넓은 면에 남용하지 않는다 — 플루언트: '브랜드 색을 남용하거나 넓은 면에 쓰면 위계가 흐려지고 길 찾기가 어려워진다'.",
    "애플 HIG: 브랜드 색으로 테두리 없는 버튼이 누를 수 있음을 나타냈다면, 같거나 비슷한 색을 누를 수 없는 글자에 쓰지 않는다.",
    "NN/g: 색 팔레트를 만들 때 이미 있는 브랜드 색 지침을 따르면 고를 색이 줄고 일관된 브랜드 경험이 된다.",
  ],
  confusables: [
    { slug: "primary-color", diff: "주색은 '가장 강조할 요소에 쓰는 역할'이고 브랜드 색은 '제품을 알아보게 하는 특정 색'이다. 흔히 브랜드 색을 주색 자리에 넣지만(애틀래시안 brand = 주 동작), 같은 말은 아니다 — 브랜드가 빨강이면 오류 색과 겹치지 않게 주색을 따로 정할 수도 있다(이 사전의 설명)." },
    { slug: "accent-color", diff: "애플 HIG에서 강조색은 버튼·선택 강조에 시스템이 칠하는 앱 색이고, 브랜드 색은 그 자리에 '넣을 수 있는' 후보 하나다(단색 내용의 앱에서 효과적)." },
    { slug: "color-role", diff: "색 역할은 색을 어디에 쓸지 정한 이름표 체계이고, 브랜드 색은 그 체계 안에서 brand 역할(애틀래시안)이나 주 동작 자리에 들어가는 실제 색이다." },
  ],
  prompts: {
    ko: "브랜드 색(#5b3df5)을 주 버튼·링크·선택된 탭 표시에만 써 줘. 넓은 배경이나 카드 전체에는 쓰지 말고, 브랜드 색 위 흰 글자 대비가 4.5:1 넘는지 확인해서 모자라면 한 단계 진한 색을 써 줘.",
    en: "Use the brand color (#5b3df5) only for primary buttons, links and the selected-tab indicator — not for large backgrounds or whole cards. Check white text on it reaches 4.5:1 and use a darker step if not.",
    wrong: [
      { text: "화면 전체를 브랜드 색으로 칠해 줘", why: "플루언트는 넓은 면에 쓰면 위계가 흐려진다고 한다. 정말 눈에 띄어야 할 버튼이 묻힌다." },
      { text: "브랜드 색을 강조색으로 해 줘", slug: "accent-color", why: "강조색은 출처마다 뜻이 다르다(앱 강조색·60-30-10의 10%·애틀래시안의 뜻 없는 색). 어디에 칠할지(버튼·선택 표시)를 함께 말한다." },
    ],
  },
  anatomy: {
    markup: ["이 사전의 설명: --color-brand 하나를 두고 --color-primary 같은 역할 변수가 그것을 가리키게 하면, 브랜드가 바뀌어도 역할 이름은 그대로다(GOV.UK는 hex 대신 govuk-functional-colour(\"brand\") 함수)."],
    aria: ["브랜드 색 위 글자와, 흰 바탕 위 브랜드 색 글자(링크) 모두 대비를 확인한다 — 브랜드 색이라고 기준이 면제되지 않는다(이 사전의 설명)."],
    keyboard: ["색이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Fluent 2 — Color (Brand colors)", url: "https://fluent2.microsoft.design/color" },
    { title: "Atlassian Design — Color (brand role)", url: "https://atlassian.design/foundations/color" },
    { title: "GOV.UK Design System — Colour", url: "https://design-system.service.gov.uk/styles/colour/" },
    { title: "Apple HIG — Color", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
  ],
};

export default term;
