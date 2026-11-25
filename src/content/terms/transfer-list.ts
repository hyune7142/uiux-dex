import type { Term } from "../schema";

const term: Term = {
  slug: "transfer-list",
  nameKo: "이동 목록",
  nameEn: "Transfer list",
  category: "components",
  subcategory: "input",
  aliases: ["트랜스퍼", "트랜스퍼 리스트", "두 목록 이동", "좌우 목록 옮기기", "듀얼 리스트", "transfer", "transfer list", "dual list", "dual list selector", "pick list"],
  tagline: "왼쪽 목록에서 골라 오른쪽 목록으로 옮겨 담는 입력",
  summary:
    "'고를 수 있는 것' 목록과 '고른 것' 목록을 나란히 두고, 항목을 골라 가운데 화살표 버튼으로 이쪽저쪽 옮겨 담는 입력. 앤트 디자인은 '두 열 사이에서 옮기는 선택 상자 — 본질적으로 여러 개를 고르는 select이고, 항목 정보를 더 보여 줄 수 있으며 자리를 더 차지한다, 양쪽 열에서 하나 이상을 골라 방향 버튼 한 번으로 옮긴다'고 설명한다. 엘리먼트 플러스에도 Transfer가 있고, WAI-ARIA APG의 '순서를 바꿀 수 있는 리스트박스' 예제가 두 목록 사이를 추가·제거 버튼으로 옮기는 같은 구조다. 머티리얼 UI는 전용 부품 없이 조합으로 만드는 데모를 둔다.",
  usage: [
    "보기가 많고, 고른 것만 따로 모아 보며 다듬어야 할 때(보고서에 넣을 열 고르기, 권한을 줄 사람 고르기).",
    "보기가 몇 개뿐이면 체크박스 묶음, 자리가 좁으면 멀티 셀렉트가 낫다.",
    "옮길 수 없을 때(고른 항목 없음)는 버튼을 끄고, 끈 버튼에 있던 초점은 다른 곳으로 옮겨 준다.",
  ],
  confusables: [
    { slug: "multi-select", diff: "멀티 셀렉트는 한 목록에서 여러 개에 표시를 하고 접어 둔다. 이동 목록은 고른 것을 다른 목록으로 실제로 옮겨 두 목록을 늘 나란히 보여 준다." },
    { slug: "listbox", diff: "리스트박스는 목록 하나에서 고르는 입력이다. 이동 목록은 리스트박스 두 개 사이에 옮기기 버튼을 둔 묶음이다." },
  ],
  prompts: {
    ko: "보고서 설정에 '보일 열' 이동 목록을 만들어 줘. 왼쪽 '고를 수 있는 열', 오른쪽 '보일 열' 두 리스트박스(aria-multiselectable=\"true\"), 가운데 '추가 →'·'← 빼기' 버튼. 목록은 Tab 한 번에 멈추고 ↑/↓ 이동, Space로 고르기, 왼쪽에서 Enter면 추가, 오른쪽에서 Delete면 빼기. 고른 게 없으면 버튼은 꺼 두고, 옮긴 뒤 '2개를 추가했어요'를 알려 줘.",
    en: "Add a 'Visible columns' transfer list to report settings: two listboxes (aria-multiselectable=\"true\") — 'Available' on the left, 'Visible' on the right — with 'Add →' and '← Remove' buttons between. Each list is one Tab stop; ↑/↓ move, Space toggles selection, Enter in the left list adds, Delete in the right list removes. Disable the buttons when nothing is selected and announce 'Added 2 columns' after a move.",
    wrong: [
      { text: "보일 열 멀티 셀렉트 넣어 줘", slug: "multi-select", why: "접히는 목록이 나와 고른 열이 한눈에 안 보인다. 고른 것을 따로 모아 보려면 '이동 목록(트랜스퍼)'." },
      { text: "열 목록 두 개 만들어 줘", slug: "listbox", why: "목록만 두 개 나오고 옮기는 버튼·키가 빠진다. '이동 목록(추가·빼기 버튼)'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "리스트박스 두 개(이름: '고를 수 있는 것'·'고른 것') + 그 사이 '추가'·'빼기' 버튼. 각 목록 위에 개수.",
      "APG '순서를 바꿀 수 있는 리스트박스' 예제 2가 여러 개 골라 옮기는 구성이다.",
    ],
    aria: [
      "여러 개 고르는 목록에 aria-multiselectable=\"true\", 고른 줄은 aria-selected=\"true\", 고를 수 있지만 안 고른 줄은 aria-selected=\"false\"(APG 예제).",
      "목록마다 보이는 제목을 aria-labelledby로 이름 붙인다(머티리얼 UI 데모 안내).",
    ],
    keyboard: [
      "APG 예제와 이 사전의 체험에 모두 있는 키: ↑/↓ 이동, Space 고르기·풀기, Shift+↑/↓ 옮기며 고르기, Ctrl+A(맥 ⌘A) 모두 고르기(모두 골랐으면 풀기), '고를 수 있는' 목록에서 Enter = 추가, '고른' 목록에서 Delete = 빼기.",
      "APG 예제에만 있는 키: Ctrl+Shift+Home/End — 지금 줄부터 처음·끝까지 고르기. 이 사전의 체험은 옮긴 뒤 초점을 원래 목록에 둔다.",
    ],
  },
  sources: [
    { title: "Ant Design — Transfer", url: "https://ant.design/components/transfer" },
    { title: "Element Plus — Transfer", url: "https://element-plus.org/en-US/component/transfer.html" },
    { title: "WAI-ARIA APG — Listboxes with Rearrangeable Options Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/" },
    { title: "Material UI — Transfer list", url: "https://mui.com/material-ui/react-transfer-list/" },
  ],
};

export default term;
