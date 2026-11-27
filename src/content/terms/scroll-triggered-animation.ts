import type { Term } from "../schema";

const term: Term = {
  slug: "scroll-triggered-animation",
  nameKo: "스크롤 트리거 애니메이션",
  nameEn: "Scroll-triggered animation",
  category: "motion",
  subcategory: "scroll",
  aliases: ["스크롤 트리거", "스크롤 리빌", "보이면 재생", "scroll-triggered animation", "scroll triggered", "scroll reveal", "animation-trigger", "timeline-trigger"],
  tagline: "스크롤로 어느 지점을 넘으면 시간대로 재생",
  summary:
    "스크롤해서 정해 둔 지점을 지나는 순간 시작해, 그다음은 시간에 따라 재생되는 애니메이션. 크롬 개발자 블로그(Bramus, 2025-12-12): 스크롤 연동 애니메이션은 스크롤한 만큼 0%에서 100%로 진행하지만, 스크롤 트리거 애니메이션은 '특정 스크롤 위치를 지날 때 시작하는 시간 기반 애니메이션'이다(블로그: 크롬 145, MDN 호환 표: 크롬·엣지 146). MDN animation-trigger: 요소의 CSS 애니메이션이 트리거 애니메이션인지 정하며 스크롤 트리거 애니메이션을 만드는 데 쓴다 — 아직 '실험'·'제한된 지원'(2026-11-27 확인).",
  usage: [
    "카드가 화면에 들어올 때 한 번 페이드 업으로 나타나게 할 때 — 스크롤 위치를 따라 되감을 필요가 없을 때.",
    "크롬 개발자 블로그: 이런 효과에 쓰던 IntersectionObserver를 CSS(timeline-trigger·animation-trigger)로 대신할 수 있다('Say goodbye to IntersectionObserver for this type of effect').",
    "지원하지 않는 브라우저에서는 IntersectionObserver로 같은 일을 한다(이 사전의 설명). 라이브러리 Motion도 scroll-triggered와 scroll-linked를 두 갈래로 나눈다.",
    "움직임 줄이기 설정에서는 움직임을 빼고 바로 보이게 한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "scroll-driven-animation", diff: "스크롤 연동은 스크롤한 만큼 진행하고 되돌리면 되감긴다. 스크롤 트리거는 지점을 넘으면 시작해 그 뒤로는 시간대로 재생된다(크롬 개발자 블로그)." },
    { slug: "fade-up", diff: "페이드 업은 움직임의 모양(아래서 올라오며 나타남)이고, 스크롤 트리거는 그 움직임을 '언제 시작할지' 정하는 방식이다. 둘을 함께 써서 '보이면 페이드 업'을 만든다." },
  ],
  prompts: {
    ko: "기능 소개 카드가 화면에 20% 이상 들어오면 한 번만 페이드 업(0.4초)으로 나타나게 해 줘. 지원하는 브라우저는 CSS animation-trigger, 아니면 IntersectionObserver로. 다시 올려도 되감지 말고, 움직임 줄이기면 바로 보이게 해 줘.",
    en: "Fade each feature card up (0.4s) once when 20% of it enters the viewport. Use CSS animation-trigger where supported and IntersectionObserver otherwise. Don't rewind on scroll back, and show instantly under prefers-reduced-motion.",
    wrong: [
      { text: "스크롤 애니메이션 넣어 줘", slug: "scroll-driven-animation", why: "스크롤한 만큼 따라 움직이는 스크롤 연동이 나올 수도, 한 번 재생이 나올 수도 있다. '보이면 한 번 재생'이면 스크롤 트리거라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS: timeline-trigger(트리거 이름·원천 view timeline)와 animation-trigger로 잇는다(크롬 개발자 블로그). 대신 IntersectionObserver로 보일 때 클래스를 붙여도 된다."],
    aria: ["움직임은 내용이 아니다 — 애니메이션이 끝나지 않아도 내용은 읽히게 둔다(이 사전의 설명)."],
    keyboard: ["키보드로 스크롤해도(Space·PageDown) 같은 지점에서 시작된다. 초점이 간 요소가 숨어 있지 않게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Chrome for Developers — Scroll-triggered animations", url: "https://developer.chrome.com/blog/scroll-triggered-animations" },
    { title: "MDN — animation-trigger", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-trigger" },
    { title: "Motion — Scroll animations (React)", url: "https://motion.dev/docs/react-scroll-animations" },
  ],
};

export default term;
