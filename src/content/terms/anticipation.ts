import type { Term } from "../schema";

const term: Term = {
  slug: "anticipation",
  nameKo: "예비 동작",
  nameEn: "Anticipation",
  category: "motion",
  subcategory: "principles",
  aliases: ["예비동작", "앤티시페이션", "준비 동작", "뒤로 물러났다 나가기", "anticipation", "anticipation animation", "wind-up"],
  tagline: "움직이기 전에 무슨 일이 일어날지 미리 보여 줌",
  summary:
    "본 움직임 앞에 준비 동작을 넣어 곧 무슨 일이 일어날지 알려 주는 애니메이션 원칙(디즈니 12원칙의 2번). IxDF: 보는 사람이 곧 일어날 일에 대비하게 하며 — 사람은 뛰기 직전 무릎을 굽힌다 — 디지털 인터페이스에서는 어떤 행동을 하면 무슨 일이 일어날지 알리는 데 쓰고, 대표적인 쓰임이 호버 애니메이션(버튼 위에 올리면 움직여 누를 수 있음을 보임)이다. 스매싱 매거진(Rachel Hinman): 예비 동작은 물체가 움직일 준비를 시키는 원칙이며, UI에서는 물체가 어느 방향·빠르기로 움직일 수 있는지와 어떤 제스처가 되는지 단서를 준다.",
  usage: [
    "스매싱 매거진의 예: 스마트폰 카메라 앱의 조리개 애니메이션은 사진 찍기를 준비시키고, 윈도우 폰 7 홈 화면의 블라인드 애니메이션은 타일 UI를 살짝 엿보게 한다.",
    "모닝스타: 움직임의 의도를 보여 주고, 물체의 가속·감속을 예고한다(\"Show the intent of motion. Anticipate the acceleration and deceleration of an object.\").",
    "웹에서는 본 이동과 반대 방향으로 몇 px 물러났다가 나가게 하거나(카드를 밀어 지울 때), 끌 수 있는 시트를 처음에 살짝 들어 올려 보인다. 물러나는 시간은 전체의 짧은 일부로 둔다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "hover-state", diff: "호버 상태는 포인터를 올렸을 때의 상태이고, 예비 동작은 그때 '누르면 무슨 일이 일어날지' 미리 움직여 보이는 원칙이다. IxDF는 호버 애니메이션을 예비 동작의 대표 쓰임으로 든다." },
    { slug: "follow-through", diff: "스매싱 매거진: 예비 동작은 행동의 준비(시작)를, 팔로우 스루는 행동의 끝을 다룬다. 둘은 한 움직임의 앞뒤다 — 이 사전의 설명." },
    { slug: "affordance", diff: "어포던스는 무엇을 할 수 있는지 알아보게 하는 성질이고, 예비 동작은 그것을 움직임으로 미리 보이는 방법 하나다(이 사전의 설명). 스매싱 매거진은 제스처 UI의 어포던스를 주는 데 예비 동작을 쓸 수 있다고 한다." },
  ],
  prompts: {
    ko: "알림 카드를 '지우기' 하면 바로 날아가지 말고, 먼저 왼쪽으로 8px 80ms 물러났다가 오른쪽으로 250ms 미끄러져 나가게 해 줘(예비 동작). 움직임 줄이기면 물러나는 동작 없이 페이드만.",
    en: "When a notification card is dismissed, don't fly it out immediately: pull it back 8px to the left over 80ms, then slide it out to the right over 250ms (anticipation). Under reduced motion, skip the pull-back and just fade.",
    wrong: [
      { text: "카드가 튕기면서 나가게", slug: "spring", why: "스프링(목표를 지나쳤다 돌아옴)은 끝 쪽의 출렁임이다. 출발 전에 반대로 살짝 물러나는 것은 '예비 동작'이다." },
      { text: "나가기 전에 살짝 흔들리게", slug: "shake", why: "좌우로 여러 번 떠는 흔들기(오류 알림)가 나올 수 있다. 한 번 반대로 물러났다 나가는 것이면 'anticipation(반대 방향으로 살짝 물러났다가)'이라고 말한다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: ["키프레임 셋: 0% 제자리 → 약 20~25% 반대 방향 몇 px(transform: translateX(-8px)) → 100% 목표. 이징은 물러날 때 ease-out, 나갈 때 ease-in — 이 사전의 설명."],
    aria: ["준비 동작은 꾸밈이라 ARIA가 없다. 움직임이 끝나기를 기다려야만 다음 조작이 되게 만들지 않는다 — 이 사전의 설명."],
    keyboard: ["키보드로 실행해도 같은 움직임을 보인다. 호버에 묶은 예비 동작은 :focus-visible에도 함께 건다 — 이 사전의 설명."],
  },
  sources: [
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
    { title: "Morningstar Design System — Motion", url: "https://design.morningstar.com/foundations/motion" },
  ],
};

export default term;
