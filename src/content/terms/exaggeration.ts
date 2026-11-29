import type { Term } from "../schema";

const term: Term = {
  slug: "exaggeration",
  nameKo: "과장",
  nameEn: "Exaggeration",
  category: "motion",
  subcategory: "principles",
  aliases: ["과장 효과", "과장된 움직임", "익스애저레이션", "exaggeration", "exaggerated motion"],
  tagline: "현실에 충실하되 더 크게 — UI에서는 아껴서",
  summary:
    "움직임을 현실보다 조금 더 크게·세게 보여 뜻을 분명히 하는 애니메이션 원칙(디즈니 12원칙의 10번). 스매싱 매거진(Rachel Hinman): 디즈니의 고전적 정의는 현실에 충실하되 더 거친 형태로 보이는 것이다. 과장이 없는 애니메이션은 정확해 보여도 뻣뻣하고 기계 같기 쉽고, 과장이 꼭 극단적인 변형을 뜻하지는 않는다. 모바일 경험에서는 어느 정도 절제하고, 여러 요소가 있으면 서로 균형을 맞춰 보는 사람을 헷갈리게 하거나 짜증 나게 하지 않는다. IxDF: UI에서는 어떤 요소를 과장해 어떻게 다뤄야 하는지 분명히 보일 수 있지만, 지나치면 사용자를 성가시게 할 수 있다.",
  usage: [
    "스매싱 매거진의 예: 아이패드 홈 화면에서 앱을 열 때의 전환은 과장돼 있어 트램펄린처럼 통통하고 재미있게 느껴진다.",
    "모닝스타(타이밍 절): 과장은 의도를 살리는 만큼만 아껴서 쓴다(\"Exaggerate sparingly\"). 어 리스트 어파트(Val Head): 움직임이 과장될수록 더 큰 활기를 뜻한다.",
    "UI에서는 '얼마나'를 수치로 정한다 — 예: 좋아요 하트가 1.15배까지 커졌다 돌아오기는 적당, 1.6배는 과함. 하루에 여러 번 보는 움직임일수록 줄인다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "spring", diff: "스프링의 오버슈트(목표를 지나치는 양)는 과장의 한 손잡이다. 스프링은 곡선을 정하는 방법이고, 과장은 '얼마나 크게'를 정하는 원칙이다 — 이 사전의 설명." },
    { slug: "productive-expressive-motion", diff: "표현적 모션(카본)은 중요한 순간에 쓰는 눈에 띄는 움직임의 성격이고, 과장은 그 안에서 크기·세기를 키우는 원칙이다. 생산적 모션에서는 과장을 거의 쓰지 않는다 — 이 사전의 설명." },
    { slug: "squash-and-stretch", diff: "스쿼시 앤 스트레치는 모양을 찌그러뜨리고 늘이는 원칙이고, 과장은 어떤 움직임이든 더 크게 하는 원칙이다. 찌그러짐을 크게 하면 과장이 된다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "좋아요 하트를 누르면 1.15배까지 커졌다가 200ms 안에 제 크기로 돌아오게 해 줘(과장은 이 정도만). 좋아요 수는 글로 바뀌게 하고, 움직임 줄이기면 크기 변화 없이 색만 바꿔 줘.",
    en: "When the like heart is tapped, scale it up to 1.15× and back to normal within 200ms (keep the exaggeration that small). Update the like count as text, and under reduced motion change only the color with no scaling.",
    wrong: [
      { text: "하트가 팡 터지게 크게", why: "1.5배 넘게 커지고 오래 출렁이는 움직임이 나올 수 있다 — 지나치면 사용자를 성가시게 할 수 있다(IxDF). 배율과 시간을 수치로 말한다." },
      { text: "하트가 통통 튀게", slug: "bounce", why: "바운스 곡선(여러 번 튀어 오름)으로 알아들을 수 있다. 한 번 커졌다 돌아오는 것이면 '배율 1.15, 200ms'로 말한다." },
    ],
  },
  anatomy: {
    markup: ["transform: scale()의 최대 배율, 오버슈트 곡선의 넘침 정도, 이동 거리가 과장의 크기를 정한다 — 이 사전의 설명."],
    aria: ["과장된 움직임은 어지럼을 부를 수 있다. 움직임 줄이기 설정에서는 크기 변화·튕김을 끄고, 상태(눌림 등)는 aria-pressed나 글로 알린다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 키보드로 눌러도 같은 정도로만 움직인다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Morningstar Design System — Motion", url: "https://design.morningstar.com/foundations/motion" },
    { title: "A List Apart — Designing Interface Animation (Val Head)", url: "https://alistapart.com/article/designing-interface-animation/" },
  ],
};

export default term;
