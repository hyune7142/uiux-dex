import type { Term } from "../schema";

const term: Term = {
  slug: "kanban-board",
  nameKo: "칸반 보드",
  nameEn: "Kanban board",
  category: "components",
  subcategory: "content",
  aliases: ["칸반", "간판 보드", "작업 보드", "업무 보드", "할 일 보드", "트렐로 보드", "상태별 카드 보드", "kanban", "kanban board", "task board", "board view", "swimlane"],
  tagline: "일 카드를 '할 일 → 진행 중 → 완료' 열 사이로 옮기는 판",
  summary:
    "일 하나를 카드 한 장에 적고, '할 일 · 진행 중 · 완료' 같은 상태 열 사이로 카드를 옮겨 가며 일의 흐름을 보는 판. 애틀래시안은 칸반 보드를 일을 눈에 보이게 하고 진행 중인 일의 수를 제한(WIP 한도)해 흐름을 좋게 하는 도구로, 카드·열·WIP 한도로 막힌 곳을 바로 찾게 한다고 설명한다. 화면에서는 카드를 끌어 옮기는 것이 흔하지만, 끌기가 어려운 사람을 위해 같은 일을 하는 버튼(예: '진행 중으로 옮기기')을 함께 둬야 한다(WCAG 2.5.7).",
  usage: [
    "작업·이슈·채용 지원자처럼 정해진 단계를 거쳐 가는 일의 흐름을 팀이 함께 볼 때.",
    "열 제목에 카드 수(와 WIP 한도)를 붙여 막힌 단계가 보이게.",
    "끌기와 같은 일을 하는 '옮기기' 버튼·메뉴를 카드마다 두고, 옮긴 뒤에는 초점이 옮긴 카드를 따라가며 '진행 중으로 옮겼어요'를 알린다.",
  ],
  confusables: [
    { slug: "sortable-list", diff: "정렬 가능한 목록은 한 목록 안에서 순서만 바꾼다. 칸반 보드는 카드를 열과 열 사이로 옮겨 상태를 바꾼다(열 안의 순서도 바꿀 수 있다)." },
    { slug: "card", diff: "카드는 내용 한 덩이를 담은 판 한 장이다. 칸반 보드는 그 카드들을 상태 열에 나눠 올려 놓고 옮기는 판 전체다." },
    { slug: "data-table", diff: "데이터 표는 일을 줄로 늘어놓고 '상태' 열의 값으로 보여 준다. 칸반 보드는 상태마다 열을 만들어 카드가 어느 열에 있는지로 보여 준다." },
    { slug: "gantt-chart", diff: "간트 차트는 날짜 축 위에 작업 기간 막대를 그린다. 칸반 보드는 날짜 축 없이 상태 칸으로 카드를 옮긴다." },
  ],
  prompts: {
    ko: "프로젝트 화면에 칸반 보드를 만들어 줘. '할 일·진행 중·완료' 3열, 열 제목에 카드 수, 카드는 제목·담당자 아바타·마감일. 카드는 끌어서 옮기되, 카드마다 '◀ 앞 열로 / 뒤 열로 ▶' 버튼도 둬서 키보드로 옮기게, 옮기면 초점이 그 카드를 따라가고 role=\"status\"로 '진행 중으로 옮겼어요'.",
    en: "Build a kanban board for the project screen: three columns 'To do · In progress · Done' with card counts in the headers; cards show a title, assignee avatar and due date. Cards can be dragged, but also give each card '◀ Previous column / Next column ▶' buttons for keyboard users; after a move, keep focus on the moved card and announce 'Moved to In progress' via role=\"status\".",
    wrong: [
      { text: "할 일 목록을 드래그로 정렬하게 해 줘", slug: "sortable-list", why: "한 줄 목록의 순서 바꾸기가 나와 '진행 중·완료' 같은 상태 구분이 없다. 상태 열 사이로 옮기면 '칸반 보드'." },
      { text: "업무를 표로 관리하게 해 줘", slug: "data-table", why: "상태가 열 하나의 글자로 들어가 어느 단계에 일이 몰렸는지 한눈에 안 보인다." },
    ],
  },
  anatomy: {
    markup: ["보드 <section aria-label> > 열마다 제목(h3 + 카드 수) + <ul> > 카드 <li>(제목·담당·마감 + 옮기기 버튼).", "끌기는 HTML 끌어 놓기 또는 포인터 이벤트로 — 버튼이 같은 일을 할 수 있어야 한다."],
    aria: ["옮기기 버튼 이름에 카드와 목적지: \"'디자인 검토' 진행 중으로 옮기기\". 첫·끝 열에서는 그 방향 버튼을 숨기거나 aria-disabled.", "옮긴 결과는 role=\"status\"로 한 번 알린다."],
    keyboard: ["Tab으로 카드 안 옮기기 버튼에 닿아 Enter. 옮긴 뒤 초점은 새 열의 그 카드(같은 방향 버튼)에 남는다."],
  },
  sources: [
    { title: "Atlassian — Kanban boards", url: "https://www.atlassian.com/agile/kanban/boards" },
    { title: "WCAG 2.2 — Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
    { title: "Atlassian Design System — Pragmatic drag and drop", url: "https://atlassian.design/components/pragmatic-drag-and-drop/" },
  ],
};

export default term;
