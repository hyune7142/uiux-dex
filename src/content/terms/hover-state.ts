import type { Term } from "../schema";

const term: Term = {
  slug: "hover-state",
  nameKo: "호버 상태",
  nameEn: "Hover state",
  category: "components",
  subcategory: "states",
  aliases: ["호버", "호버 효과", "마우스 오버", "마우스 올림", "hover state", "hover", "hover effect", "mouseover", ":hover"],
  tagline: "마우스 포인터를 올렸을 때 바뀌는 모습",
  summary:
    "마우스 포인터를 누를 수 있는 요소 위에 올렸을 때 보이는 상태. 머티리얼 3: '호버 상태는 사용자가 상호작용 요소 위에 커서를 올렸음을 알린다.' 닐슨 노먼 그룹은 버튼을 누를 수 있다는 것을 알리려는 것이라 하고, 마우스를 쓰지 않는 사람(예: 모바일)에게는 보이지 않는다고 쓴다. MDN의 :hover는 포인팅 기기로 요소와 상호작용할 때 맞고, 터치스크린에서는 문제가 많다 — 브라우저에 따라 전혀 안 맞거나, 잠깐만 맞거나, 손을 뗀 뒤에도 다른 곳을 누를 때까지 맞는다.",
  usage: [
    "흔한 모습은 기본 상태보다 바탕색을 살짝 어둡게 하고 커서를 화살표에서 손가락으로 바꾸는 것(닐슨 노먼 그룹).",
    "닐슨 노먼 그룹: 화면을 가로질러 마우스를 옮기다 생기는 원치 않는 색 변화를 막으려면 약 150–200ms의 짧은 지연을 둔다. 머티리얼 3: 호버 상태는 강조가 낮은 페이드로 나타나고 사라진다.",
    "호버는 한 번에 한 요소에만 생긴다 — 커서 위치에 따라(머티리얼 3).",
    "MDN: 호버가 없거나 약한 기기에서도 내용에 닿을 수 있게 해야 한다. 호버에만 중요한 정보·기능을 두지 않는다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "상호작용 상태는 기본·호버·초점·눌림·비활성 등 상태 전체이고, 호버 상태는 그중 포인터를 올렸을 때 하나다." },
    { slug: "hover-card", diff: "호버 카드는 링크에 포인터를 올리면 뜨는 미리보기 카드(컴포넌트)다. 호버 상태는 포인터가 올라간 요소 자신의 모습이 바뀌는 것이다." },
    { slug: "focus-visible", diff: "초점 표시는 키보드 초점이 어디 있는지 보이는 윤곽이다. 호버는 마우스 포인터의 위치라 키보드로는 생기지 않는다 — 닐슨 노먼 그룹은 초점을 색 변화만이 아니라 테두리·윤곽으로 보이라고 한다." },
    { slug: "pressed-state", diff: "눌림 상태는 실제로 누르는 순간의 반응이고, 호버는 누르기 전 포인터만 올린 상태다. 머티리얼 3는 둘이 겹칠 수 있다고 쓴다." },
    { slug: "visited-link", diff: "방문한 링크는 이미 가 본 링크의 색이고, 호버는 지금 포인터가 올라간 모습이다. MDN은 CSS를 :link → :visited → :hover → :active 순서(LVHA)로 쓰라고 한다." },
    { slug: "anticipation", diff: "예비 동작은 움직이기 전에 무슨 일이 일어날지 미리 보이는 애니메이션 원칙이다. IxDF는 호버 때 버튼이 움직여 누를 수 있음을 보이는 것을 그 대표 쓰임으로 든다." },
  ],
  prompts: {
    ko: "카드 목록의 카드에 호버 상태를 넣어 줘: 마우스를 올리면 바탕을 한 단계 어둡게 하고 커서는 pointer. 150ms 지연 뒤 부드럽게 바뀌게 하고, @media (hover: hover)일 때만 적용해 터치 기기에서 색이 남지 않게 해 줘. 같은 변화를 :focus-visible에도 윤곽과 함께 줘.",
    en: "Add a hover state to the cards: darken the background one step and use cursor: pointer, transitioning after a 150ms delay. Apply it only inside @media (hover: hover) so touch devices don't keep the color, and give :focus-visible an outline as well.",
    wrong: [
      { text: "마우스 올리면 뜨는 거 만들어 줘", slug: "hover-card", why: "미리보기 카드나 툴팁처럼 새 상자가 뜬다. 요소 자신의 모습만 바뀌면 '호버 상태(호버 효과)'라고 말한다." },
      { text: "호버하면 설명 보여 줘", slug: "tooltip", why: "툴팁이 나오는데, 휴대폰에는 호버가 없어 영영 못 본다(닐슨 노먼 그룹·MDN). 꼭 필요한 설명은 늘 보이게 둔다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS :hover. 터치 기기에서 색이 남지 않게 @media (hover: hover) 안에 둘 수 있다(이 사전의 설명).",
      "링크 스타일 순서는 :link → :visited → :hover → :active(MDN LVHA 순서) — 뒤에 쓴 규칙이 앞을 덮는다.",
    ],
    aria: ["호버는 ARIA로 알리지 않는다. 호버로만 보이는 내용이 있다면 초점으로도 보이게 하고 화면 낭독기가 읽을 수 있게 한다(이 사전의 설명)."],
    keyboard: ["키보드에는 호버가 없다. 같은 요소는 Tab 초점이 오면 초점 표시로 보인다."],
  },
  sources: [
    { title: "Material Design 3 — States: Applying states (Hover)", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
    { title: "Nielsen Norman Group — Button States: Communicate Interaction", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "MDN — :hover", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover" },
  ],
};

export default term;
