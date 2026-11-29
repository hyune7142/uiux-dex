import type { Term } from "../schema";

const term: Term = {
  slug: "squash-and-stretch",
  nameKo: "스쿼시 앤 스트레치",
  nameEn: "Squash and stretch",
  category: "motion",
  subcategory: "principles",
  aliases: ["스쿼시 스트레치", "찌그러짐과 늘어남", "눌렸다 늘어나기", "말랑한 움직임", "squash and stretch", "squash & stretch", "squash stretch"],
  tagline: "눌리고 늘어나는 모양으로 무게와 말랑함을 보임",
  summary:
    "움직이는 물체가 찌그러지고(squash) 늘어나(stretch) — IxDF의 예로는 튀는 공이 오르내릴 때 늘어나고 바닥에 닿을 때 찌그러져 — 무게·탄력을 보이게 하는 애니메이션 원칙(디즈니 12원칙의 1번). IxDF: 중력·무게·질량·유연함의 착각을 만드는 데 꼭 필요하며, 디지털 인터페이스에서는 요소가 손에 잡힐 듯 느껴지게 하고 누를 수 있다는 단서·피드백을 준다. 늘이면 가늘어지고 눌리면 넓어지게 — 부피를 그대로 지키는 것이 핵심이다. 스매싱 매거진(Rachel Hinman)은 이 원칙이 물체가 얼마나 단단한지를 정확히 나타낸다고 설명한다.",
  usage: [
    "IxDF의 예: 결제 버튼에 스쿼시 앤 스트레치를 줘 눈길을 끌고 '누르고 싶게' 만든다.",
    "스매싱 매거진: 내 앱이 단단한 판과 정확한 움직임의 세계인지, 말랑하고 부드러운 세계인지를 정할 때 이 원칙을 생각한다. 플립보드의 화면 전환은 판처럼 단단하게, 애플 iBooks의 쪽 넘김은 종이처럼 유연하게 움직인다.",
    "모닝스타: 눌리고 늘어나는 움직임으로 강조하되 만화 같은 변형은 피하고 정확하게. 어 리스트 어파트(Val Head)는 장난스러운 브랜드에 맞지만 과하면 유치하거나 엉성해 보인다고 경고한다.",
    "UI에서는 크기 비율을 몇 %만 바꾼다(예: 누를 때 scaleX 1.04·scaleY 0.94). 한 축을 줄이면 다른 축을 늘려 부피를 지킨다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "bounce", diff: "바운스는 시간에 따른 빠르기 곡선(바닥에 닿았다 튀어 오르기를 되풀이)이고, 스쿼시 앤 스트레치는 모양(가로·세로 비율)이 바뀌는 원칙이다. 튀는 공에 둘을 함께 쓰면 닿을 때 납작해진다 — 이 사전의 설명." },
    { slug: "pressed-state", diff: "눌림 상태는 '눌렸다'는 상태 자체이고, 스쿼시 앤 스트레치는 그 순간을 말랑하게 보이는 방법 하나이고, 눌림 상태는 색·물결로도 보일 수 있다 — 이 사전의 설명." },
    { slug: "exaggeration", diff: "과장은 움직임을 현실보다 크게 하는 원칙이고, 스쿼시 앤 스트레치는 모양을 찌그러뜨리고 늘이는 원칙이다. 찌그러짐을 크게 하면 과장이 된다 — 이 사전의 설명. 모닝스타는 \"Accentuate motion with squashing and stretching but avoid cartoonish deformations\"(눌리고 늘어나는 움직임으로 강조하되 만화 같은 변형은 피하라)고 한다." },
  ],
  prompts: {
    ko: "'결제하기' 버튼을 누르는 동안 살짝 납작해졌다가(scaleX 1.04, scaleY 0.94) 손을 떼면 원래 모양으로 150ms 동안 돌아오게 해 줘(스쿼시 앤 스트레치, 부피는 유지). 움직임 줄이기면 색만 바뀌게.",
    en: "While the 'Pay' button is pressed, squash it slightly (scaleX 1.04, scaleY 0.94) and spring it back to its shape over 150ms on release (squash and stretch, keep the volume). Under reduced motion, change only the color.",
    wrong: [
      { text: "버튼이 통통 튀게 해 줘", slug: "bounce", why: "바운스 곡선(여러 번 튀어 오름)으로 알아들을 수 있다. 모양이 눌렸다 펴지는 것이면 '스쿼시 앤 스트레치(scaleX·scaleY)'라고 말한다." },
      { text: "누르면 작아지게(scale 0.9)", why: "가로·세로가 함께 줄어 부피가 줄어든다 — 눌리는 느낌보다 멀어지는 느낌이 날 수 있다. 한 축을 줄이면 다른 축을 늘리라고 말한다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: ["transform: scale(x, y)로 두 축을 반대로 바꾼다(예: scale(1.04, 0.94)). transform-origin을 바닥 쪽에 두면 바닥에 닿아 눌리는 모습이 된다 — 이 사전의 설명."],
    aria: ["모양 변화는 꾸밈이라 ARIA가 필요 없다. 버튼이면 <button>을 그대로 쓰고, 움직임 줄이기 설정에서는 크기 변화를 끈다 — 이 사전의 설명."],
    keyboard: ["Space를 누르고 있는 동안 :active가 맞아 마우스와 같은 눌림 모양이 나온다(Enter는 누르는 즉시 실행) — 이 사전의 설명."],
  },
  sources: [
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
    { title: "Morningstar Design System — Motion", url: "https://design.morningstar.com/foundations/motion" },
    { title: "A List Apart — Designing Interface Animation (Val Head)", url: "https://alistapart.com/article/designing-interface-animation/" },
  ],
};

export default term;
