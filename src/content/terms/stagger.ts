import type { Term } from "../schema";

const term: Term = {
  slug: "stagger",
  nameKo: "스태거",
  nameEn: "Stagger",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["스태거링", "시차 등장", "차례로 등장", "순차 애니메이션", "stagger", "staggered animation", "staggering", "animation-delay"],
  tagline: "여러 요소를 짧은 시간차로 차례차례 등장시키는 순서",
  summary: "여러 요소에 같은 등장 효과를 주되 시작 시간을 조금씩(보통 30~100ms) 늦춰 차례로 나타나게 하는 방식. 효과의 이름이 아니라 순서 규칙이라 페이드 업·페이드 인과 함께 쓴다.",
  usage: [
    "목록·카드 격자가 처음 나타날 때 눈이 위에서 아래로 따라가게.",
    "간격은 짧게. 항목이 많으면 전체 시간이 길어지니 앞의 몇 개만 시차를 주고 나머지는 함께.",
    "간격 0이면 모두 동시에 나타난다 — 차이를 보면 스태거를 알아볼 수 있다.",
  ],
  confusables: [
    { slug: "choreography", diff: "안무는 무엇을 먼저·나중에·함께 움직일지 화면 전체 순서를 짜는 일이고, 스태거는 그 안에서 같은 효과에 짧은 시간차를 거는 기법 하나다." },
    { slug: "fade-up", diff: "페이드 업은 한 요소의 등장 효과, 스태거는 그 효과를 여러 요소에 시간차로 거는 규칙이다." },
    { slug: "fade-in", diff: "페이드 인은 효과, 스태거는 순서다. '페이드 인을 50ms 스태거로'처럼 같이 말한다." },
    { slug: "common-fate", diff: "공동 운명은 같이 움직이는 것들이 한 무리로 보이는 지각 원리다. IxDF는 차례로 흘러나오는 목록 애니메이션을 그 예로 든다 — 스태거는 그 움직임을 만드는 기법이다." },
    { slug: "follow-through", diff: "오버래핑 액션은 한 덩어리(카드 하나)의 부분들이 다른 빠르기로 움직이는 원칙이고, 스태거는 같은 효과를 여러 요소에 시간차로 거는 기법이다. 둘 다 지연(delay)으로 만든다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "카드 목록이 처음 보일 때 카드마다 페이드 업(아래 12px에서, 300ms)을 60ms 간격 스태거로 차례로 등장시켜 줘. 앞의 8개까지만 시차를 주고 그 뒤는 함께 나타나게. 움직임 줄이기 설정이면 시차와 이동 없이 바로 보이게 해 줘.",
    en: "When the card list first appears, fade each card up (from 12px below, 300ms) with a 60ms stagger. Only stagger the first eight cards; the rest appear together. With prefers-reduced-motion, show them all at once without movement.",
    wrong: [
      { text: "카드가 하나씩 나오게", slug: "fade-up", why: "효과는 정했지만 간격이 정해지지 않아 너무 느리게 하나씩 나오기 쉽다. 간격(ms)을 함께 말한다." },
      { text: "카드에 페이드 인 넣어 줘", slug: "fade-in", why: "모든 카드가 동시에 나타난다. 차례로면 '스태거'와 간격을 말한다." },
    ],
  },
  anatomy: {
    markup: ["같은 애니메이션에 요소마다 다른 지연을 준다: animation-delay·transition-delay 또는 Web Animations의 delay = 순번 × 간격."],
    aria: ["ARIA 속성은 필요 없다. 움직임 줄이기면 지연과 이동을 모두 뺀다."],
    keyboard: ["키 조작은 없다. 아직 나타나지 않은 요소도 Tab 순서·화면 낭독기에는 이미 있으므로 늦게 보여도 누를 수 있게 한다."],
  },
  sources: [
    { title: "MDN — transition-delay", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-delay" },
    { title: "MDN — Web Animations API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
  ],
};

export default term;
