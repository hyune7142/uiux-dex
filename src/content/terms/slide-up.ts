import type { Term } from "../schema";

const term: Term = {
  slug: "slide-up",
  nameKo: "슬라이드 업",
  nameEn: "Slide up",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["슬라이드업", "아래서 밀려 올라오기", "slide up", "slide-up", "slide in from bottom", "slideInUp", "올라오는 효과"],
  tagline: "투명도 변화 없이 화면 밖에서 밀려 올라오는 등장",
  summary: "요소가 화면(또는 영역) 밖 아래에서 제자리까지 밀려 올라오는 등장 효과. 투명도는 그대로이고 이동 거리가 커서 '어디서 왔는지'를 보여 준다.",
  usage: [
    "바텀시트·하단 패널이 열릴 때 — 아래에서 왔으니 아래로 끌어 닫으면 된다는 걸 알려 준다.",
    "닫을 때는 반대로 아래로 내려간다(슬라이드 다운).",
    "이동이 크므로 움직임 줄이기 설정이면 이동을 빼고 바로 나타나게 한다.",
  ],
  confusables: [
    { slug: "slide-in", diff: "슬라이드 인은 방향을 가리지 않는 일반 이름이다. 슬라이드 업은 그중 아래에서 올라오는 한 방향이다." },
    { slug: "fade-up", diff: "슬라이드 업은 화면 밖에서 크게 밀려 오고 투명도는 그대로, 페이드 업은 조금만 올라오며 투명도가 바뀐다." },
    { slug: "fade-in", diff: "슬라이드 업은 위치가 바뀌고, 페이드 인은 제자리에서 투명도만 바뀐다." },
    { slug: "bottom-sheet", diff: "슬라이드 업은 움직임의 이름, 바텀시트는 그 움직임으로 열리는 UI 부품의 이름이다." },
  ],
  prompts: {
    ko: "하단 패널이 열릴 때 슬라이드 업으로 나타나게 해 줘. transform: translateY(100%)에서 0으로, 300ms, 감속 곡선. 닫을 땐 반대로 내려가게. 움직임 줄이기 설정이면 이동 없이 바로 보이게 해 줘.",
    en: "Open the bottom panel with a slide-up: transform translateY(100%) to 0 over 300ms with a decelerating curve, and slide back down on close. With prefers-reduced-motion, show it instantly without movement.",
    wrong: [
      { text: "아래서 올라오는 창 만들어 줘", slug: "bottom-sheet", why: "움직임이 아니라 바텀시트라는 부품이 통째로 만들어진다. 기존 패널에 효과만 줄 거면 '슬라이드 업 전환'이라고 말한다." },
      { text: "위로 스르륵 나타나게", slug: "fade-up", why: "조금 올라오며 흐려졌다 선명해지는 페이드 업이 나오기 쉽다." },
    ],
  },
  anatomy: {
    markup: ["transform: translateY()만 움직인다(top·bottom을 움직이면 끊긴다).", "넘치는 부분을 감싼 요소가 overflow: hidden이면 '영역 아래에서' 올라오는 모양이 된다."],
    aria: ["ARIA 속성은 필요 없다. prefers-reduced-motion: reduce이면 이동을 뺀다(WCAG 2.3.3)."],
    keyboard: ["키 조작은 없다. 움직이는 중에도 안의 버튼에 초점이 갈 수 있어야 한다."],
  },
  sources: [
    { title: "Material Design 3 — Transition patterns", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "MDN — Web Animations API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  ],
};

export default term;
