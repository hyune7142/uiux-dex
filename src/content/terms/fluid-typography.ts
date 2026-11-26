import type { Term } from "../schema";

const term: Term = {
  slug: "fluid-typography",
  nameKo: "유동 타이포그래피",
  nameEn: "Fluid typography",
  category: "style",
  subcategory: "typography",
  aliases: ["유동 타이포그래피", "유동 글자 크기", "반응형 글자 크기", "플루이드 타입", "fluid typography", "fluid type", "clamp font-size", "responsive font size", "viewport font size"],
  tagline: "화면 폭에 따라 글자 크기가 이어서 변한다",
  summary:
    "중단점마다 크기를 툭툭 바꾸는 대신, 화면 폭에 따라 글자 크기가 매끄럽게 커지고 작아지게 하는 방법. web.dev는 중단점마다 고정 크기를 바꾸면 '꽤 들쑥날쑥'하니 vw(화면 폭 단위)로 글자 크기를 브라우저 폭에 비례하게 하되, vw만 쓰면 사용자가 글자 크기를 바꿀 수 없어 rem 같은 상대 단위를 섞으라고 한다. 너무 작거나 커지지 않게 CSS clamp()로 최솟값·가운데 식·최댓값을 정한다 — 예: clamp(1rem, 0.75rem + 1.5vw, 2rem). CSS-Tricks의 'Fluid Typography'는 vw와 calc()로 320px 화면에서 16px, 1000px 화면에서 22px까지 늘리는 예를 들고, MDN은 clamp()를 쓰면 '화면에 따라 커지되 최솟값 아래·최댓값 위로는 가지 않는' 글자 크기를 미디어 쿼리 없이 한 줄로 만든다고 쓴다.",
  usage: [
    "히어로·큰 제목처럼 화면 폭에 따라 크기 차이가 큰 글자에 쓴다(이 사전의 설명).",
    "최솟값은 1rem처럼 사용자 기본 크기보다 작아지지 않게 둔다(web.dev).",
    "web.dev: 정확히 몇 px가 될지 예측하기 어렵지만 알맞은 범위 안에 있다는 것은 안다 — 계산은 브라우저가 한다.",
  ],
  confusables: [
    { slug: "rem-font-size", diff: "rem은 사용자 기본 크기를 따르는 단위이고, 유동 타이포그래피는 화면 폭에 따라 크기를 이어 바꾸는 방법이다. 유동 식 안에 rem을 섞어야 사용자가 글자를 키울 수 있다(web.dev)." },
    { slug: "responsive-layout", diff: "반응형 레이아웃은 화면 폭에 따라 배치(단 수·순서)를 바꾸고, 유동 타이포그래피는 글자 크기를 바꾼다 — web.dev는 둘 다 반응형 디자인 과정에서 다룬다." },
    { slug: "responsive-spacing", diff: "반응형 간격은 간격을 중단점마다 단계로 바꾸고(GOV.UK·카본), 유동 타이포그래피는 글자 크기를 화면 폭에 따라 이어서 바꾼다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "히어로 제목을 유동 타이포그래피로 해 줘: font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem). 좁은 화면에서도 2rem 아래로 안 내려가게 하고, vw만 단독으로 쓰지 마.",
    en: "Make the hero heading fluid: font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem). It must never go below 2rem on narrow screens, and never use vw alone.",
    wrong: [
      { text: "제목 font-size: 5vw", why: "web.dev: vw만 쓰면 사용자가 글자 크기를 바꿀 수 없고, 좁은 화면에선 너무 작고 넓은 화면에선 너무 커진다. rem을 섞고 clamp()로 범위를 정한다." },
    ],
  },
  anatomy: {
    markup: ["font-size: clamp(최솟값, 선호값(rem + vw), 최댓값); — clamp()는 가운데 값을 양 끝 사이로 묶는다(MDN·web.dev)."],
    aria: ["vw만으로는 사용자가 글자를 키울 수 없다(web.dev) — 최솟값과 선호값에 rem을 넣는다."],
    keyboard: ["글자 크기 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "web.dev — Learn Responsive Design: Typography (Scaling text, Clamping text)", url: "https://web.dev/learn/design/typography" },
    { title: "CSS-Tricks — Fluid Typography", url: "https://css-tricks.com/snippets/css/fluid-typography/" },
    { title: "MDN — clamp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp" },
  ],
};

export default term;
