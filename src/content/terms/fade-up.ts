import type { Term } from "../schema";

const term: Term = {
  slug: "fade-up",
  nameKo: "페이드 업",
  nameEn: "Fade up",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["페이드업", "페이드 인 업", "fade up", "fade-up", "fade in up", "fadeInUp", "아래서 올라오며 나타나기", "스크롤 등장", "appear-above"],
  tagline: "투명에서 보이며 살짝 올라오는 등장",
  summary:
    "요소가 투명한 상태에서 보이게 되면서(페이드) 살짝 아래에서 제자리로 올라오는(업) 등장 효과. 구역이 스크롤로 화면에 들어올 때나 목록이 처음 나타날 때 쓴다.",
  usage: [
    "스크롤로 새 구역이 화면에 들어올 때 한 번.",
    "목록 항목을 짧은 시간차로 차례로 보여 줄 때(스태거와 함께).",
    "움직임은 작게(8~24px), 짧게(200~500ms), 감속 곡선(ease-out)으로. 크고 느릴수록 기다리게 만든다.",
    "쇼피파이 폴라리스의 모션 토큰에 'appear-above'라는 이름의 키프레임이 있다(토큰 원본 코드에서 이름만 확인).",
  ],
  confusables: [
    { slug: "fade-in", diff: "페이드 인은 제자리에서 투명도만 바뀐다. 페이드 업은 투명도와 함께 위로 조금 움직인다." },
    { slug: "slide-up", diff: "슬라이드 업은 투명도 변화 없이 화면 밖에서 크게 밀려 들어온다(바텀시트 열림 등)." },
    { slug: "stagger", diff: "스태거는 여러 요소를 시간차로 차례 등장시키는 방식이다. 효과 이름이 아니라 순서 규칙이라 페이드 업과 함께 쓴다." },
    { slug: "ease-out", diff: "이즈 아웃은 빠르게 출발해 천천히 멈추는 속도 곡선이다. 페이드 업은 효과 이름이고 보통 이즈 아웃 곡선과 함께 쓴다." },
    { slug: "scroll-driven-animation", diff: "스크롤 연동으로 만들면 보이는 순간 시간으로 재생되는 대신 스크롤한 만큼만 떠오르고, 올리면 도로 내려간다." },
    { slug: "scroll-triggered-animation", diff: "스크롤 트리거 애니메이션은 '언제 시작할지'(지점을 넘으면)를 정하는 방식이고, 페이드 업은 그때 재생되는 움직임의 모양이다." },
  ],
  prompts: {
    ko: "각 구역이 화면에 들어올 때 페이드 업으로 등장시켜 줘. 투명도 0→1, 아래 16px에서 제자리로, 400ms, ease-out, 한 번만. 움직임 줄이기 설정이면 이동 없이 투명도만 바꿔 줘.",
    en: "Fade each section up as it enters the viewport: opacity 0→1, from 16px below to its place, 400ms, ease-out, once only. With prefers-reduced-motion, keep the fade and drop the movement.",
    wrong: [
      { text: "부드럽게 나타나게 해 줘", why: "효과·거리·시간이 정해지지 않아 매번 다르게 나온다. 이름(페이드 업)과 숫자를 말한다." },
      { text: "애니메이션 넣어 줘", why: "튕기거나 회전하는 과한 효과가 붙기 쉽다. 어떤 요소에 어떤 등장 효과인지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "opacity와 transform: translateY()만 움직인다. top·margin을 움직이면 매 프레임 배치를 다시 계산해 끊긴다.",
      "화면 진입은 IntersectionObserver(또는 CSS 스크롤 기반 애니메이션)로 감지한다.",
      "내용은 처음부터 HTML에 있어야 한다 — 스크립트가 실패해도 보이도록 숨김은 스크립트가 붙인다.",
    ],
    aria: [
      "ARIA 속성은 필요 없다. prefers-reduced-motion: reduce이면 이동을 빼거나 끈다(WCAG 2.3.3).",
    ],
    keyboard: ["키 조작은 없다. 등장이 끝나기 전에도 링크·버튼에 초점이 가고 누를 수 있어야 한다."],
  },
  sources: [
    { title: "Shopify Polaris — motion tokens (source)", url: "https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/themes/base/motion.ts" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
    { title: "Material Design 3 — Easing and duration", url: "https://m3.material.io/styles/motion/easing-and-duration" },
    { title: "MDN — Intersection Observer API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" },
  ],
};

export default term;
