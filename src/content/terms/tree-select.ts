import type { Term } from "../schema";

const term: Term = {
  slug: "tree-select",
  nameKo: "트리 선택",
  nameEn: "Tree select",
  category: "components",
  subcategory: "input",
  aliases: ["트리 셀렉트", "트리 드롭다운", "계층 선택", "폴더 선택 드롭다운", "조직도 선택", "tree select", "treeselect", "tree dropdown", "hierarchical select"],
  tagline: "펼친 목록이 나무 구조인 드롭다운",
  summary:
    "드롭다운처럼 버튼을 누르면 목록이 펼쳐지는데, 그 목록이 접고 펴는 나무(트리 뷰)여서 폴더·조직처럼 층이 있는 값 중 하나를 고르는 입력. 앤트 디자인은 'Select와 비슷하지만 값이 나무 구조로 주어진다 — 회사 조직, 폴더 구조처럼 계층으로 정의된 데이터에 맞다'고, 엘리먼트 플러스는 '트리와 셀렉트의 기능을 합친 드롭다운 트리 선택기'라고 설명한다. WAI-ARIA APG 콤보박스 패턴도 펼치는 판으로 목록 상자뿐 아니라 트리를 허용한다.",
  usage: [
    "저장할 폴더, 소속 부서처럼 층이 있는 데이터에서 하나를 고를 때. 끝 항목만 고를지 아무 층이나 고를지는 설정이다 — 엘리먼트 플러스는 기본이 끝 항목만이고 check-strictly를 켜면 아무 층이나 고른다(이 사전의 체험은 아무 층이나).",
    "늘 펼쳐 두고 탐색하는 용도면 트리 뷰 자체를 화면에 둔다. 트리 선택은 고른 뒤 접힌다.",
    "단계가 일정해 층마다 목록을 옆으로 펼쳐 가며 고르는 게 편한 데이터(주소)는 단계식 선택이 맞다.",
  ],
  confusables: [
    { slug: "tree-view", diff: "트리 뷰는 화면에 늘 펼쳐 두고 다니는 나무 목록이다. 트리 선택은 그 나무를 버튼 뒤에 접어 두었다가 하나를 골라 값으로 넣고 닫힌다." },
    { slug: "cascader", diff: "단계식 선택은 단계마다 목록 칸이 옆으로 늘어난다. 트리 선택은 한 목록 안에서 들여쓰기로 층을 펼친다. 중간 층을 값으로 고를 수 있는지는 둘 다 설정에 달렸다(엘리먼트 플러스 check-strictly, 앤트 Cascader changeOnSelect)." },
  ],
  prompts: {
    ko: "문서 저장 창에 '저장할 폴더' 트리 선택을 만들어 줘. 버튼(aria-haspopup=\"tree\", aria-expanded)을 누르면 아래에 role=\"tree\" 목록이 열리고 지금 폴더에 초점. ↑/↓ 이동, → 펼치기·첫 하위, ← 접기·상위, Enter로 그 폴더를 고르면 버튼에 '문서 / 업무'처럼 경로를 넣고 닫아. Esc는 목록만 닫고 버튼으로 초점.",
    en: "Add a 'Save to folder' tree select to the save dialog: a button (aria-haspopup=\"tree\", aria-expanded) opens a role=\"tree\" list below, focusing the current folder. ↑/↓ move, → expands or goes to the first child, ← collapses or goes to the parent, Enter picks that folder, shows its path like 'Documents / Work' on the button and closes. Esc only closes the list and returns focus to the button.",
    wrong: [
      { text: "폴더 트리 뷰 넣어 줘", slug: "tree-view", why: "화면에 늘 펼쳐진 나무가 나와 자리를 차지한다. 골라서 값으로 넣고 접히려면 '트리 선택'." },
      { text: "폴더 고르는 드롭다운 넣어 줘", slug: "dropdown", why: "층 없이 한 줄 목록이 나와 하위 폴더 이름이 겹치면 구분이 안 된다. 층을 펼쳐 고르면 '트리 선택'." },
    ],
  },
  anatomy: {
    markup: [
      "여는 버튼(고른 경로를 보여 줌) + 펼침 판 안의 트리(<ul role=\"tree\">, 항목 role=\"treeitem\", 하위 role=\"group\").",
      "APG 콤보박스 패턴: 펼치는 판은 listbox·grid·tree·dialog 중 하나일 수 있다.",
    ],
    aria: [
      "판이 트리면 여는 요소에 aria-haspopup=\"tree\"(APG 콤보박스). 열림은 aria-expanded.",
      "폴더 항목에 aria-expanded, 고른 항목에 aria-selected(APG 트리 뷰).",
    ],
    keyboard: [
      "트리 안: ↑/↓ 보이는 줄 사이, → 펼치기 → 첫 자식, ← 접기 → 부모, Home/End 처음·끝(APG 트리 뷰).",
      "이 사전의 체험: Enter로 고르고 닫음, Esc는 판만 닫고 버튼으로 초점.",
    ],
  },
  sources: [
    { title: "Ant Design — TreeSelect", url: "https://ant.design/components/tree-select" },
    { title: "Element Plus — TreeSelect", url: "https://element-plus.org/en-US/component/tree-select.html" },
    { title: "WAI-ARIA APG — Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    { title: "WAI-ARIA APG — Tree View Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/" },
  ],
};

export default term;
