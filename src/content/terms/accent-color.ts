import type { Term } from "../schema";

const term: Term = {
  slug: "accent-color",
  nameKo: "강조색",
  nameEn: "Accent color",
  category: "style",
  subcategory: "color",
  aliases: ["강조색", "포인트 색", "포인트 컬러", "액센트 컬러", "악센트 색", "앱 강조색", "accent color", "accent colour", "accent", "accent-color", "app accent color", "point color"],
  tagline: "눈길을 모을 곳에 아껴 쓰는 색 — 출처마다 뜻이 다르다",
  summary:
    "눈에 띄게 할 곳에 아껴 쓰는 색. 다만 출처마다 가리키는 범위가 달라 이름만으로는 뜻이 정해지지 않는다. NN/g는 60-30-10 법칙의 10%를 강조색이라 하며 '페이지에서 가장 눈에 띄어야 할 것 — 예를 들어 주 CTA — 을 위해 남겨 두라'고 하고, IxDF도 '강조색은 CTA 같은 핵심 요소를 부각한다'고 쓴다. 애플 HIG의 앱 강조색은 macOS 11부터 앱의 버튼·선택 강조·사이드바 아이콘을 칠하는 앱 고유 색이다(사용자가 시스템 강조색을 바꾸면 그것으로 대체). 머티리얼 3는 primary·secondary·tertiary 역할을 묶어 '강조색 역할(accent color roles)'이라 부르고, 애틀래시안의 accent 역할은 반대로 '특정한 뜻이 묶이지 않은 색'으로, 스티커 메모·색상 선택기·프로젝트 아이콘 같은 요소를 구분하는 데 쓴다. CSS의 accent-color 속성은 또 달라서 체크박스·라디오 같은 폼 컨트롤의 색만 바꾼다(MDN).",
  table: {
    head: ["출처", "'강조색'이 가리키는 것", "어디에"],
    rows: [
      ["NN/g · IxDF", "60-30-10의 10% — 가장 눈에 띄어야 할 것을 위해 남겨 둔 색", "주 CTA, 중요한 링크"],
      ["애플 HIG", "앱 강조색 — 앱 고유 색, 사용자 설정이 우선", "버튼, 선택 강조, 사이드바 아이콘, 강조 버튼 배경"],
      ["머티리얼 3", "강조색 역할 = primary · secondary · tertiary 묶음", "중요도·강조 정도에 따라 배정"],
      ["애틀래시안", "accent 역할 — 뜻이 없는 색, 서로 바꿔도 경험이 같아야 함", "회색·빨강·초록 등 10색, 의미 있는 곳엔 쓰지 않음"],
      ["USWDS", "accent-warm · accent-cool 무리 — 60/30/10의 10%", "중립 base 색을 뺀 비율"],
      ["CSS accent-color (MDN)", "브라우저 폼 컨트롤에 칠하는 색", "체크박스·라디오·범위 입력·진행 막대"],
    ],
  },
  usage: [
    "AI·동료에게 말할 때는 '강조색'과 함께 칠할 자리(주 버튼, 선택 표시, 배지)를 말한다 — 출처마다 뜻이 달라 이름만으로는 어긋난다(이 사전의 설명).",
    "NN/g: 한 화면에서 CTA에 밝은 파랑을 썼다면 모든 화면의 CTA에 같은 색을 쓴다. 애플 뉴스는 분홍 강조색을 '재생'·'1개월 무료 체험'·'기사 읽기'에만 쓴다.",
    "애플 HIG: 강조 버튼에는 글자·아이콘보다 배경에 색을 칠하고, 여러 컨트롤의 배경을 칠하지는 않는다. 색이 많은 배경 위라면 충분히 구분되는 강조색을 고른다.",
    "애틀래시안: 색에 뜻이 있을 때(성공·위험 등) accent를 쓰지 말라.",
  ],
  confusables: [
    { slug: "brand-color", diff: "브랜드 색은 제품을 알아보게 하는 특정 색이다. 애플 HIG는 단색 위주 앱에서 브랜드 색을 앱 강조색으로 고르는 것이 효과적이라 한다 — 강조색은 '자리', 브랜드 색은 그 자리에 넣을 수 있는 후보다." },
    { slug: "60-30-10-rule", diff: "60-30-10 법칙은 면적 비율이고, NN/g·IxDF에서 강조색은 그중 10% 자리를 채우는 색이다." },
    { slug: "color-role", diff: "색 역할은 모든 색을 쓰임으로 부르는 체계이고, 강조색은 그 안에서 출처마다 다른 자리를 가리킨다(머티리얼 3 primary·secondary·tertiary 묶음, 애틀래시안 뜻 없는 accent 역할)." },
    { slug: "semantic-color", diff: "시맨틱 색은 성공·경고·오류처럼 뜻이 있어야 쓰는 색이다. 애틀래시안은 뜻이 있는 곳에는 accent를 쓰지 말라고 해 둘을 분명히 나눈다." },
  ],
  prompts: {
    ko: "강조색(주황 #ea580c)을 화면의 10%만 — '구독하기' 버튼 배경과 새 글 배지에만 칠해 줘. 나머지는 중립색으로 두고, 체크박스·라디오는 CSS accent-color로 같은 주황을 쓰되 흰 체크 표시가 보이는지 확인해 줘.",
    en: "Use the accent color (orange #ea580c) for only about 10% of the screen — the 'Subscribe' button background and the new-post badge. Keep the rest neutral, and set CSS accent-color to the same orange for checkboxes and radios, checking the white checkmark stays visible.",
    wrong: [
      { text: "강조색 바꿔 줘", why: "앱 강조색(버튼·선택), 60-30-10의 10%, CSS accent-color(폼 컨트롤만) 중 무엇인지에 따라 바뀌는 곳이 다르다. 칠할 자리를 함께 말한다." },
      { text: "accent-color로 버튼 색 바꿔 줘", why: "CSS accent-color는 체크박스·라디오·범위 입력·진행 막대 같은 브라우저 폼 컨트롤에만 적용된다(MDN). 일반 버튼은 background로 칠한다." },
      { text: "강조색으로 오류를 표시해 줘", slug: "semantic-color", why: "애틀래시안은 뜻이 있는 곳에 accent를 쓰지 말라고 한다. 오류는 시맨틱 색(오류 색)으로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "디자인 개념: --color-accent 같은 변수를 두고 쓸 자리를 정한다(이 사전의 설명).",
      "CSS 속성: input[type=checkbox] { accent-color: #ea580c } — 브라우저가 대비를 위해 체크 표시 색을 고를 수 있다(이 사전의 설명). MDN: 일부 요소가 만드는 사용자 인터페이스 컨트롤의 강조색을 정한다.",
    ],
    aria: ["강조색 위 글자와, 바탕 위 강조색 요소(버튼·배지)의 대비를 확인한다. 강조색만으로 뜻을 전하지 않는다(애플 HIG 'Inclusive color')."],
    keyboard: ["강조색이 초점 표시와 같은 색이면 선택과 초점이 헷갈릴 수 있다 — 초점은 별도 고리로(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
    { title: "IxDF — Color Harmony", url: "https://ixdf.org/literature/topics/color-harmony" },
    { title: "Apple HIG — Color (App accent colors)", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
    { title: "Material Design 3 — Color roles (Accent color roles)", url: "https://m3.material.io/styles/color/roles" },
    { title: "Atlassian Design — Color (accent role)", url: "https://atlassian.design/foundations/color" },
    { title: "USWDS — Theme color tokens (accent-warm·accent-cool)", url: "https://designsystem.digital.gov/design-tokens/color/theme-tokens/" },
    { title: "Atlassian Design — Accents", url: "https://atlassian.design/foundations/color/accents" },
    { title: "MDN — accent-color", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/accent-color" },
  ],
};

export default term;
