import type { Term } from "../schema";

const term: Term = {
  slug: "ease-out",
  nameKo: "이즈 아웃",
  nameEn: "Ease out",
  category: "motion",
  subcategory: "easing",
  aliases: ["이즈아웃", "ease out", "ease-out", "easeOut", "감속 곡선", "decelerate", "천천히 멈춤", "점점 느려지는 움직임", "cubic-bezier(0, 0, 0.58, 1)", "entrance easing"],
  tagline: "빠르게 출발해 천천히 멈추는 속도 곡선",
  summary:
    "움직임이 빠르게 출발해 점점 느려지며 부드럽게 멈추는 속도 곡선(이징). CSS 키워드 ease-out은 cubic-bezier(0, 0, 0.58, 1)이다. 이름의 '아웃(out)'은 '나간다'가 아니라 '끝부분(out)을 부드럽게'라는 뜻이라, 화면에 들어와 자리 잡는 등장과 누름 반응에 가장 많이 쓴다.",
  usage: [
    "등장 — 메뉴·창·토스트가 열릴 때, 스크롤로 카드가 나타날 때(페이드 업 등).",
    "누름 반응처럼 바로 반응해야 하는 움직임 — 첫 순간이 빨라 굼뜨게 느껴지지 않는다.",
    "닐슨 노먼 그룹은 들어오는 요소에 감속(ease-out), 나가는 요소에 가속(ease-in)을 권한다.",
    "카본은 들어오는 쪽 곡선을 entrance easing이라 부른다 — 생산적 cubic-bezier(0, 0, 0.38, 0.9), 표현적 cubic-bezier(0, 0, 0.3, 1). 첫 조절점이 (0, 0)이라 ease-out처럼 빠르게 출발해 천천히 멈춘다(이 사전의 설명, 값으로 읽음).",
  ],
  confusables: [
    { slug: "ease-in", diff: "이즈 인은 천천히 출발해 빨라지며 끝난다(퇴장용). 이즈 아웃은 빠르게 출발해 천천히 멈춘다(등장용)." },
    { slug: "ease-in-out", diff: "이즈 인 아웃은 출발도 천천히라 첫 반응이 늦게 보일 수 있다. 이즈 아웃은 첫 순간이 가장 빠르다." },
    { slug: "standard-easing", diff: "표준 이징은 디자인 시스템마다 값이 다른 이름 붙은 곡선이다(예: 머티리얼 2 cubic-bezier(0.4, 0, 0.2, 1) — 머티리얼 2는 빠르게 가속했다 천천히 감속한다고 설명한다). 이즈 아웃은 CSS 키워드 cubic-bezier(0, 0, 0.58, 1)로 첫 조절점이 (0, 0)이다. 이 사전의 설명(조절점 값으로 읽음): 표준 이징 값들은 첫 조절점 x가 0보다 커서, 출발 순간이 ease-out만큼 가파르지는 않다." },
    { slug: "fade-up", diff: "페이드 업은 '무엇이' 움직이나(투명도 + 위로 조금)를 말하는 효과 이름이고, 이즈 아웃은 그 움직임의 '속도 곡선'이다. 페이드 업에 이즈 아웃을 함께 쓴다." },
    { slug: "spring", diff: "스프링은 물리 값으로 움직여 목표를 지나쳤다 돌아올 수 있다. 이즈 아웃은 정해진 시간 안에 넘침 없이 천천히 멈춘다." },
    { slug: "bounce", diff: "바운스는 멈추기 전에 바닥에 닿아 몇 번 튀어 오른다. 이즈 아웃은 한 번에 부드럽게 멈춘다." },
  ],
  prompts: {
    ko: "메뉴가 열릴 때 위에서 8px 내려오며 나타나게 해 줘. opacity 0→1, translateY(-8px)→0, 200ms, 이징은 ease-out(빠르게 출발해 천천히 멈춤). 닫힐 때는 150ms ease-in. 움직임 줄이기 설정이면 이동 없이 투명도만.",
    en: "When the menu opens, fade it in while moving down 8px: opacity 0→1, translateY(-8px)→0 over 200ms with ease-out (fast start, gentle stop). Close it over 150ms with ease-in. With prefers-reduced-motion, fade only, without movement.",
    wrong: [
      { text: "메뉴가 나갈 때처럼 ease-out으로 닫아 줘", slug: "ease-in", why: "'아웃'을 '나간다'로 읽은 오해다. 닫히는 퇴장에는 ease-in, 열리는 등장에 ease-out." },
      { text: "부드럽게 올라오게 해 줘", slug: "fade-up", why: "효과는 정해지지만 속도 곡선은 정해지지 않는다. 'ease-out, 200ms'처럼 곡선과 시간까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-out 또는 cubic-bezier(0, 0, 0.58, 1). 더 또렷한 감속은 cubic-bezier(0.22, 1, 0.36, 1) 같은 값.",
      "자바스크립트: element.animate(frames, { easing: \"ease-out\" }).",
    ],
    aria: ["곡선 자체에는 ARIA가 없다. 움직임 줄이기 설정이면 이동 거리를 없애거나 줄인다(WCAG 2.3.3)."],
    keyboard: ["키 조작은 없다. 열리는 동안에도 초점은 바로 옮겨 기다리지 않게 한다."],
  },
  sources: [
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "W3C — CSS Easing Functions Level 1", url: "https://www.w3.org/TR/css-easing-1/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "Carbon Design System — Motion overview (easing)", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
    { title: "Material Design 3 — Easing and duration", url: "https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  ],
};

export default term;
