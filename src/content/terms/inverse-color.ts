import type { Term } from "../schema";

const term: Term = {
  slug: "inverse-color",
  nameKo: "인버스 색",
  nameEn: "Inverse color",
  category: "style",
  subcategory: "color",
  aliases: ["인버스 색", "반전 색", "뒤집은 색", "역상 색", "인버스 토큰", "inverse color", "inverse colors", "inverse surface", "inverse tokens", "inverse text"],
  tagline: "주변과 반대 밝기로 뒤집어 대비를 만든다",
  summary:
    "주변과 밝기를 뒤집은 바탕과 그 위 글자 색. 라이트 화면 속의 어두운 툴팁처럼 쓴다. 애틀래시안은 '인버스 토큰은 진한(bold) 바탕 위에 보이도록 만든 것'으로, 진한 바탕 위의 글자·테두리·아이콘용이 있고 진한 노란 경고 바탕(bold warning backgrounds)용 warning.inverse 토큰은 WCAG AA를 통과하게 따로 만들었다고 한다. 카본은 밝은 컴포넌트를 어두운 바탕에, 어두운 컴포넌트를 밝은 바탕에 두는 '고대비 순간(high contrast moments)'을 주의를 모으는 기법이라 하며, 툴팁처럼 인버스 토큰으로 테마에 넣어 두었다고 쓴다. 머티리얼 3는 inverse 역할이 '주변 UI와 반대되는 색으로 대비 효과를 만든다'고 하고, GOV.UK는 inverse-text를 '어두운 바탕 위 글자'에 쓰라고 한다.",
  usage: [
    "툴팁·스낵바처럼 주변과 확 구분돼야 할 작은 면에 쓴다(카본 툴팁, 머티리얼 3 inverse 역할의 스낵바 예).",
    "진한 색 버튼·배지 위 글자는 인버스 글자 색으로 — 애틀래시안 '진한 바탕에는 인버스 토큰'.",
    "머티리얼 3 inverse 역할: inverse surface(주변과 대비되는 바탕), inverse on surface(그 위 글자), inverse primary(그 위 글자 버튼).",
  ],
  confusables: [
    { slug: "surface-color", diff: "표면은 주변과 같은 계열로 쌓는 배경 층이고, 인버스 색은 주변과 밝기를 뒤집은 바탕이다." },
    { slug: "high-contrast-mode", diff: "인버스 색은 디자이너가 일부 요소(툴팁 등)에만 일부러 넣는 반대 밝기다 — 카본은 이를 '고대비 순간'이라 부른다. 고대비 모드는 사용자가 기기 설정으로 켜는, 화면 전체의 대비를 높이는 모드다." },
    { slug: "dark-mode", diff: "다크 모드는 화면 전체의 색 구성을 바꾸고, 인버스 색은 일부 요소만 주변과 반대 밝기로 둔다." },
  ],
  prompts: {
    ko: "툴팁을 인버스 색으로 만들어 줘: 라이트 모드에서는 거의 검정 바탕에 흰 글자, 다크 모드에서는 거의 흰 바탕에 검정 글자. 둘 다 글자 대비 4.5:1 이상, 초점 고리도 인버스 바탕 위에서 보이게 해 줘.",
    en: "Make the tooltip use inverse colors: near-black background with white text in light mode, near-white background with dark text in dark mode, both at 4.5:1 or more, with a focus ring that stays visible on the inverse surface.",
    wrong: [
      { text: "툴팁 색을 반전해 줘 (filter: invert)", slug: "css-filter", why: "filter: invert는 그림·아이콘·그림자까지 음화로 뒤집는다. 인버스 색은 바탕과 글자 색 짝을 따로 정하는 것이다." },
      { text: "고대비 모드로 툴팁 만들어 줘", slug: "high-contrast-mode", why: "고대비 모드는 사용자가 켜는 기기 설정이다. 한 요소만 반대 밝기로 하려면 '인버스 색'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["이 사전의 설명: --color-inverse-surface와 --color-on-inverse-surface 짝을 두고, 다크 테마에서는 두 값이 서로 자리를 바꾸게 한다."],
    aria: ["카본: 고대비 순간에는 초점 색도 $focus-inverse를 쓴다 — 기본 초점 색이 인버스 바탕에서 안 보일 수 있다."],
    keyboard: ["색이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Atlassian Design — Color (Use inverse tokens on bold backgrounds)", url: "https://atlassian.design/foundations/color" },
    { title: "Carbon Design System — Color overview (High contrast moments)", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "Material Design 3 — Color roles (Inverse colors)", url: "https://m3.material.io/styles/color/roles" },
    { title: "GOV.UK Design System — Colour (inverse-text)", url: "https://design-system.service.gov.uk/styles/colour/" },
  ],
};

export default term;
