import type { Term } from "../schema";

const term: Term = {
  slug: "neutral-color",
  nameKo: "중립색",
  nameEn: "Neutral colors",
  category: "style",
  subcategory: "color",
  aliases: ["중립색", "무채색", "회색 계열", "회색 단계", "뉴트럴 컬러", "neutral colors", "neutrals", "grays", "greys", "base color"],
  tagline: "화면의 바탕을 이루는 검정·흰색·회색",
  summary:
    "화면의 바탕·글자·선을 이루는, 따로 뜻을 갖지 않는 검정·흰색·회색 무리. 플루언트는 '중립 팔레트는 인터페이스의 바닥을 이루는 검정·흰색·회색으로, 표면·글자·배치 요소에 쓰인다'고 하고, 컴포넌트에서는 상태 변화를 나타내기도 한다고 쓴다. 애틀래시안은 '중립색은 대부분의 배경·글자·도형에 쓰이며, 보통 뜻이 묶여 있지 않지만 비활성 상태 같은 것을 암시할 수는 있다'고 한다. 카본은 '중립 회색 무리가 기본 테마를 지배'하며 값의 미묘한 차이로 내용을 구역으로 나눈다고 하고, USWDS는 base를 '프로젝트의 중립색, 보통 회색 계열이며 대개 글자 색으로 쓴다'고 정의한다.",
  usage: [
    "배경·카드·본문 글자·구분선은 중립색으로, 색 있는 색(주색·시맨틱 색)은 눈에 띄어야 할 곳에만 아껴 쓴다(카본: 추가 색은 드물게, 목적에 맞게).",
    "플루언트: 더 밝은 중립색을 표면에 써서 주로 볼 곳을 부각하고 위계를 만든다.",
    "애틀래시안은 라이트용과 다크용 중립색 램프(단계)를 따로 둔다.",
    "NN/g: 60-30-10 법칙에서 주된 색(60%)과 보조색(30%)은 보통 비교적 중립적인 색이어야 한다.",
  ],
  confusables: [
    { slug: "surface-color", diff: "표면은 '배경과 넓은 면'이라는 자리(역할)이고, 중립색은 그 자리에 주로 쓰는 회색 무리(재료)다. 표면에 옅은 색조를 넣는 시스템도 있다." },
    { slug: "color-role", diff: "색 역할은 '배경', '보조 글자'처럼 쓰임의 이름이고, 중립색은 그런 자리에 들어가는 회색 단계들이다." },
  ],
  prompts: {
    ko: "중립색 회색 10단계(밝음→어둠)를 만들고, 페이지 배경·카드·구분선·보조 글자·본문 글자에 단계를 배정해 줘. 보조 글자도 배경과 4.5:1 이상이 되게 하고, 색 있는 색은 주 버튼과 링크에만 써 줘.",
    en: "Build a 10-step neutral gray ramp and assign steps to page background, cards, dividers, secondary text and body text. Keep secondary text at 4.5:1 or more against the background, and use chromatic color only for the primary button and links.",
    wrong: [
      { text: "보조 글자는 연한 회색으로 해 줘", why: "연하게만 말하면 대비가 모자라기 쉽다. 단계와 함께 '배경과 4.5:1 이상'을 말한다." },
      { text: "회색 버튼으로 해 줘", why: "NN/g: 회색 버튼은 의도와 달리 비활성처럼 보일 수 있다. 애틀래시안도 중립색이 비활성 상태를 암시할 수 있다고 한다." },
    ],
  },
  anatomy: {
    markup: ["이 사전의 설명: --gray-50 … --gray-900 같은 단계(값)를 만들고, 컴포넌트에서는 --color-bg·--color-text-muted 같은 역할 변수로 가리킨다."],
    aria: ["회색 글자는 대비가 부족해지기 쉽다 — 보조 글자도 본문 크기면 4.5:1(명도 대비 항목). 비활성 표시는 대비 기준의 예외지만 색 말고도 상태를 알 수 있게 한다(이 사전의 설명)."],
    keyboard: ["색이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Fluent 2 — Color (Neutral colors)", url: "https://fluent2.microsoft.design/color" },
    { title: "Atlassian Design — Color (Neutral colors)", url: "https://atlassian.design/foundations/color" },
    { title: "Carbon Design System — Color overview", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "USWDS — Theme color tokens (base)", url: "https://designsystem.digital.gov/design-tokens/color/theme-tokens/" },
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
  ],
};

export default term;
