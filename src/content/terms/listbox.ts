import type { Term } from "../schema";

const term: Term = {
  slug: "listbox",
  nameKo: "리스트박스",
  nameEn: "Listbox",
  category: "components",
  subcategory: "input",
  aliases: ["리스트 박스", "목록 상자", "선택 목록", "펼쳐진 선택 목록", "listbox", "list box", "select list", "option list"],
  tagline: "늘 펼쳐진 목록에서 보기를 골라 표시하는 입력",
  summary:
    "보기 목록이 늘 펼쳐져 있고, 그중 하나(또는 여럿)를 골라 표시해 두는 입력. 목록 전체가 Tab 한 번에 멈추고 안에서는 화살표로 옮긴다. 혼자 쓰이기도 하지만 드롭다운·콤보박스·멀티 셀렉트가 펼치는 목록도 속은 리스트박스다(WAI-ARIA role=\"listbox\").",
  usage: [
    "목록이 화면에 늘 보여야 하는 고르기(설정의 언어 목록, 두 목록 사이 옮기기).",
    "보기가 몇 개뿐이면 라디오 버튼, 공간이 좁으면 드롭다운이 낫다.",
    "보기 안에 버튼·링크를 넣지 않는다. 옵션은 글자만 담는다(그래야 화면 낭독기가 제대로 읽는다).",
  ],
  confusables: [
    { slug: "transfer-list", diff: "이동 목록은 리스트박스 두 개 사이에 추가·빼기 버튼을 둬 항목을 옮겨 담는 묶음이다. 리스트박스는 목록 하나에서 고르기만 한다." },
    { slug: "dropdown", diff: "드롭다운은 접혀 있다가 펼쳐서 고른다. 리스트박스는 늘 펼쳐져 있다. 드롭다운이 펼친 목록이 곧 리스트박스다." },
    { slug: "combobox", diff: "콤보박스는 입력칸에 글자를 쳐서 리스트박스를 거른다. 리스트박스만 있으면 칠 칸 없이 목록에서 바로 고른다." },
    { slug: "radio-button", diff: "라디오 그룹도 하나를 고르지만 동그라미 단추들이고 화살표가 곧 고르기다. 리스트박스는 줄 목록이고, 많은 보기를 스크롤하며 고른다." },
    { slug: "multi-select", diff: "멀티 셀렉트는 여러 개 고르는 리스트박스를 버튼 뒤에 접어 둔 것이다. 리스트박스는 접히지 않는다." },
    { slug: "sortable-list", diff: "정렬 가능한 목록은 항목 순서를 바꾸는 목록이다. 리스트박스는 순서는 그대로 두고 고르기만 한다(APG에는 둘을 합친 예제도 있다)." },
    { slug: "list", diff: "목록은 보여 주는 내용이고 줄을 누르면 이동·실행이 일어난다. 리스트박스는 값을 고르는 입력(role=\"listbox\")이다." },
    { slug: "language-switcher", diff: "언어 전환은 지금 보는 서비스를 다른 언어 판으로 바꿔 보는 링크 묶음이다. 리스트박스는 '표시 언어' 같은 설정값을 고르는 입력이다." },
  ],
  prompts: {
    ko: "설정 화면에 '표시 언어' 리스트박스를 만들어 줘. WAI-ARIA 리스트박스 패턴으로 <ul role=\"listbox\" aria-labelledby> 안에 role=\"option\", 고른 언어는 aria-selected와 ✓. 목록 전체가 Tab 한 번에 멈추고 ↑/↓·Home/End 이동, 첫 글자를 치면 그 글자로 시작하는 언어로 옮겨 줘.",
    en: "Add a 'Display language' listbox to settings following the WAI-ARIA listbox pattern: <ul role=\"listbox\" aria-labelledby> with role=\"option\" items, the chosen one aria-selected with a ✓. The list is one Tab stop; ↑/↓ and Home/End move; typing a letter jumps to the next language starting with it.",
    wrong: [
      { text: "언어 선택 목록 만들어 줘", slug: "dropdown", why: "접힌 <select>가 나온다. 늘 펼쳐진 목록이면 '리스트박스'라고 말한다." },
      { text: "언어 목록을 버튼들로 만들어 줘", why: "줄마다 Tab이 멈추는 버튼 목록이 나와 30개면 Tab을 30번 눌러야 하고 고른 상태도 안 읽힌다." },
    ],
  },
  anatomy: {
    markup: ["<ul role=\"listbox\" aria-labelledby tabindex=\"0\"> + <li role=\"option\" aria-selected>.", "네이티브 <select size=\"6\">도 펼쳐진 리스트박스다."],
    aria: ["여러 개 고르기면 aria-multiselectable=\"true\".", "초점은 목록에, 지금 보기는 aria-activedescendant(또는 보기마다 로빙 tabindex)."],
    keyboard: ["↑/↓: 이동(한 개 고르기는 이동이 곧 고르기). Home/End: 처음·끝. 글자 입력: 그 글자로 시작하는 보기로."],
  },
  sources: [
    { title: "WAI-ARIA APG — Listbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" },
    { title: "MDN — ARIA: listbox role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/listbox_role" },
  ],
};

export default term;
