import type { Term } from "../schema";

const term: Term = {
  slug: "fade-out",
  nameKo: "페이드 아웃",
  nameEn: "Fade out",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["페이드아웃", "서서히 사라지기", "점점 사라지기", "fade out", "fade-out", "fadeOut", "opacity 퇴장"],
  tagline: "제자리에서 투명해지며 사라지는 퇴장",
  summary:
    "요소가 제자리에서 점점 투명해져 사라지는 퇴장 효과. 페이드 인을 거꾸로 돌린 것이다. 토스트·툴팁·겹침 창처럼 잠깐 떴던 것이 물러날 때 '툭' 꺼지지 않게 한다. 퇴장은 등장보다 짧게, 점점 빨라지며 빠지는 곡선(이즈 인 계열)이 자연스럽다.",
  usage: [
    "토스트·툴팁·팝오버·겹침 창의 어두운 배경이 닫힐 때.",
    "등장보다 짧게(100~200ms). 사용자는 이미 다음 일로 넘어갔으니 오래 보여 줄 이유가 없다 — 머티리얼 디자인도 나가는 요소는 가속 곡선·짧은 시간을 권한다.",
    "다 사라진 뒤에는 실제로 숨긴다(display: none·hidden·목록에서 제거). 투명하기만 한 요소가 초점이나 클릭을 받으면 안 된다.",
  ],
  confusables: [
    { slug: "fade-in", diff: "페이드 인은 투명 → 보임으로 나타나고, 페이드 아웃은 보임 → 투명으로 사라진다. 같은 속성(opacity)을 반대로 움직인다." },
    { slug: "crossfade", diff: "크로스페이드는 이전 것이 페이드 아웃하는 동시에 새 것이 같은 자리에서 페이드 인해 '바뀐다'. 페이드 아웃은 하나가 사라지기만 한다." },
    { slug: "ease-in", diff: "이즈 인은 천천히 출발해 빨라지는 속도 곡선이고, 페이드 아웃은 사라지는 효과 이름이다. 퇴장에는 보통 이즈 인 곡선을 함께 쓴다." },
  ],
  prompts: {
    ko: "토스트가 닫힐 때 페이드 아웃으로 사라지게 해 줘. 위치는 그대로, opacity 1→0, 150ms, ease-in. 애니메이션이 끝나면 요소를 목록에서 빼서 초점·클릭을 받지 않게. 움직임 줄이기 설정이면 바로 사라져도 돼.",
    en: "Fade the toast out when it closes: no movement, opacity 1→0 over 150ms with ease-in. Remove the element once the animation finishes so it can't receive focus or clicks. Under prefers-reduced-motion it may disappear instantly.",
    wrong: [
      { text: "자연스럽게 사라지게", slug: "slide-up", why: "아래로 미끄러져 나가는 슬라이드가 붙기 쉽다. 제자리에서 투명해지면 '페이드 아웃, 이동 없음'이라고 말한다." },
      { text: "부드럽게 바뀌게 해 줘", slug: "crossfade", why: "새 내용으로 '바뀌는' 크로스페이드가 나온다. 하나가 물러나기만 하면 페이드 아웃이다." },
    ],
  },
  anatomy: {
    markup: [
      "opacity만 1 → 0. WAAPI el.animate([{opacity:1},{opacity:0}], 150) 뒤 finished 약속에서 요소를 제거한다.",
      "CSS만이면 transition: opacity 150ms ease-in + transitionend에서 hidden. display는 전환되지 않으니 transition-behavior: allow-discrete나 @starting-style을 함께 쓴다.",
    ],
    aria: [
      "투명해지는 동안에도 화면 낭독기·초점이 닿는다. 다 사라지면 hidden·inert·제거로 접근성 트리에서도 뺀다.",
      "닫힌 창이 초점을 가지고 있었다면 연 버튼으로 초점을 돌려준다.",
    ],
    keyboard: ["키 조작은 없다. 사라지는 도중의 요소에 Tab이 머물지 않게 한다."],
  },
  sources: [
    { title: "MDN — Web Animations API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API" },
    { title: "Material Design 3 — Easing and duration (tokens)", url: "https://m3.material.io/styles/motion/easing-and-duration/tokens-specs" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
  ],
};

export default term;
