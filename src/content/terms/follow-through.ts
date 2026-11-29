import type { Term } from "../schema";

const term: Term = {
  slug: "follow-through",
  nameKo: "팔로우 스루와 오버래핑 액션",
  nameEn: "Follow-through and overlapping action",
  category: "motion",
  subcategory: "principles",
  aliases: ["팔로우 스루", "팔로스루", "오버래핑 액션", "겹치는 동작", "따라오는 움직임", "follow through", "follow-through", "overlapping action", "overlapping motion"],
  tagline: "부분들이 다른 빠르기로 움직이고 멈춘 뒤에도 조금 더",
  summary:
    "한 덩어리의 부분들이 한꺼번에 움직이지 않고 서로 다른 빠르기로 움직이며(오버래핑 액션), 주된 부분이 멈춘 뒤에도 딸린 부분이 조금 더 움직이다 멈추는(팔로우 스루) 애니메이션 원칙(디즈니 12원칙의 5번). 스매싱 매거진(Rachel Hinman): 예비 동작이 행동의 준비라면 팔로우 스루는 행동의 끝이고, 행동은 갑자기 완전히 멈추는 일이 드물다. UI 요소들이 서로 어떤 관계인지 정하고 전하는 데 쓸 수 있다. IxDF: UI에서는 서로 관련된 요소가 다른 빠르기로 움직이게 한다 — 이미지·제목·설명이 있으면 가장 중요한 이미지가 움직임을 이끌고 제목·설명이 따라온다. 이것으로 화면의 위계를 세운다.",
  usage: [
    "스매싱 매거진의 예: 윈도우 폰의 타일은 한 덩어리로 움직이지 않고 타일마다 다른 빠르기로 움직인다(오버래핑 액션).",
    "모닝스타(예비 동작 절의 권하는 예): 팔로우 스루와 오버래핑 움직임으로 보는 사람의 주의를 이끈다(\"Do direct the viewer attention with follow through and overlapping motion\").",
    "어 리스트 어파트(Val Head): 브랜드가 활기차거나 친근하거나 대담하면, 오버슈트나 팔로우 스루·예비 동작을 많이 쓰는 움직임이 활기를 전하는 데 도움이 된다.",
    "웹에서는 같은 카드 안의 이미지·제목·본문에 50~100ms씩 지연을 다르게 주고, 끝에 살짝 넘쳤다 돌아오는 곡선을 쓴다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "stagger", diff: "스태거는 같은 효과를 목록의 여러 요소에 시간차로 거는 기법이고, 오버래핑 액션은 한 덩어리(카드 하나)의 부분들이 다른 빠르기로 움직이는 원칙이다. 웹 코드로는 둘 다 지연(delay)으로 만들지만, 스매싱 매거진의 예는 개의 머리·꼬리·다리처럼 한 몸의 부분이다 — 이 사전의 설명." },
    { slug: "spring", diff: "스프링은 목표를 지나쳤다 돌아오는 곡선(물리 값)이고, 팔로우 스루는 주된 움직임이 멈춘 뒤 딸린 부분이 조금 더 움직이는 원칙이다. 어 리스트 어파트는 오버슈트와 팔로우 스루를 나란히 든다. 팔로우 스루를 만들 때 스프링을 쓰기도 한다 — 이 사전의 설명." },
    { slug: "anticipation", diff: "스매싱 매거진: 예비 동작은 행동의 준비(시작)를, 팔로우 스루는 행동의 끝을 다룬다." },
  ],
  prompts: {
    ko: "상품 카드가 등장할 때 한 덩어리로 오지 말고 이미지가 먼저 300ms 동안 들어오고, 제목은 60ms, 가격은 120ms 늦게 따라오게 해 줘. 끝에서 살짝 넘쳤다 제자리에 서게(팔로우 스루와 오버래핑 액션). 움직임 줄이기면 페이드만.",
    en: "When a product card enters, don't move it as one block: the image comes in first over 300ms, the title trails by 60ms and the price by 120ms, settling with a slight overshoot (follow-through and overlapping action). Under reduced motion, just fade.",
    wrong: [
      { text: "카드들이 차례로 나오게", slug: "stagger", why: "목록의 카드끼리 시간차(스태거)로 알아들을 수 있다. 카드 '안'의 부분이 따로 따라오게 하려면 '오버래핑 액션 — 이미지 먼저, 제목·가격이 늦게'라고 말한다." },
      { text: "멈출 때 쫀득하게", slug: "spring", why: "카드 전체에 스프링 곡선만 걸릴 수 있다. 딸린 부분이 조금 더 움직이다 멈추게 하려면 '팔로우 스루'와 어느 부분인지 말한다." },
    ],
  },
  anatomy: {
    markup: ["같은 카드 안의 자식 요소마다 animation-delay를 다르게(예: 0·60·120ms) 주고, 끝 곡선은 살짝 넘치는 cubic-bezier(예: 0.34, 1.56, 0.64, 1)나 스프링으로 — 이 사전의 설명."],
    aria: ["움직이는 동안에도 읽는 순서(DOM 순서)는 그대로 둔다. 지연 때문에 내용이 늦게 '보이는' 것이지 늦게 생기는 것이 아니게 한다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 움직임이 끝나기 전에도 카드의 링크·버튼에 초점이 갈 수 있게 한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "A List Apart — Designing Interface Animation (Val Head)", url: "https://alistapart.com/article/designing-interface-animation/" },
    { title: "Morningstar Design System — Motion", url: "https://design.morningstar.com/foundations/motion" },
  ],
};

export default term;
