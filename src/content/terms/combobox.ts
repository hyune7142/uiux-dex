import type { Term } from "../schema";

const term: Term = {
  slug: "combobox",
  nameKo: "콤보박스",
  nameEn: "Combobox (autocomplete)",
  category: "components",
  subcategory: "input",
  aliases: ["콤보 박스", "자동 완성", "자동완성 입력", "검색 추천", "combobox", "combo box", "autocomplete", "typeahead", "autosuggest"],
  tagline: "글자를 치면 맞는 보기가 걸러져 나오는 입력칸",
  summary: "글자를 입력하면 아래에 맞는 보기 목록이 걸러져 나오고, 그중 하나를 골라 채우는 입력칸. 보기가 아주 많거나 사용자가 이름을 대략 알 때 빠르다.",
  usage: [
    "나라·도시·사람 이름처럼 보기가 수십~수천 개일 때.",
    "검색창의 추천어 목록도 콤보박스 패턴이다.",
    "목록에 없는 값도 받을지(자유 입력) 반드시 목록에서 고르게 할지 먼저 정한다.",
  ],
  confusables: [
    { slug: "mentions", diff: "멘션 입력은 자유롭게 쓰는 글 속에서 @를 친 자리에만 후보 목록이 뜬다. 콤보박스는 칸 전체가 값 하나를 고르는 자리다." },
    { slug: "dropdown", diff: "콤보박스는 글자를 쳐서 목록을 거르며 고르고, 드롭다운은 펼친 목록에서 고르기만 한다." },
    { slug: "text-field", diff: "텍스트 필드는 친 글자가 그대로 값이 되고, 콤보박스는 치는 동안 추천 목록이 열려 골라 넣는다." },
    { slug: "search-field", diff: "검색창은 친 낱말을 그대로 제출해 결과를 받는다. 치는 동안 추천 목록에서 고르게 하면 콤보박스 패턴이 된다." },
    { slug: "command-palette", diff: "커맨드 팔레트는 콤보박스를 모달 창에 담아, 고르면 값이 들어가는 대신 명령이 바로 실행되게 한 것이다." },
    { slug: "listbox", diff: "리스트박스는 칠 칸 없이 늘 펼쳐진 목록에서 고른다. 콤보박스는 입력칸에 친 글자로 그 리스트박스를 거른다." },
    { slug: "recognition-over-recall", diff: "회상보다 재인은 떠올리게 하지 말고 보고 고르게 하라는 원칙이고, 콤보박스의 제안 목록이 그 예다 — 검색 제안은 검색어 만들기를 회상에서 재인으로 일부 바꾼다(NN/g)." },
  ],
  prompts: {
    ko: "도시 입력칸을 콤보박스로 만들어 줘. 글자를 치면 아래에 맞는 도시가 걸러져 나오고(최대 8개), ↑/↓로 옮겨 Enter로 고르면 입력칸이 채워지게. WAI-ARIA 콤보박스 패턴으로 input에 role=\"combobox\", aria-expanded, aria-controls, aria-activedescendant, 목록은 role=\"listbox\"·\"option\". 결과 수는 화면 낭독기에 알려 줘.",
    en: "Make the city field a combobox: as the user types, show up to eight matching cities below; ↑/↓ moves through them and Enter fills the field. Follow the WAI-ARIA combobox pattern — role=\"combobox\", aria-expanded, aria-controls and aria-activedescendant on the input, role=\"listbox\" and \"option\" for the list — and announce the result count.",
    wrong: [
      { text: "도시 드롭다운 만들어 줘", slug: "dropdown", why: "수백 개 보기가 담긴 <select>가 나와 스크롤해서 찾아야 한다. 쳐서 거르려면 콤보박스·자동 완성이라고 말한다." },
      { text: "검색창에 추천 넣어 줘", why: "추천이 화살표 키·화면 낭독기로 안 닿는 그냥 목록이 나오기 쉽다. '콤보박스 패턴'까지 말한다." },
    ],
  },
  anatomy: {
    markup: ["<input role=\"combobox\" aria-autocomplete=\"list\" aria-controls=\"목록 id\"> + role=\"listbox\" 안의 role=\"option\".", "초점은 입력칸에 그대로 두고, 고르는 중인 보기는 aria-activedescendant로 가리킨다."],
    aria: ["목록이 열렸는지 aria-expanded로, 고른 보기는 aria-selected로 알린다.", "결과 수는 role=\"status\" 영역으로 알려 준다."],
    keyboard: ["글자 입력: 목록 거르기. ↓/↑: 보기 이동, Enter: 고르기, Esc: 목록 닫기(한 번 더 누르면 입력 지우기)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    { title: "WAI-ARIA APG — Editable Combobox With List Autocomplete Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/" },
  ],
};

export default term;
