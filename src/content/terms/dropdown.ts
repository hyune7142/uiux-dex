import type { Term } from "../schema";

const term: Term = {
  slug: "dropdown",
  nameKo: "드롭다운",
  nameEn: "Dropdown (select)",
  category: "components",
  subcategory: "input",
  aliases: ["드롭다운 박스", "셀렉트 박스", "셀렉트", "선택 상자", "콤보 상자", "dropdown", "select", "select box", "<select>"],
  tagline: "접혀 있다가 펼쳐서 보기 하나를 고르는 상자",
  summary: "평소에는 고른 값 하나만 보이다가, 누르면 보기 목록이 펼쳐져 하나를 고르는 입력 상자. 보기가 많을 때 자리를 아낀다. 이 사전에서 드롭다운은 값을 고르는 셀렉트를 말한다.",
  usage: [
    "지역·나라처럼 보기가 많아(대략 7개 이상) 라디오로 다 펼치기 어려울 때.",
    "보기가 적으면 라디오 버튼이 한눈에 보여 더 빠르다.",
    "동작(편집·삭제)을 고르는 펼침 목록은 값 입력이 아니라 '메뉴 버튼'이다.",
  ],
  confusables: [
    { slug: "cascader", diff: "단계식 선택은 고를 때마다 다음 단계 목록이 옆에 열려 시/도 → 시군구처럼 여러 단계를 내려간다. 드롭다운은 한 단계 목록에서 하나를 고른다." },
    { slug: "radio-button", diff: "드롭다운은 보기를 접어 두었다가 펼쳐 고르고, 라디오는 모든 보기가 늘 보인다." },
    { slug: "menu-button", diff: "메뉴 버튼은 눌러서 '할 일'(편집·삭제)을 고르는 목록이고, 드롭다운은 '값'(지역 등)을 고르는 입력이다." },
    { slug: "combobox", diff: "콤보박스는 글자를 쳐서 목록을 거르며 고르는 입력, 드롭다운은 목록에서 고르기만 한다." },
    { slug: "picker", diff: "피커는 시·분처럼 형식이 있는 값을 휠 여러 칸에서 돌려 고른다. 드롭다운은 글자 보기 하나짜리 목록에서 고른다." },
    { slug: "multi-select", diff: "멀티 셀렉트는 펼친 목록에서 여러 개를 고르는 동안 열려 있다. 드롭다운은 하나를 고르면 닫힌다." },
    { slug: "listbox", diff: "리스트박스는 늘 펼쳐진 목록이다. 드롭다운이 펼친 목록이 곧 리스트박스다." },
    { slug: "language-switcher", diff: "언어 전환(GOV.UK 언어 내비게이션)은 언어마다 그 언어 판으로 가는 링크라 누르면 바로 간다. 드롭다운은 폼 값 하나를 고르는 입력이다." },
  ],
  prompts: {
    ko: "배송지 입력 폼에 '시·도' 드롭다운을 넣어 줘. 네이티브 <select>와 <label>로, 첫 보기는 '선택하세요'(값 없음)로 두고 고르지 않으면 제출 때 오류를 보여 줘.",
    en: "Add a 'Province' dropdown to the shipping form using a native <select> with a <label>. Start with a 'Select…' option with no value, and show an error on submit if nothing is chosen.",
    wrong: [
      { text: "시·도 옵션 버튼들", slug: "radio-button", why: "보기 17개가 모두 펼쳐진 라디오 목록이 나와 화면을 차지한다. 접어 두려면 드롭다운." },
      { text: "드롭다운으로 편집·삭제 넣어 줘", slug: "menu-button", why: "값을 고르는 <select>가 나와 동작 실행이 어색해진다. 동작 목록은 '메뉴 버튼'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["가능하면 네이티브 <select> + <label>. 휴대폰에서는 운영체제의 선택 화면이 열려 쓰기 편하다.", "직접 만들면 APG 콤보박스(선택 전용) 패턴을 따른다."],
    aria: ["네이티브면 ARIA가 필요 없다. 필수 입력은 required, 오류는 aria-describedby로 연결한다."],
    keyboard: ["Tab으로 이동, ↑/↓로 보기 바꾸기, Space·Alt+↓로 펼치기, 글자를 치면 그 글자로 시작하는 보기로 이동."],
  },
  sources: [
    { title: "MDN — <select>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select" },
    { title: "WAI-ARIA APG — Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    { title: "Nielsen Norman Group — Drop-Down Menus: Use Sparingly", url: "https://www.nngroup.com/articles/drop-down-menus/" },
  ],
};

export default term;
