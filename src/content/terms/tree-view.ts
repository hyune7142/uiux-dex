import type { Term } from "../schema";

const term: Term = {
  slug: "tree-view",
  nameKo: "트리 뷰",
  nameEn: "Tree view",
  category: "components",
  subcategory: "content",
  aliases: ["트리", "트리뷰", "트리 구조", "폴더 트리", "파일 트리", "계층 목록", "나무 구조 목록", "tree", "tree view", "treeview", "file tree", "folder tree"],
  tagline: "폴더처럼 펼치고 접으며 내려가는 여러 층의 목록",
  summary:
    "항목 안에 하위 항목이 들어 있어 ▸를 눌러 펼치고 접으며 내려가는 여러 층의 목록. 파일 탐색기의 폴더 목록이 대표다. WAI-ARIA APG의 트리 뷰 패턴은 키보드 규칙을 정해 둔다 — ↑/↓는 보이는 줄 사이를 오가고, →는 닫힌 폴더를 열거나 열린 폴더의 첫 자식으로, ←는 열린 폴더를 닫거나 부모로 올라가며, Home/End는 처음·끝, Enter는 그 항목을 실행한다. 트리 전체가 Tab 한 번에 멈추고(로빙 tabindex) 안에서는 화살표로 다닌다는 점이 접었다 펴는 버튼을 늘어놓은 아코디언과 다르다.",
  usage: [
    "파일·폴더, 조직도, 분류가 여러 단계로 깊은 메뉴처럼 층이 셋 이상인 자료.",
    "층이 하나뿐이면 그냥 목록, 둘뿐이고 내용이 길면 아코디언이 더 쉽다.",
    "'고르기'(선택)와 '초점'이 다르면 모양도 다르게 — 고른 줄은 바탕색, 초점은 윤곽선.",
  ],
  confusables: [
    { slug: "tree-select", diff: "트리 선택은 이 나무를 버튼 뒤에 접어 두었다가 하나를 골라 값으로 넣고 닫힌다. 트리 뷰는 화면에 늘 펼쳐 두고 다닌다." },
    { slug: "accordion", diff: "아코디언은 제목 버튼을 눌러 아래 내용(글·폼)을 펼치고, Tab으로 제목마다 멈춘다. 트리 뷰는 항목 안에 같은 모양 항목이 층층이 있고, 트리 전체에 한 번 멈춘 뒤 화살표로 다닌다." },
    { slug: "side-navigation", diff: "사이드 내비게이션은 페이지로 가는 링크 묶음으로, 접히는 묶음이 있어도 링크마다 Tab으로 간다. 트리 뷰는 role=\"tree\" 위젯이라 화살표 키로 펼치고 다닌다(APG에는 둘을 합친 '내비게이션 트리' 예제도 있다)." },
    { slug: "list", diff: "목록은 한 층뿐이다. 트리 뷰는 줄 안에 하위 줄이 접혀 있어 여러 층으로 내려간다." },
    { slug: "tree-grid", diff: "트리 표는 이름 옆에 크기·종류 같은 칸이 여러 개 붙은 표(role=\"treegrid\")로, 줄과 칸 모두에 초점이 간다. 트리 뷰는 이름 한 줄씩만 있는 목록(role=\"tree\")이다." },
    { slug: "treemap", diff: "트리맵은 계층과 양을 사각형 넓이로 그린 차트다. 트리 뷰는 접고 펴는 계층 목록(탐색 위젯)." },
  ],
  prompts: {
    ko: "왼쪽에 파일 트리를 만들어 줘. WAI-ARIA 트리 뷰 패턴으로 role=\"tree\"/\"treeitem\"/\"group\", 폴더에 aria-expanded, 로빙 tabindex로 트리에 Tab 한 번. ↑/↓ 이동, → 펼치기·첫 자식, ← 접기·부모로, Home/End, Enter로 파일 열기. 폴더 앞 ▸/▾는 aria-hidden.",
    en: "Build a file tree on the left following the WAI-ARIA tree view pattern: role=\"tree\"/\"treeitem\"/\"group\", aria-expanded on folders, roving tabindex so the tree is a single Tab stop. ↑/↓ move, → expands or goes to the first child, ← collapses or goes to the parent, Home/End, Enter opens a file. The ▸/▾ icons are aria-hidden.",
    wrong: [
      { text: "폴더 목록을 아코디언으로 만들어 줘", slug: "accordion", why: "폴더마다 Tab이 멈추는 펼침 버튼이 나오고 셋째 층부터 들여쓰기·키 조작이 어긋난다. 여러 층이면 '트리 뷰'." },
      { text: "왼쪽 메뉴를 접히게 해 줘", slug: "side-navigation", why: "사이트 이동 메뉴(링크 묶음)가 나온다. 파일·분류를 화살표로 펼쳐 다니려면 '트리 뷰'." },
    ],
  },
  anatomy: {
    markup: ["<ul role=\"tree\" aria-label> 안에 <li role=\"treeitem\">, 하위는 <ul role=\"group\">.", "들여쓰기와 ▸/▾(aria-hidden)로 층을 보인다."],
    aria: ["폴더 항목에 aria-expanded=\"true|false\". 파일(끝 항목)에는 붙이지 않는다.", "고른 항목에 aria-selected. 층·순서(aria-level·aria-setsize·aria-posinset)는 DOM 구조로 브라우저가 계산한다."],
    keyboard: ["↑/↓ 보이는 줄 사이, → 펼치기 → 첫 자식, ← 접기 → 부모, Home/End 처음·끝, Enter 실행, 글자를 치면 그 글자로 시작하는 항목으로.", "트리에는 Tab 한 번만 멈춘다(마지막 초점 항목만 tabindex=0)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Tree View Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/" },
    { title: "WAI-ARIA APG — File Directory Treeview Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/treeview/examples/treeview-1a/" },
    { title: "Carbon Design System — Tree view", url: "https://carbondesignsystem.com/components/tree-view/usage/" },
    { title: "MDN — ARIA: tree role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/tree_role" },
  ],
};

export default term;
