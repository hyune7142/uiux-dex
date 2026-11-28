import type { Term } from "../schema";

const term: Term = {
  slug: "loading-state",
  nameKo: "로딩 상태",
  nameEn: "Loading state (busy)",
  category: "components",
  subcategory: "states",
  aliases: ["로딩 상태", "작업 중 상태", "처리 중 상태", "로딩 버튼", "loading state", "busy state", "loading button", "aria-busy"],
  tagline: "누른 일이 끝날 때까지 '처리 중'임을 보이는 상태",
  summary:
    "누른 동작이 진행 중임을 그 컴포넌트에서 보여 주는 상태. 닐슨 노먼 그룹: 그 버튼의 동작이 수행되는 중임을 알리고, 시간이 걸리는 동작에 쓰며, 보통 기본 상태 모습에 버튼 이름 왼쪽으로 스피너를 더한다 — 끝나면 스피너가 체크 아이콘으로 바뀌어 성공을 보이기도 한다. 애플: 바로 끝나지 않는 동작에는 버튼 안에 활동 표시를 넣고, 이름도 'Checkout' → 'Checking out…'처럼 바꿀 수 있다. WAI-ARIA 1.2 aria-busy: 요소가 수정되는 중이라 보조 기술이 끝날 때까지 기다릴 수 있다.",
  usage: [
    "버튼 안에 표시해 따로 자리를 차지하지 않고 지연의 이유를 알린다(애플). 카본: 인라인 표시는 특정 선택·동작이 처리 중임을 보인다.",
    "카본: 앱이 불러오는 중·바쁨·멈춤·실패일 때 화면 낭독기가 사용자에게 알려야 한다. 글을 바꿀 때('저장하는 중…' → '저장했어요') role=\"status\"로 읽히게 한다(이 사전의 설명).",
    "MDN: aria-busy는 라이브 영역 밖에서도 — 위젯이나 피드에서 — 진행 중인 변화나 불러오기를 알릴 수 있다.",
    "애틀래시안 토큰 opacity.loading은 불러오기 스피너 아래에 놓인 내용에 쓴다.",
    "이 사전의 설명: 처리 중에 같은 버튼을 또 눌러 두 번 실행되지 않게 막는다. 다만 비활성처럼 흐리게 만들지는 않는다 — 닐슨 노먼 그룹은 기본 상태 모습을 쓴다고 한다.",
    "차트도 로딩(시각화를 보이기 전 데이터를 받는 중)과 오류(데이터를 못 받음) 상태를 글로 보인다(클라우드스케이프).",
  ],
  confusables: [
    { slug: "spinner", diff: "스피너는 '처리 중'을 보이는 도는 표시(모양)이고, 로딩 상태는 버튼·영역이 일하는 중인 상태와 그때의 규칙(글 바꾸기·aria-busy·다시 누르기 막기)이다. 로딩 상태 안에 스피너를 쓴다." },
    { slug: "skeleton", diff: "스켈레톤은 불러올 내용의 모양을 회색 틀로 먼저 보여 주는 화면이다. 로딩 상태는 누른 동작이 진행 중인 그 컴포넌트의 상태다." },
    { slug: "button", diff: "버튼은 컴포넌트이고, 로딩은 그 버튼이 눌린 뒤 일이 끝날 때까지 가지는 상태다." },
    { slug: "disabled-state", diff: "비활성은 조건이 채워지지 않아 쓸 수 없는 상태이고, 로딩은 이미 누른 일이 진행 중인 상태다. 닐슨 노먼 그룹: 로딩은 보통 기본 상태 모습에 스피너를 더한다." },
    { slug: "interaction-states", diff: "상호작용 상태는 상태 전체이고, 로딩은 닐슨 노먼 그룹이 다섯 기본 상태 밖에 더 드는 상태다." },
  ],
  prompts: {
    ko: "'저장' 버튼에 로딩 상태를 넣어 줘: 누르면 이름 왼쪽에 작은 스피너와 함께 '저장하는 중…'으로 바꾸고, 버튼에 aria-busy=\"true\"를 주고 끝날 때까지 다시 눌러도 실행되지 않게 해 줘. 끝나면 '저장했어요'를 role=\"status\"로 알리고 버튼을 원래대로 돌려 줘. 버튼 폭이 바뀌지 않게 해 줘.",
    en: "Add a loading state to the 'Save' button: on press show a small spinner left of the label and change it to 'Saving…', set aria-busy=\"true\", and ignore further presses until it finishes. Then announce 'Saved' via role=\"status\" and restore the button. Keep the button width stable.",
    wrong: [
      { text: "저장할 때 로딩 띄워 줘", slug: "spinner", why: "화면 가운데 큰 스피너나 전체 덮개가 나와 화면 전체를 막기 쉽다. 그 버튼만 처리 중이면 '버튼 로딩 상태'라고 말한다." },
      { text: "저장 중에는 버튼 비활성화해 줘", slug: "disabled-state", why: "흐린 비활성 버튼이 되어 왜 못 누르는지, 일이 진행 중인지 알 수 없다. '처리 중 표시 + 다시 누르기 막기'로 말한다." },
    ],
  },
  anatomy: {
    markup: ["<button aria-busy=\"true\"><span class=\"spinner\" aria-hidden=\"true\"></span>저장하는 중…</button> — 결과는 따로 둔 role=\"status\"로(이 사전의 설명)."],
    aria: [
      "aria-busy=\"true\": 요소가 수정되는 중이라 보조 기술이 끝날 때까지 기다릴 수 있다(WAI-ARIA 1.2). 끝나면 false로 되돌린다.",
      "스피너 그림은 aria-hidden, 진행 중이라는 뜻은 버튼 글('저장하는 중…')로 전한다(이 사전의 설명).",
    ],
    keyboard: ["초점은 버튼에 그대로 둔다. 처리 중 Enter·Space는 무시한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Button States: Communicate Interaction (Loading)", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "Apple HIG — Buttons (activity indicator)", url: "https://developer.apple.com/design/human-interface-guidelines/buttons" },
    { title: "W3C — WAI-ARIA 1.2: aria-busy", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-busy" },
    { title: "MDN — aria-busy", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy" },
    { title: "Carbon Design System — Loading", url: "https://carbondesignsystem.com/building-blocks/core/patterns/loading/" },
    { title: "Atlassian Design — Design tokens (opacity.loading)", url: "https://atlassian.design/foundations/tokens/design-tokens" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
  ],
};

export default term;
