import type { Term } from "../schema";

const term: Term = {
  slug: "interpolation",
  nameKo: "보간",
  nameEn: "Interpolation",
  category: "motion",
  subcategory: "principles",
  aliases: ["인터폴레이션", "중간 값 채우기", "사이 값 계산", "interpolation", "interpolate", "in-between"],
  tagline: "처음과 끝 사이의 중간 값을 계산해 채우기",
  summary:
    "처음 상태와 끝 상태 사이의 '중간 단계'를 계산해 채우는 일. web.dev는 \"the process of creating 'in-between' steps that smoothly transition from one state to another\"라고 정의한다. MDN 용어집에 따르면 애니메이션에서 높이·너비 같은 속성의 중간 값을 계산하는 것이 보간이고, 꼭 일정한 비율로 채우지는 않으며 그 진행은 이징 함수에 따라 달라진다. 중간 값이 없는 값(정수만 받는 값 등)은 '이산(discrete)' 보간이 된다.",
  usage: [
    "보간할 수 있는 것: 중간 상태가 있는 값. 글자 크기(font-size)는 길이라 보간되지만, 글꼴(font-family)은 serif와 monospace의 중간이 없어 매끄럽게 바뀌지 않는다(web.dev). MDN에 따르면 이산 애니메이션 속성은 진행 50%에서 처음 값이 끝 값으로 바뀐다 — 이 사전 체험의 '글꼴'.",
    "이징은 보간의 빠르기를 정한다 — MDN은 linear를 '일정한 비율의 보간', ease-in을 '보간이 천천히 시작해 점점 빨라진다'처럼 설명한다.",
    "전환(transition)은 보간만 쓰고, 애니메이션은 보간·더하기·누적을 모두 쓸 수 있다(MDN).",
  ],
  confusables: [
    { slug: "keyframes", diff: "키프레임은 '이 시각엔 이 모습'을 사람이 정하는 지점이고, 보간은 그 지점들 사이를 브라우저가 계산해 채우는 일이다." },
  ],
  prompts: {
    ko: "카드 배경색이 호버하면 회색에서 파란색으로 200ms 동안 자연스럽게 바뀌게 해 줘(transition: background-color 200ms ease-out). 글꼴은 바꾸지 말고 색만 바꿔 줘.",
    en: "On hover, smoothly change the card background from gray to blue over 200ms (transition: background-color 200ms ease-out). Change only the color, not the font.",
    wrong: [
      { text: "글꼴이 스르륵 바뀌게", why: "font-family는 중간 값이 없어 보간되지 않는다 — 진행 중 한순간에 바뀐다. 매끄럽게 보이려면 두 글을 겹쳐 투명도를 바꾸는 식으로 말한다(이 사전의 설명)." },
      { text: "중간 프레임 몇 개 넣어서", slug: "keyframes", why: "지점(키프레임)을 더하라는 말로 읽힌다. 두 상태 사이를 매끄럽게 잇기만 하면 되는 경우는 전환(보간)으로 충분하다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition: background-color 200ms ease-out — 처음·끝 색만 주면 사이 색은 브라우저가 보간한다.",
      "등록한 사용자 정의 속성(registerProperty)은 문법에 맞게 보간되고, 등록하지 않은 사용자 정의 속성은 이산으로 바뀐다(MDN).",
    ],
    aria: ["보간 자체에는 ARIA가 없다. 이 사전의 체험은 바뀌는 진행률(%) 글을 화면 낭독기에서 숨기고 상자 설명만 읽힌다."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 위치·투명도·글꼴 중 하나를 고르면 같은 상자에서 그 속성만 바꿔 재생한다 — 위치·투명도는 매끄럽게, 글꼴은 50%에서 한 번에 바뀌고, 끝난 뒤에는 끝 값이 남는다."],
  },
  sources: [
    { title: "web.dev — Learn CSS: Transitions", url: "https://web.dev/learn/css/transitions" },
    { title: "MDN — Interpolation (Glossary)", url: "https://developer.mozilla.org/en-US/docs/Glossary/Interpolation" },
    { title: "MDN — Animatable CSS properties", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Animatable_properties" },
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
  ],
};

export default term;
