import type { Term } from "../schema";

const term: Term = {
  slug: "spring",
  nameKo: "스프링",
  nameEn: "Spring animation",
  category: "motion",
  subcategory: "easing",
  aliases: ["스프링 애니메이션", "용수철 효과", "탄성 효과", "쫀득한 움직임", "spring", "spring animation", "spring physics", "elastic", "오버슈트", "overshoot"],
  tagline: "용수철처럼 목표를 살짝 지나쳤다가 되돌아와 멈춤",
  summary:
    "용수철에 매단 물체처럼 움직이는 곡선. 목표 자리를 지나쳤다가(넘침) 되돌아오며 출렁임이 줄어 멈춘다. 시간과 곡선을 정하는 대신 '감쇠비(얼마나 빨리 잦아드나)·강성(얼마나 세게 당기나)' 같은 물리 값으로 정한다. 애플(SwiftUI)은 '시간·튕김(bounce)' 두 값으로, 머티리얼 디자인 3은 감쇠비·강성으로 만든 스프링 토큰(위치·크기용 공간 스프링, 색·투명도용 효과 스프링)으로 쓴다. 튕김을 0으로 하면 넘치지 않고 부드럽게 멈추는 스프링이 된다.",
  usage: [
    "끌던 카드·바텀시트를 놓았을 때, 토글 손잡이, 눌렀다 뗀 버튼처럼 손으로 다룬 느낌을 살릴 때. 중간에 다시 잡아도 지금 속도에서 이어지는 것이 스프링의 장점이다.",
    "튕김은 작게. 넘침이 크면 장난스럽고 느려 보인다 — 업무 화면은 튕김 없음~약하게, 놀이·축하 화면에서만 세게.",
    "위치·크기에만 튕김을 준다. 색·투명도가 넘치면 깜빡이는 것처럼 보인다(머티리얼 3의 효과 스프링은 넘침이 없다). 움직임 줄이기 설정이면 튕김을 끄거나 페이드로 바꾼다.",
  ],
  confusables: [
    { slug: "bounce", diff: "바운스는 공이 바닥(목표)에 부딪혀 튀어 오르기를 되풀이해 목표를 넘지 않는다. 스프링은 목표를 지나쳤다가 되돌아오는 출렁임이다. '통통'이면 바운스, '쫀득·출렁'이면 스프링." },
    { slug: "cubic-bezier", diff: "큐빅 베지어는 시간에 묶인 곡선 하나라 y를 1보다 크게 해도 한 번 넘치는 흉내까지다. 스프링은 물리 값으로 여러 번 출렁일 수 있고 중간에 잡아도 속도가 이어진다 — 이 사전의 설명." },
    { slug: "ease-out", diff: "이즈 아웃은 정해진 시간 안에 천천히 멈추는 곡선이라 목표를 넘지 않는다. 스프링은 물리 값으로 움직여 목표를 지나칠 수 있고, 튕김을 0으로 하면 이즈 아웃과 비슷해진다." },
    { slug: "inertia", diff: "관성 움직임은 처음 속도로 미끄러지다 마찰로 멈추고, 스프링은 목표 값으로 당겨지며 지나쳤다 돌아온다. Motion은 Tween·Spring·Inertia를 나란히 둔다." },
    { slug: "follow-through", diff: "팔로우 스루는 주된 움직임이 멈춘 뒤 딸린 부분이 조금 더 움직이다 멈추는 원칙이고, 스프링은 그것을 만들 때 쓰기도 하는 곡선이다(이 사전의 설명). 어 리스트 어파트는 오버슈트와 팔로우 스루를 나란히 든다." },
    { slug: "exaggeration", diff: "과장은 움직임을 현실보다 크게 하는 원칙이고, 스프링의 오버슈트(넘치는 양)는 그 한 손잡이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "바텀시트를 놓으면 스프링 애니메이션으로 제자리에 붙게 해 줘. 튕김은 약하게(목표를 10% 안쪽으로만 넘침), 약 400ms. 위치(transform)에만 쓰고 배경 투명도는 튕기지 않게. 움직임 줄이기 설정이면 튕김 없이.",
    en: "When the bottom sheet is released, settle it into place with a spring animation: low bounce (overshoot under 10%), about 400ms. Apply it to transform only, not to the backdrop opacity. Under prefers-reduced-motion use no bounce.",
    wrong: [
      { text: "통통 튀게 해 줘", slug: "bounce", why: "바닥에 부딪혀 여러 번 튀는 바운스가 나온다. 지나쳤다 돌아오는 출렁임이면 '스프링, 튕김 약하게'라고 말한다." },
      { text: "부드럽게 멈추게", slug: "ease-out", why: "넘침 없는 이즈 아웃 곡선이 나온다. 손으로 다룬 탄성을 원하면 스프링이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS·WAAPI: linear() 이징에 미리 계산한 스프링 점을 넣는다 — linear(0, 0.35, 0.9, 1.12, 1.03, 0.99, 1). 1을 넘는 값이 넘침이다.",
      "cubic-bezier의 y 값을 1보다 크게(예: cubic-bezier(0.34, 1.56, 0.64, 1))하면 한 번 넘치는 간단한 흉내가 된다.",
      "끌기처럼 중간에 끊기는 움직임은 자바스크립트 물리 계산(속도를 이어받는 스프링)이 필요하다.",
    ],
    aria: [
      "ARIA는 필요 없다. 넘치는 움직임은 어지럼을 줄 수 있어 prefers-reduced-motion에서 튕김을 끈다(WCAG 2.3.3).",
    ],
    keyboard: ["키 조작은 없다. 키보드로 연 시트·메뉴도 같은 움직임이면 되고, 움직이는 동안 초점을 막지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Motion: How it works (springs)", url: "https://m3.material.io/styles/motion/overview/how-it-works" },
    { title: "Apple Developer — Spring (SwiftUI)", url: "https://developer.apple.com/documentation/swiftui/spring" },
    { title: "Apple HIG — Motion", url: "https://developer.apple.com/design/human-interface-guidelines/motion" },
    { title: "MDN — linear() easing function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear" },
  ],
};

export default term;
