import type { Term } from "../schema";

const term: Term = {
  slug: "layout-animation",
  nameKo: "레이아웃 애니메이션 (FLIP)",
  nameEn: "Layout animation (FLIP)",
  category: "motion",
  subcategory: "technique",
  aliases: ["FLIP 기법", "플립 기법", "자리 이동 애니메이션", "재배치 애니메이션", "layout animation", "FLIP", "FLIP animation", "First Last Invert Play", "layout prop", "GSAP Flip"],
  tagline: "배치가 바뀐 요소를 옛 자리에서 새 자리로 미끄러지게",
  summary:
    "정렬·거르기·추가로 요소의 자리나 크기가 바뀔 때, 순간 이동 대신 옛 자리에서 새 자리로 움직여 보이는 기법. GSAP Flip: 요소의 지금 위치·크기·회전을 기록하고, 원하는 대로 바꾼 뒤, 움직이지 않은 것처럼 보이게 차이를 덮었다가 마지막으로 그 차이를 없애며 움직인다(First·Last·Invert·Play). Motion: layout 속성만 붙이면 렌더링으로 생긴 배치 변화가 자동으로 애니메이션되고, 모든 레이아웃 애니메이션을 CSS transform으로 한다.",
  usage: [
    "목록을 정렬·거르기 할 때 항목이 어디로 갔는지 따라가게.",
    "transform만 움직이므로 width·top을 직접 애니메이션하는 것보다 가볍다(Motion: transform으로 수행).",
    "두 화면의 같은 요소를 잇는 것은 공유 요소 전환(Motion의 layoutId 'Shared layout animations')으로 따로 부른다.",
    "움직임 줄이기 설정에서는 바로 새 자리에 놓는다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "card-flip", diff: "카드 뒤집기(card flip)는 카드를 3D로 돌려 뒷면을 보이는 효과다. FLIP은 First·Last·Invert·Play의 머리글자로, 배치가 바뀐 요소를 옛 자리에서 새 자리로 옮기는 기법 — 이름만 같다." },
    { slug: "shared-element-transition", diff: "공유 요소 전환은 두 화면(상태)에 걸친 같은 요소를 잇는 전환이다. 레이아웃 애니메이션은 한 화면 안에서 자리가 바뀐 요소를 움직인다. Motion은 공유 요소를 layoutId로 따로 다룬다." },
    { slug: "view-transition", diff: "뷰 트랜지션은 브라우저가 전후 화면을 찍어 잇는 API이고, 레이아웃 애니메이션(FLIP)은 스크립트가 위치를 재고 transform으로 움직이는 기법이다. Motion 문서는 둘을 비교한다." },
  ],
  prompts: {
    ko: "상품 목록을 '가격순'으로 바꿀 때 카드가 순간 이동하지 않고 새 자리로 0.3초 미끄러지게 FLIP으로 만들어 줘(위치를 재고 transform만 움직이기). 움직임 줄이기면 바로 바꿔 줘.",
    en: "When sorting the product list by price, animate each card from its old position to its new one in 0.3s using FLIP (measure, then animate transform only). Swap instantly under reduced motion.",
    wrong: [
      { text: "정렬할 때 카드가 플립되게 해 줘", slug: "card-flip", why: "카드가 3D로 뒤집히는 효과가 나온다. 자리 이동이면 'FLIP 기법(레이아웃 애니메이션)'이라고 말하고 '뒤집기'는 뺀다." },
    ],
  },
  anatomy: {
    markup: ["바꾸기 전 위치를 재고(First), 바꾼 뒤 위치를 재고(Last), 차이만큼 transform으로 되돌린 뒤(Invert) 0으로 애니메이션한다(Play) — GSAP Flip 설명을 이 사전이 풀어 씀."],
    aria: ["순서가 바뀌면 화면 낭독기에도 결과('가격 낮은 순으로 정렬됨')를 알린다(이 사전의 설명)."],
    keyboard: ["초점이 있던 항목은 자리가 바뀌어도 초점을 잃지 않게 같은 DOM 요소를 옮긴다(이 사전의 설명)."],
  },
  sources: [
    { title: "GSAP — Flip plugin", url: "https://gsap.com/docs/v3/Plugins/Flip/" },
    { title: "Motion — Layout Animation (React FLIP & Shared Element)", url: "https://motion.dev/docs/react-layout-animations" },
  ],
};

export default term;
