import type { Term } from "../schema";

const term: Term = {
  slug: "tree-grid",
  nameKo: "트리 표",
  nameEn: "Treegrid",
  category: "components",
  subcategory: "content",
  aliases: ["트리 표", "트리 그리드", "트리그리드", "계층 표", "펼치는 표", "개요 보기", "treegrid", "tree grid", "tree table", "table tree", "outline view"],
  tagline: "줄을 펼치고 접어 하위 줄을 보이는 여러 칸짜리 표",
  summary:
    "표처럼 칸(열)이 여러 개인데, 줄 안에 하위 줄이 있어 펼치고 접는다. APG는 '편집하거나 조작할 수 있는 표 형태의 정보로 이뤄진 계층 데이터 그리드'라 정의하고, 어느 줄이든 하위 줄을 가질 수 있고 하위 줄이 있는 줄은 펼치고 접을 수 있다고 한다. 애틀래시안은 Table tree('중첩된 계층 정보를 보이는 펼치는 표'), 애플 HIG는 Outline view(줄과 열로 된 목록에 계층 데이터를 보이고, 부모의 펼침 삼각형으로 자식을 드러냄)로 부른다. 트리 뷰와 달리 이름 말고도 크기·종류 같은 칸이 옆에 붙고, 줄과 칸 모두에 초점이 간다(APG).",
  usage: [
    "파일 목록처럼 계층이 있으면서 크기·종류 같은 속성 칸을 나란히 보여야 할 때(애플 HIG의 예: Finder).",
    "계층이 없는 자료면 트리 표 대신 그냥 표를 쓴다(애플 HIG).",
    "계층(들여쓰기·펼침 표시)은 첫 칸에만 두고, 나머지 칸에는 그 줄의 속성을 둔다(애플 HIG).",
    "여러 칸이면 열 제목을 꼭 둔다(애플 HIG). 표의 이름은 aria-label이나 보이는 제목의 aria-labelledby로(APG).",
  ],
  confusables: [
    { slug: "tree-view", diff: "트리 뷰는 이름 한 줄씩만 있는 목록(role=\"tree\")이고 ←가 부모로 올라간다. 트리 표는 칸이 여러 개인 표(role=\"treegrid\")이고, APG 규칙상 닫힌 줄에서 ←를 눌러도 초점이 움직이지 않으며 →로 줄 안의 칸으로 들어간다." },
    { slug: "data-table", diff: "데이터 표는 줄이 모두 같은 층이다. 트리 표는 줄 안에 하위 줄이 있어 펼치고 접는다. 애플 HIG는 계층이 없으면 표를 쓰라고 한다." },
  ],
  prompts: {
    ko: "프로젝트 파일을 트리 표로 보여 줘. 칸은 이름·종류·크기, 폴더 줄은 펼치고 접혀. WAI-ARIA APG 트리 그리드 패턴대로 role=\"treegrid\"에 aria-label, 줄은 role=\"row\"에 aria-level·aria-posinset·aria-setsize, 폴더 줄에만 aria-expanded. 표 전체는 Tab 한 번, ↑/↓ 줄 이동, → 펼치기·칸으로, ← 접기·줄로, Home/End.",
    en: "Show project files in a treegrid with Name, Kind and Size columns, where folder rows expand and collapse. Follow the WAI-ARIA APG treegrid pattern: role=\"treegrid\" with aria-label, rows with role=\"row\", aria-level, aria-posinset and aria-setsize, aria-expanded on folder rows only. One Tab stop for the grid, ↑/↓ between rows, → expands or enters cells, ← collapses or returns to the row, Home/End.",
    wrong: [
      { text: "폴더 트리 만들어 줘", slug: "tree-view", why: "이름만 있는 나무 목록이 나와 크기·종류 칸이 없다. 칸이 여러 개면 '트리 표(treegrid)'." },
      { text: "펼쳐지는 줄이 있는 표 만들어 줘", slug: "data-table", why: "줄 아래 상세 내용이 열리는 표(펼침 줄)가 나올 수 있다. 같은 칸을 가진 하위 줄이 층층이 있으면 '트리 표'." },
    ],
  },
  anatomy: {
    markup: [
      "<table role=\"treegrid\" aria-label> 안에 <tr role=\"row\">, 칸은 gridcell(제목 칸은 columnheader·rowheader) (APG).",
      "첫 칸에 들여쓰기와 ▸/▾(aria-hidden)로 층을 보인다.",
    ],
    aria: [
      "하위 줄이 있는 줄(부모 줄)에만 aria-expanded — 펼치면 true, 접으면 false. 하위 줄이 없는 줄에는 붙이지 않는다(부모 줄로 잘못 읽히므로) (APG).",
      "APG 예제는 줄에 aria-level(맨 위 1)·aria-setsize·aria-posinset으로 층과 순서를 알린다.",
      "줄의 일부만 DOM에 있으면 aria-rowcount로 전체 줄 수를 알린다(APG).",
    ],
    keyboard: [
      "→: 닫힌 줄이면 펼치고, 열린 줄이나 하위 줄 없는 줄이면 첫 칸으로, 칸이면 오른쪽 칸으로(맨 오른쪽이면 그대로) (APG).",
      "←: 열린 줄이면 접고, 닫힌 줄·하위 줄 없는 줄이면 그대로, 첫 칸이면 줄로, 다른 칸이면 왼쪽 칸으로 (APG).",
      "↑/↓: 줄이면 한 줄, 칸이면 같은 열의 한 칸. Home/End: 줄이면 첫·끝 줄, 칸이면 그 줄의 첫·끝 칸. Ctrl+Home/End: 첫·끝 줄(칸이면 같은 열) (APG).",
      "APG에는 Page Up/Down(작성자가 정한 줄 수만큼)과 고르기 키(Shift+Space 등)도 있다 — 이 사전의 체험에는 넣지 않았다.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Treegrid Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/" },
    { title: "WAI-ARIA APG — Treegrid Email Inbox Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/examples/treegrid-1/" },
    { title: "Atlassian Design System — Table tree", url: "https://atlassian.design/components/table-tree/examples" },
    { title: "Apple Human Interface Guidelines — Outline views", url: "https://developer.apple.com/design/human-interface-guidelines/outline-views" },
  ],
};

export default term;
