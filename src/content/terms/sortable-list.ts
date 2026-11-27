import type { Term } from "../schema";

const term: Term = {
  slug: "sortable-list",
  nameKo: "정렬 가능한 목록",
  nameEn: "Sortable list (drag to reorder)",
  category: "components",
  subcategory: "input",
  aliases: ["순서 바꾸기 목록", "드래그 앤 드롭 목록", "끌어서 순서 바꾸기", "드래그 정렬", "재정렬 목록", "손잡이 끌기", "sortable list", "reorderable list", "drag and drop list", "drag to reorder", "drag handle", "끌기 상태", "dragged state"],
  tagline: "항목을 끌어서 순서를 직접 바꾸는 목록",
  summary:
    "항목 옆의 손잡이(⠿)를 끌어 위아래로 옮기며 순서를 직접 바꾸는 목록. 즐겨찾기·할 일 우선순위·사진 순서처럼 '내가 정한 순서'를 만든다. 끌기는 손이 불편하거나 키보드만 쓰는 사람이 못 하므로 '위로·아래로' 버튼이나 키보드 옮기기를 꼭 함께 준다(WCAG 2.5.7).",
  usage: [
    "우선순위·재생 목록·메뉴 순서처럼 사용자가 정하는 순서.",
    "이름순·날짜순처럼 규칙으로 정렬하면 되는 건 표의 정렬 버튼이 맞다.",
    "옮긴 뒤 '할 일 3을 2번째로 옮겼어요'처럼 결과를 알리고, 되돌릴 수 있으면 더 좋다.",
    "끌기 상태(머티리얼 3 Dragged): '사용자가 요소나 컴포넌트를 누르고 움직일 때 생긴다.' 사용자의 일을 흩뜨리지 않게 강조를 낮게 하고, 목록 항목·칩·카드는 높이(elevation)로도 나타낼 수 있으며, 한 화면에 하나만 생긴다.",
  ],
  confusables: [
    { slug: "data-table", diff: "데이터 표의 정렬은 이름순·날짜순처럼 규칙에 따라 줄을 한꺼번에 다시 늘어놓는다. 정렬 가능한 목록은 사람이 항목 하나씩 끌어 순서를 정한다." },
    { slug: "listbox", diff: "리스트박스는 보기 중 하나를 고르는 입력이다. 정렬 가능한 목록은 고르지 않고 순서를 바꾼다(APG에는 순서 바꾸기 버튼을 단 리스트박스 예제가 있다)." },
    { slug: "list", diff: "그냥 목록은 순서가 정해져 있다. 정렬 가능한 목록은 사람이 줄 순서를 바꾼다." },
    { slug: "kanban-board", diff: "칸반 보드는 카드를 상태 열 사이로 옮긴다. 정렬 가능한 목록은 한 목록 안에서 순서만 바꾼다." },
  ],
  prompts: {
    ko: "할 일 목록을 정렬 가능한 목록으로 만들어 줘. 줄마다 ⠿ 손잡이로 끌어서 옮기고, 끌기 없이도 되게 줄마다 '위로'·'아래로' 버튼(aria-label='할 일 이름 위로')을 둬. 옮기면 초점은 옮긴 항목을 따라가고 '3번째로 옮겼어요'를 role=\"status\"로 알려 줘. 맨 위에선 '위로'를 막아.",
    en: "Make the to-do list a sortable list: drag rows by a ⠿ handle, and without dragging use per-row 'Move up' / 'Move down' buttons (aria-label 'Move <task> up'). Focus follows the moved item and a role=\"status\" message says 'Moved to position 3'. Disable 'Move up' on the first row.",
    wrong: [
      { text: "할 일 드래그 앤 드롭 넣어 줘", why: "마우스로 끌어야만 되는 목록이 나와 키보드·화면 낭독기로는 순서를 못 바꾼다. '끌기 대안(위로·아래로 버튼)'까지 말한다." },
      { text: "할 일 정렬 기능 넣어 줘", slug: "data-table", why: "이름순·날짜순 정렬 버튼이 나온다. 내가 순서를 정하려면 '끌어서 순서 바꾸는 목록'." },
    ],
  },
  anatomy: {
    markup: ["<ol> 안의 <li>마다 손잡이(⠿) + 글 + 위로·아래로 버튼.", "끄는 중엔 들린 항목에 그림자, 놓일 자리에 선을 그린다."],
    aria: ["순서가 뜻이 있으니 <ol>. 버튼 이름에 항목 이름을 넣는다('우유 사기 위로').", "옮긴 결과(몇 번째로)를 role=\"status\"로 알린다."],
    keyboard: ["Tab: 줄의 위로·아래로 버튼. Enter/Space: 한 칸 옮기기(초점은 같은 항목의 같은 버튼에 남김)."],
  },
  sources: [
    { title: "WCAG 2.2 — Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements" },
    { title: "WAI-ARIA APG — Listboxes with Rearrangeable Options Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/examples/listbox-rearrangeable/" },
    { title: "Material Design 3 — States: Applying states (Dragged)", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
  ],
};

export default term;
