import type { Term } from "../schema";

const term: Term = {
  slug: "linear",
  nameKo: "리니어(등속)",
  nameEn: "Linear easing",
  category: "motion",
  subcategory: "easing",
  aliases: ["리니어", "등속", "일정한 속도", "같은 빠르기", "linear", "linear easing", "cubic-bezier(0, 0, 1, 1)", "linear(0, 1)"],
  tagline: "처음부터 끝까지 같은 빠르기 — 가속도 감속도 없음",
  summary:
    "처음부터 끝까지 같은 빠르기로 움직이는 곡선(이징). W3C 명세는 출력 진행 값이 입력 진행 값과 같은 항등 함수라고 정의한다. MDN에 따르면 linear 키워드는 linear(0, 1)과 같고 cubic-bezier(0, 0, 1, 1)로도 쓸 수 있다. 같은 이름의 linear() 함수는 여러 점을 직선으로 이어 복잡한 곡선을 흉내 내는 데 쓴다(MDN) — 이 사전의 스프링·바운스 체험이 그 방식이다.",
  usage: [
    "플루언트 2: 일정한 빠르기는 부자연스럽게 느껴질 수 있으니 회전처럼 일정한 속도가 필요한 경우에만 쓴다(\"use it only in cases that need a consistent rate, like rotations\").",
    "자리를 옮기는 움직임에는 피한다 — 닐슨 노먼 그룹 \"Completely linear motion looks weird and unnatural to users\", web.dev \"Generally speaking, you should avoid linear motion.\"",
    "이 사전의 설명: 계속 흐르는 마키 띠, 끝없이 도는 스피너처럼 시작·멈춤이 없는 움직임은 리니어로 돌린다(이 사전의 마키 체험도 linear).",
  ],
  confusables: [
    { slug: "marquee", diff: "마키는 글 띠가 계속 흘러가는 효과 이름이고, 리니어는 그 띠를 일정한 빠르기로 흐르게 하는 곡선이다 — 이 사전의 설명." },
    { slug: "spinner", diff: "스피너는 '처리 중'을 알리는 도는 표시(부품)이고, 리니어는 돌 때 빠르기가 변하지 않게 하는 곡선이다. 플루언트 2는 리니어를 회전처럼 일정한 속도가 필요한 곳에 쓰라고 한다." },
  ],
  prompts: {
    ko: "로딩 아이콘을 1초에 한 바퀴씩 끝없이 돌려 줘. rotate 0→360deg, 이징은 linear(같은 빠르기). 움직임 줄이기 설정이면 돌리지 말고 멈춘 아이콘과 '불러오는 중' 글자만 보여 줘.",
    en: "Spin the loading icon endlessly, one turn per second: rotate 0→360deg with linear easing (constant speed). With prefers-reduced-motion, don't spin; show a still icon with the text 'Loading'.",
    wrong: [
      { text: "메뉴가 열릴 때 linear로", slug: "ease-out", why: "같은 빠르기로 들어와 툭 멈춰 기계적으로 보인다. 들어오는 움직임은 ease-out이 자연스럽다." },
      { text: "뱅글뱅글 도는 거 넣어 줘", slug: "spinner", why: "도는 표시(스피너)라는 부품이 정해질 뿐 빠르기는 정해지지 않는다. 일정하게 돌리려면 'linear, 한 바퀴 1초'까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: linear 또는 animation: spin 1s linear infinite.",
      "linear() 함수: linear(0, 0.25 75%, 1)처럼 점(과 위치 %)을 주면 점 사이를 일정한 빠르기로 잇는다(MDN).",
    ],
    aria: ["곡선 자체에는 ARIA가 없다. 계속 도는 표시라면 상태는 글자나 role=\"status\"로 알리고, 움직임 줄이기 설정에서는 멈춘다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 곡선·속도를 고르면 바로 한 번 재생한다."],
  },
  sources: [
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "MDN — linear() easing function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear" },
    { title: "W3C — CSS Easing Functions Level 1", url: "https://www.w3.org/TR/css-easing-1/" },
    { title: "Fluent 2 — Motion", url: "https://fluent2.microsoft.design/motion" },
    { title: "web.dev — The basics of easing", url: "https://web.dev/articles/the-basics-of-easing" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
  ],
};

export default term;
