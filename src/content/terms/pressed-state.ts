import type { Term } from "../schema";

const term: Term = {
  slug: "pressed-state",
  nameKo: "눌림 상태",
  nameEn: "Pressed state (:active)",
  category: "components",
  subcategory: "states",
  aliases: ["눌림", "누름 상태", "누르는 중", "클릭 효과", "탭 피드백", "pressed state", "press state", "active state", ":active", "ripple"],
  tagline: "누르는 순간 잠깐 보이는 '눌렸다'는 반응",
  summary:
    "탭·클릭하는 순간 보이는 반응. 머티리얼 3: '눌림 상태는 커서·키보드·음성 입력으로 사용자가 시작한 탭이나 클릭을 알린다' — 물결(ripple) 막이 눌림을 나타낸다. 닐슨 노먼 그룹은 시스템이 누름을 받았다는 피드백으로, 100–150ms 안에 보여야 하고 늦으면 사용자가 여러 번 눌러 문제가 생길 수 있다고 쓴다. CSS에서는 :active — MDN: 사용자가 활성화하는 중인 요소(버튼 등)를 나타내며, 마우스라면 보통 주 버튼을 누르는 순간 시작된다.",
  usage: [
    "모든 누를 수 있는 컴포넌트에 둔다. 애플 HIG: 직접 만든 버튼에는 언제나 눌림 상태를 넣는다 — 없으면 버튼이 반응하지 않는 것처럼 느껴져 입력을 받았는지 의심하게 된다.",
    "보통 아주 살짝 색을 바꾸거나 아주 짧고 작은 움직임으로 보인다(닐슨 노먼 그룹). 머티리얼 3는 강조가 높아야 한다고 하고, 버튼·카드는 높이(elevation)로도 나타낼 수 있다고 쓴다.",
    "잠깐 생겼다 사라지는 반응이다. 눌린 채 남아 '켜짐'을 뜻하는 토글 버튼(aria-pressed)과 다르다 — WAI-ARIA 1.2: aria-pressed는 '토글 버튼의 현재 눌림 상태'.",
    "영어 'active state'는 '활성(사용 가능) 상태'로 오해되기 쉽다. 사용 가능은 기본(enabled) 상태, :active는 눌리는 중이다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "상호작용 상태는 상태 전체이고, 눌림 상태는 그중 누르는 순간의 반응이다." },
    { slug: "toggle-button-group", diff: "토글 버튼은 누른 뒤에도 눌린 모습으로 남아 켜짐을 뜻한다(aria-pressed=\"true\"). 눌림 상태(:active)는 누르는 동안만 잠깐 보인다." },
    { slug: "hover-state", diff: "호버는 포인터를 올리기만 한 상태이고, 눌림은 실제로 누르는 순간이다. 머티리얼 3는 둘이 겹칠 수 있다고 쓴다." },
    { slug: "selected-state", diff: "선택됨은 고른 뒤 남는 상태이고, 눌림은 누르는 순간의 반응이다. 닐슨 노먼 그룹: 체크박스·라디오의 선택 상태는 버튼의 눌림 상태와 같지 않다." },
    { slug: "squash-and-stretch", diff: "스쿼시 앤 스트레치는 누르는 순간을 살짝 납작해졌다 펴지게 보이는 애니메이션 원칙이다. 눌림 상태를 보이는 방법 하나다(이 사전의 설명). IxDF는 결제 버튼을 '누르고 싶게' 만드는 쓰임을 든다." },
  ],
  prompts: {
    ko: "버튼에 눌림 상태를 넣어 줘: :active일 때 바탕을 두 단계 어둡게 하고 0.98배로 살짝 줄여 100ms 안에 바로 보이게. 마우스·터치·키보드(Space·Enter) 모두에서 보이게 하고, 움직임 줄이기 설정이면 크기 변화는 빼 줘.",
    en: "Add a pressed state to buttons: on :active darken the background two steps and scale to 0.98, showing within 100ms. Make it visible for mouse, touch and keyboard (Space/Enter), and drop the scale change under prefers-reduced-motion.",
    wrong: [
      { text: "누르면 눌린 상태로 바꿔 줘", slug: "toggle-button-group", why: "눌린 채 남는 토글 버튼(aria-pressed)이 나와 켜고 끄는 버튼처럼 보인다. 잠깐 반응이면 '눌림 피드백(:active)'이라고 말한다." },
      { text: "active 상태 만들어 줘", why: "'활성(사용 가능)' 상태로 알아들어 비활성의 반대 모습만 만들기 쉽다. 누르는 순간이면 '눌림 상태(:active)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS :active. 머티리얼 3의 물결(ripple)은 컴포넌트 전체나 그 안 요소, 또는 일부 위의 원 모양으로 덮는 막이다.",
    ],
    aria: ["잠깐의 눌림은 ARIA로 알리지 않는다. 눌린 채 남는 토글이면 aria-pressed를 쓴다(그건 토글 버튼)."],
    keyboard: ["버튼은 Enter·Space로 누른다. 눌림 모습이 마우스에서만 보이지 않게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Material Design 3 — States: Applying states (Pressed)", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
    { title: "Nielsen Norman Group — Button States: Communicate Interaction", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "MDN — :active", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:active" },
    { title: "Apple HIG — Buttons", url: "https://developer.apple.com/design/human-interface-guidelines/buttons" },
    { title: "W3C — WAI-ARIA 1.2: aria-pressed", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-pressed" },
  ],
};

export default term;
