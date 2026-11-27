import type { Term } from "../schema";

const term: Term = {
  slug: "disabled-state",
  nameKo: "비활성 상태",
  nameEn: "Disabled state",
  category: "components",
  subcategory: "states",
  aliases: ["비활성", "비활성화", "사용 불가", "회색 버튼", "누를 수 없는 버튼", "disabled", "disabled state", "disabled button", "aria-disabled", ":disabled", "unavailable state"],
  tagline: "지금은 조작할 수 없음을 알리는 흐린 모습",
  summary:
    "컴포넌트가 지금 동작하지 않음을 알리는 상태. 머티리얼 3: '비활성 상태는 컴포넌트나 요소가 상호작용할 수 없음을 알린다' — 색 변화와 낮아진 높이로 보이고, 초점·끌기·누름을 받지 않는다. 카본: 권한·의존 관계·선행 조건이 채워지지 않았을 때 상호작용을 막는다. WAI-ARIA 1.2 aria-disabled: '보이지만 비활성이라 편집하거나 조작할 수 없다.' 구현은 두 가지다 — HTML disabled는 탭 순서에서 빠지고, aria-disabled=\"true\"는 탭 순서에 남지만 실행은 앱이 막아야 한다(USWDS).",
  kinds: {
    parent: "비활성 상태",
    children: [
      { name: "disabled 속성", note: "초점을 받지 않고 탭 순서에서 빠진다. 폼과 함께 제출되지 않는다(MDN)." },
      { name: "aria-disabled=\"true\"", note: "탭 순서에 남아 화면 낭독기가 찾을 수 있다. 마우스·키보드 실행은 앱이 직접 막아야 한다(USWDS)." },
      { name: "숨김 (카본 Hidden)", note: "아예 보이지 않아 사용자는 그 선택지가 있는지 모른다(카본의 비활성 변형 하나)." },
    ],
  },
  table: {
    head: ["출처", "초점·낭독", "대비", "모습"],
    rows: [
      ["머티리얼 3", "초점을 받지 않는다", "대비 요건을 지키지 않아도 된다", "색 변화 + 낮아진 높이"],
      ["카본", "기본 비활성은 화면 낭독기가 읽지 않는다", "—", "컴포넌트 50%·글자 25% 불투명도, 호버 없음, not-allowed 커서"],
      ["닐슨 노먼 그룹", "aria-disabled로 Tab 초점은 받게", "낮아도 되지만 읽을 수는 있게", "회색·채도 낮춤, 대비 낮춤"],
      ["USWDS", "disabled는 탭 순서에서 빠지고 aria-disabled는 남는다", "—", "aria-disabled를 disabled와 같게 꾸민다"],
      ["W3C APG", "주변으로 짐작되면 disabled, 메뉴 안 항목은 초점을 받게(aria-disabled)", "—", "—"],
    ],
  },
  usage: [
    "카본: 의존 관계나 선행 조건 때문에 잠깐 쓸 수 없을 때(사용자의 행동·미행동으로 생기는 일시 상태). 조건이 풀리면 다시 기본 상태로 돌아오고, 그동안 화면에서 사라지지 않게 한다.",
    "왜 못 쓰는지, 어떻게 하면 쓸 수 있는지 설명한다(USWDS). 여러 항목·주 동작에 영향을 주면 그 위에 경고 알림을 둘 수 있다(카본).",
    "사용자가 내용을 읽어야 하면 비활성이 아니라 읽기 전용을 쓴다(카본).",
    "머티리얼 3: 플로팅 버튼의 동작을 쓸 수 없으면 비활성으로 두지 말고 아예 보이지 않게 한다.",
    "초점 의견이 출처마다 다르다(위 표). 이 사전의 설명: 이유를 읽혀야 하면 aria-disabled로 초점을 남기고, 메뉴처럼 화살표로 훑는 묶음 안의 항목도 초점을 받게 한다(APG).",
  ],
  confusables: [
    { slug: "interaction-states", diff: "상호작용 상태는 상태 전체이고, 비활성은 그중 '지금은 못 쓴다'를 알리는 상태다. 머티리얼 3: 비활성은 화면에 여러 개 있어도 된다." },
    { slug: "read-only-state", diff: "읽기 전용은 내용을 바꿀 수만 없고 초점·선택·복사·제출이 된다(MDN, WAI-ARIA 1.2: 'not editable, but is otherwise operable'). 비활성은 초점도 받지 않고 제출되지 않는다." },
    { slug: "loading-state", diff: "로딩 상태는 눌린 일이 진행 중이라 잠깐 기다리게 하는 상태이고, 비활성은 조건이 채워지지 않아 쓸 수 없는 상태다. 로딩은 보통 기본 모습에 스피너를 더한다(닐슨 노먼 그룹)." },
    { slug: "button", diff: "버튼은 컴포넌트이고 비활성은 그 버튼이 가질 수 있는 상태 하나다. 비활성 버튼은 이유를 알리고, 탭 순서에 남길지(aria-disabled) 정한다." },
  ],
  prompts: {
    ko: "약관에 동의하기 전까지 '가입하기' 버튼을 aria-disabled=\"true\"로 비활성처럼 보이게 해 줘(회색·not-allowed 커서). 탭 순서에는 남기고, 눌러도 제출하지 말고 '약관에 동의하면 가입할 수 있어요'를 버튼 옆에 보여 줘(aria-describedby로 연결).",
    en: "Until the terms are accepted, make the 'Sign up' button look disabled using aria-disabled=\"true\" (gray, not-allowed cursor). Keep it in the tab order, block submission on click and keypress, and show 'Accept the terms to sign up' next to it, linked with aria-describedby.",
    wrong: [
      { text: "버튼 못 누르게 막아 줘", why: "disabled만 붙여 회색이 되고 탭 순서에서도 빠져, 왜 못 누르는지 아무도 모른다. 이유를 알릴지, 초점을 남길지(aria-disabled) 함께 말한다." },
      { text: "수정 못 하게 입력칸 비활성으로 해 줘", slug: "read-only-state", why: "disabled 입력칸은 초점·복사가 안 되고 폼과 함께 제출되지도 않는다(MDN). 보여 주기만 하고 바꾸지 못하게 하려면 '읽기 전용(readonly)'." },
    ],
  },
  anatomy: {
    markup: [
      "<button disabled> — 탭 순서에서 빠지고 눌리지 않는다. 묶음 전체는 <fieldset disabled>.",
      "<button aria-disabled=\"true\"> — 탭 순서에 남는다. click·keydown에서 실행을 직접 막는다(USWDS).",
    ],
    aria: [
      "aria-disabled: '보이지만 비활성이라 편집·조작할 수 없다'(WAI-ARIA 1.2). 화면 낭독기도 비활성임을 알 수 있다(이 사전의 설명).",
      "못 쓰는 이유는 aria-describedby로 이어 둔다(이 사전의 설명).",
    ],
    keyboard: ["disabled는 Tab이 건너뛴다. aria-disabled는 Tab이 멈추지만 Enter·Space로 실행되지 않아야 한다."],
  },
  sources: [
    { title: "Material Design 3 — States: Applying states (Disabled)", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
    { title: "Carbon Design System — Disabled states", url: "https://carbondesignsystem.com/building-blocks/core/patterns/disabled-states/" },
    { title: "Nielsen Norman Group — Button States: Communicate Interaction", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "U.S. Web Design System — Button", url: "https://designsystem.digital.gov/components/button/" },
    { title: "W3C APG — Keyboard Interface: Focusability of disabled controls", url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#focusabilityofdisabledcontrols" },
    { title: "W3C — WAI-ARIA 1.2: aria-disabled", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-disabled" },
    { title: "MDN — HTML attribute: disabled", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled" },
  ],
};

export default term;
