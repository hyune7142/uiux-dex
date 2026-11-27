import type { Term } from "../schema";

const term: Term = {
  slug: "interaction-states",
  nameKo: "상호작용 상태",
  nameEn: "Interaction states",
  category: "components",
  subcategory: "states",
  aliases: ["인터랙션 상태", "컴포넌트 상태", "버튼 상태", "UI 상태", "기본 상태", "interaction states", "component states", "button states", "UI states", "enabled state", "default state"],
  tagline: "기본·호버·초점·눌림·비활성처럼 조작에 따라 바뀌는 모습",
  summary:
    "컴포넌트가 지금 조작과 어떤 관계에 있는지 보여 주는 모습. 머티리얼 3는 '상태는 컴포넌트나 UI 요소의 상호작용 상태를 보여 준다(States show the interaction status of a component or UI element)'고 정의하고 기본(Enabled)·비활성·호버·초점·눌림·끌기 여섯 가지를 둔다. 닐슨 노먼 그룹은 버튼에 가장 흔한 상태로 기본(enabled)·비활성·호버·초점·눌림 다섯을, 그 밖에 로딩·선택을 든다. 상태는 겹칠 수 있다 — 고른 칩 위에 마우스를 올리면 선택과 호버가 함께다(머티리얼 3).",
  table: {
    head: ["상태", "머티리얼 3", "닐슨 노먼 그룹 (버튼)", "USWDS (버튼)", "애플 visionOS (버튼)"],
    rows: [
      ["기본", "Enabled", "Enabled (default라고도 함)", "Default", "Idle"],
      ["호버", "Hover", "Hover", "Hover", "Hover"],
      ["초점", "Focused", "Focus", "Focus", "—"],
      ["눌림", "Pressed", "Pressed", "Active", "—"],
      ["비활성", "Disabled", "Disabled", "Disabled · aria-disabled", "Unavailable"],
      ["선택", "— (다른 상태와 겹침)", "Selected (버튼 상태는 아님)", "—", "Selected"],
      ["로딩", "—", "Loading", "—", "—"],
      ["끌기", "Dragged", "—", "—", "—"],
    ],
  },
  usage: [
    "상태마다 모습을 정해 두고 모든 컴포넌트에 똑같이 적용한다 — 머티리얼 3: 'Apply states consistently across components'.",
    "호버·초점·눌림은 한 화면에 하나씩만 생긴다(머티리얼 3: 'There can only be one hover state at a time in a layout'). 비활성은 여러 개가 있어도 된다.",
    "기본 상태(enabled)는 '누를 수 있다'는 평소 모습이다. 닐슨 노먼 그룹은 'default state'라고도 부른다고 쓴다.",
    "버튼 스타일(주·보조·3차)과 다르다: 한 버튼의 스타일은 하나지만 상태는 사용자의 조작이나 시스템 상황에 따라 바뀐다(닐슨 노먼 그룹).",
    "상태별 색 값(어둡게 몇 단계, 상태 레이어 몇 %)은 '상호작용 상태 색'에서 다룬다.",
  ],
  confusables: [
    { slug: "interaction-state-color", diff: "상호작용 상태 색은 상태마다 색을 얼마나 바꿀지(어둡게 한 단계, 상태 레이어 +8% 등) 정하는 색 규칙이다. 상호작용 상태는 상태의 종류와 뜻·동작·접근성(초점을 받는지, 무엇으로 알리는지)이다." },
    { slug: "hover-state", diff: "호버 상태는 상호작용 상태 가운데 하나 — 마우스 포인터를 올렸을 때의 모습이다." },
    { slug: "pressed-state", diff: "눌림 상태는 상호작용 상태 가운데 하나 — 누르는 순간 잠깐 보이는 반응이다." },
    { slug: "disabled-state", diff: "비활성 상태는 상호작용 상태 가운데 하나 — 지금은 조작할 수 없음을 알리는 모습이다." },
    { slug: "selected-state", diff: "선택됨 상태는 조작이 끝난 뒤에도 남는 고름·체크 표시다. 닐슨 노먼 그룹은 버튼 상태가 아니라고 따로 다룬다." },
    { slug: "loading-state", diff: "로딩 상태는 눌린 뒤 일이 끝날 때까지 '처리 중'임을 보이는 상태다. 닐슨 노먼 그룹은 다섯 기본 상태 밖의 추가 상태로 든다." },
  ],
  prompts: {
    ko: "버튼 컴포넌트의 상태를 모두 정의해 줘: 기본, 호버(:hover), 초점(:focus-visible 윤곽), 눌림(:active), 비활성(disabled), 로딩(aria-busy + 스피너 + '저장하는 중…'). 상태가 겹칠 때(선택 + 호버)도 보이게 하고, 모든 버튼에 같은 규칙을 써 줘.",
    en: "Define every state of the button component: enabled, hover (:hover), focus (:focus-visible ring), pressed (:active), disabled, and loading (aria-busy + spinner + 'Saving…'). Make combined states (selected + hover) visible too, and apply the same rules to every button.",
    wrong: [
      { text: "버튼 스타일 정리해 줘", slug: "button", why: "주·보조·3차 같은 버튼 스타일(강조 정도)이 나온다. 호버·눌림·비활성처럼 조작에 따른 모습이면 '버튼 상태'라고 말한다(닐슨 노먼 그룹은 둘을 구분한다)." },
      { text: "상태 색 바꿔 줘", slug: "semantic-color", why: "성공·오류·경고 같은 결과의 뜻을 알리는 색(시맨틱 색)으로 알아듣기 쉽다. 조작에 따른 변화면 '호버·눌림 상태'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: :hover(호버), :focus-visible(초점), :active(눌림), :disabled(비활성), :read-only(읽기 전용), :checked(체크), :visited(방문한 링크) — MDN 의사 클래스.",
      "속성으로 나타내는 상태: disabled·aria-disabled, aria-pressed, aria-selected, aria-checked, aria-busy(이 사전의 설명).",
    ],
    aria: ["호버·눌림은 눈에 보이는 반응이라 ARIA로 알리지 않는다. 비활성·선택·체크·눌린 토글·작업 중은 속성(disabled·aria-*)으로 화면 낭독기에도 알린다(이 사전의 설명)."],
    keyboard: ["키보드로는 호버가 생기지 않는다 — 초점 상태가 그 자리를 맡는다. 머티리얼 3: 초점 상태는 Tab 키(또는 같은 구실의 키)로 시작된다."],
  },
  sources: [
    { title: "Material Design 3 — States: Overview", url: "https://m3.material.io/foundations/interaction/states/overview" },
    { title: "Material Design 3 — States: Applying states", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
    { title: "Nielsen Norman Group — Button States: Communicate Interaction", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "U.S. Web Design System — Button", url: "https://designsystem.digital.gov/components/button/" },
    { title: "Apple HIG — Buttons (visionOS)", url: "https://developer.apple.com/design/human-interface-guidelines/buttons" },
  ],
};

export default term;
