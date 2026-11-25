import type { Term } from "../schema";

const term: Term = {
  slug: "multi-select",
  nameKo: "멀티 셀렉트",
  nameEn: "Multi-select",
  category: "components",
  subcategory: "input",
  aliases: ["다중 선택", "여러 개 선택", "복수 선택", "다중 선택 드롭다운", "체크박스 드롭다운", "멀티셀렉트", "multi-select", "multiselect", "multiple select", "select multiple", "checkbox dropdown"],
  tagline: "펼친 목록에서 여러 개를 골라 담는 상자",
  summary:
    "드롭다운처럼 펼치는 목록에서 보기를 여러 개 고르는 입력. 보기 앞에 체크 표시가 붙어 누를 때마다 넣고 빼며, 목록이 열려 있는 동안 계속 고를 수 있다. 닫힌 상자에는 '지역 3개'처럼 고른 개수나 고른 것들을 칩으로 보여 준다.",
  usage: [
    "보기가 정해져 있고 여럿을 고르는 거르기(지역·브랜드·색).",
    "보기가 5개 안팎이면 펼쳐 둔 체크박스 묶음이 더 빠르다. 접어야 할 만큼 많을 때 멀티 셀렉트.",
    "<select multiple>은 Ctrl/⌘를 누른 채 골라야 해서 대부분 모른다. 체크가 보이는 목록으로 만든다.",
  ],
  confusables: [
    { slug: "transfer-list", diff: "이동 목록은 고른 것을 오른쪽 목록으로 실제로 옮겨 두 목록을 나란히 보여 준다. 멀티 셀렉트는 한 목록에 표시를 하고 접어 둔다." },
    { slug: "dropdown", diff: "드롭다운은 하나를 고르면 바로 닫힌다. 멀티 셀렉트는 여러 개를 고르는 동안 열려 있고, 고른 것마다 체크가 남는다." },
    { slug: "checkbox", diff: "체크박스 묶음은 보기가 모두 펼쳐져 있다. 멀티 셀렉트는 같은 여러 개 고르기를 상자 안에 접어 둔다." },
    { slug: "tag-input", diff: "태그 입력은 사용자가 친 낱말이 그대로 값이 된다. 멀티 셀렉트는 정해진 보기 목록 밖의 값은 넣을 수 없다." },
    { slug: "listbox", diff: "리스트박스는 늘 펼쳐진 목록이다. 멀티 셀렉트는 버튼을 눌러 펼치는 상자 안에 여러 개 고를 수 있는 리스트박스를 담은 것이다." },
  ],
  prompts: {
    ko: "상품 거르기에 '지역' 멀티 셀렉트를 만들어 줘. 버튼(aria-haspopup=\"listbox\", aria-expanded)을 누르면 목록이 열리고, 목록은 role=\"listbox\" aria-multiselectable=\"true\", 보기마다 체크 표시와 aria-selected. ↑/↓ 이동, Space로 넣고 빼기, Esc로 닫으면 버튼에 '지역 3개'.",
    en: "Add a 'Region' multi-select to the product filters: a button (aria-haspopup=\"listbox\", aria-expanded) opens a role=\"listbox\" aria-multiselectable=\"true\" list with a check mark and aria-selected on each option. ↑/↓ moves, Space toggles, Esc closes and the button reads 'Region (3)'.",
    wrong: [
      { text: "지역 드롭다운 넣어 줘", slug: "dropdown", why: "한 곳만 고를 수 있는 <select>가 나온다. 여러 개면 '멀티 셀렉트(다중 선택)'라고 말한다." },
      { text: "select multiple로 해 줘", why: "Ctrl/⌘를 누른 채 골라야 하는 네이티브 목록이 나와 대부분 하나만 고르고 만다." },
    ],
  },
  anatomy: {
    markup: ["열기 버튼(고른 개수 표시) + 팝업 role=\"listbox\" aria-multiselectable=\"true\" + role=\"option\".", "고른 것을 칩으로 버튼 아래 보여 주기도 한다."],
    aria: ["열기 버튼 aria-haspopup=\"listbox\", aria-expanded. 보기 aria-selected(체크 표시와 함께).", "초점은 목록에 두고 지금 보기는 aria-activedescendant로."],
    keyboard: ["↓/Enter: 열기. ↑/↓: 이동. Space: 넣고 빼기. Esc·Tab: 닫기(Esc는 버튼으로 초점)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Listbox Pattern (multi-select)", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" },
    { title: "Carbon Design System — Dropdown (multiselect)", url: "https://carbondesignsystem.com/components/dropdown/usage/" },
    { title: "MDN — <select> (multiple)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select" },
  ],
};

export default term;
