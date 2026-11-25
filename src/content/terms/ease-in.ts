import type { Term } from "../schema";

const term: Term = {
  slug: "ease-in",
  nameKo: "이즈 인",
  nameEn: "Ease in",
  category: "motion",
  subcategory: "easing",
  aliases: ["이즈인", "ease in", "ease-in", "easeIn", "가속 곡선", "accelerate", "천천히 시작", "점점 빨라지는 움직임", "cubic-bezier(0.42, 0, 1, 1)", "exit easing"],
  tagline: "천천히 출발해 점점 빨라지며 끝나는 속도 곡선",
  summary:
    "움직임이 천천히 출발해 점점 빨라지다가 가장 빠른 순간에 끝나는 속도 곡선(이징). CSS 키워드 ease-in은 cubic-bezier(0.42, 0, 1, 1)이다. 이름의 '인(in)'은 '들어온다'가 아니라 '시작 부분(in)을 부드럽게'라는 뜻이라, 등장보다 화면 밖으로 나가는 퇴장에 어울린다.",
  usage: [
    "화면 밖으로 나가며 사라지는 퇴장 — 지운 카드가 빠져나갈 때, 닫히는 패널.",
    "들어오는 요소에 쓰면 처음이 굼뜨게 느껴진다. 등장·누름 반응은 이즈 아웃.",
    "카본은 화면에서 요소를 없앨 때(모달·토스트 닫기) exit easing을 쓴다 — 나가며 빨라져 떠남이 영구적임을 암시한다. 생산적 cubic-bezier(0.2, 0, 1, 0.9), 표현적 cubic-bezier(0.4, 0.14, 1, 1).",
    "양 끝을 모두 부드럽게 하려면 이즈 인 아웃(ease-in-out).",
  ],
  confusables: [
    { slug: "ease-out", diff: "이즈 아웃은 빠르게 출발해 천천히 멈춘다(등장용). 이즈 인은 천천히 출발해 빠르게 끝난다(퇴장용)." },
    { slug: "ease-in-out", diff: "이즈 인 아웃은 끝에서 다시 느려져 부드럽게 멈춘다. 이즈 인은 빨라진 채 툭 끝난다." },
    { slug: "fade-in", diff: "페이드 인은 '무엇이' 움직이나(투명도로 나타나기)를 말하는 효과 이름이고, 이즈 인은 '어떤 속도로'를 말하는 곡선이다. 이름에 '인'이 같이 들어 헷갈린다." },
    { slug: "fade-out", diff: "페이드 아웃은 사라지는 효과 이름이고, 이즈 인은 그때 흔히 쓰는 속도 곡선(점점 빨라지며 빠짐)이다." },
  ],
  prompts: {
    ko: "목록에서 지운 카드가 오른쪽으로 빠져나가며 사라지게 해 줘. transform: translateX(100%)와 opacity 0까지 200ms, 이징은 ease-in(천천히 출발해 빨라지며 끝). 움직임 줄이기 설정이면 이동 없이 투명도만 바꿔 줘.",
    en: "When a card is deleted, slide it out to the right and fade it away: translateX(100%) and opacity 0 over 200ms with ease-in (start slow, speed up, end fast). With prefers-reduced-motion, skip the movement and only fade.",
    wrong: [
      { text: "카드가 들어올 때 ease-in으로", slug: "ease-out", why: "처음이 굼뜨고 끝에서 툭 멈춰 어색하다. 들어오는 움직임은 ease-out이 자연스럽다." },
      { text: "페이드 인처럼 부드럽게 나가게", slug: "fade-in", why: "나타나는 효과가 붙을 수 있다. 사라지는 속도 곡선을 말하려면 '이즈 인으로 빠져나가게'." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-in 또는 cubic-bezier(0.42, 0, 1, 1). 더 강하게는 cubic-bezier(0.55, 0, 1, 0.45) 같은 값.",
      "자바스크립트: element.animate(frames, { easing: \"ease-in\" }).",
    ],
    aria: [
      "곡선 자체에는 ARIA가 없다. 움직임 줄이기 설정(prefers-reduced-motion: reduce)이면 이동을 빼거나 짧게(WCAG 2.3.3).",
      "사라지는 요소에 초점이 있었다면 다음 요소로 초점을 옮긴다.",
    ],
    keyboard: ["키 조작은 없다. 퇴장 중인 요소가 끝날 때까지 초점·클릭을 받지 않게 한다."],
  },
  sources: [
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "W3C — CSS Easing Functions Level 1", url: "https://www.w3.org/TR/css-easing-1/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "Carbon Design System — Motion overview (easing)", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
    { title: "Material Design 3 — Easing and duration", url: "https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration" },
  ],
};

export default term;
