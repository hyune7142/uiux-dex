import type { Term } from "../schema";

const term: Term = {
  slug: "checkbox",
  nameKo: "체크박스",
  nameEn: "Checkbox",
  category: "components",
  subcategory: "input",
  aliases: ["체크 박스", "체크 상자", "checkbox", "check box", "전체 선택", "전체 동의", "약관 동의", "미정 상태", "중간 상태", "indeterminate", "mixed", ":indeterminate"],
  tagline: "여러 개를 고른 뒤 저장·제출로 확정하는 선택",
  summary:
    "목록에서 하나 이상을 고르는 네모 상자. 고른 내용은 보통 '저장'이나 '제출'을 눌러야 적용되고, 일부만 고른 묶음을 나타내는 중간 상태가 있다.",
  usage: [
    "관심사·필터처럼 여러 개를 동시에 고를 때.",
    "약관 동의처럼 제출 전에 확인받을 때 — 하나뿐이어도 '동의함' 확인에 쓴다.",
    "묶음의 '전체 선택' 칸은 하위를 일부만 고르면 중간 상태(가로줄)로 보인다.",
    "미정(indeterminate·mixed): 일부만 체크된 묶음의 상위 체크박스. MDN :indeterminate는 자바스크립트로 미정 상태가 된 체크박스, 모두 꺼진 라디오 묶음, value 없는 <progress>에 맞는다. WAI-ARIA 1.2: mixed 값은 radio·menuitemradio·switch에서 지원하지 않는다.",
  ],
  confusables: [
    { slug: "toggle", diff: "체크박스는 고른 뒤 저장해야 적용되고, 토글은 누르는 즉시 적용된다." },
    { slug: "radio-button", diff: "라디오는 여러 보기 중 하나만 고르고, 체크박스는 여러 개를 동시에 고른다." },
    { slug: "default-effect", diff: "디폴트 효과는 처음 상태를 사람들이 대부분 그대로 둔다는 원리다. 광고 수신처럼 사용자에게 이롭지 않은 체크박스를 미리 체크해 두면 속임수 설계가 된다." },
    { slug: "multi-select", diff: "멀티 셀렉트는 여러 개 고르기를 펼치는 상자 안에 접어 둔다. 체크박스 묶음은 보기가 모두 펼쳐져 있다." },
    { slug: "preselection", diff: "사전 선택은 광고 수신·추적 쿠키·부가 상품 체크박스를 미리 체크해 두는 다크 패턴이다(FTC 예). 체크박스는 그 입력 부품이다." },
    { slug: "trick-wording", diff: "헷갈리는 문구는 체크박스 라벨을 '체크하면 받기'와 '체크하면 받지 않기'로 섞거나 이중 부정으로 써서 반대로 고르게 하는 다크 패턴이다(FTC 예: '받고 싶지 않으면 체크를 해제하세요')." },
    { slug: "selected-state", diff: "선택됨 상태는 고름·체크·눌린 토글을 묶은 말이고, 체크박스의 체크됨(checked)·미정(mixed)은 그 한 종류다." },
  ],
  prompts: {
    ko: "회원가입 약관 화면에 '전체 동의' 체크박스와 하위 약관 체크박스 3개를 만들어 줘. 하위를 일부만 고르면 전체 동의는 중간 상태(indeterminate)로 보이고, 전체 동의를 누르면 하위가 모두 체크·해제돼. 각 체크박스는 <label>로 문구와 연결하고 묶음은 <fieldset>과 <legend>로 묶어 줘.",
    en: "Build a terms screen with a 'Select all' checkbox and three child checkboxes. When only some children are checked, 'Select all' shows the indeterminate state; checking it checks or clears all children. Pair each checkbox with a <label> and group them with <fieldset> and <legend>.",
    wrong: [
      { text: "동의 스위치 넣어 줘", slug: "toggle", why: "토글이 나와 누르는 즉시 적용되는 것처럼 보인다. 제출 전에 고르는 것이면 체크박스라고 말한다." },
      { text: "전체 선택 버튼 만들어 줘", why: "일반 버튼이 나와 하위 일부만 고른 상태(중간 상태)를 보여 주지 못한다." },
    ],
  },
  anatomy: {
    markup: [
      "<input type=\"checkbox\"> + <label>. 라벨 글자를 눌러도 체크되게 연결한다.",
      "여러 개 묶음은 <fieldset>과 <legend>로 묶는다.",
      "중간 상태는 HTML 속성이 아니라 스크립트로 indeterminate = true를 준다.",
    ],
    aria: [
      "네이티브 <input>이면 ARIA가 따로 필요 없다(중간 상태도 자동으로 '일부 선택'으로 읽힌다).",
      "직접 만들면 role=\"checkbox\"와 aria-checked=\"true|false|mixed\".",
    ],
    keyboard: ["Tab으로 이동, Space로 체크·해제(Enter가 아니다)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Checkbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/" },
    { title: "MDN — <input type=\"checkbox\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox" },
    { title: "Material Design 3 — Checkbox", url: "https://m3.material.io/components/checkbox/guidelines" },
    { title: "MDN — :indeterminate", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:indeterminate" },
    { title: "W3C — WAI-ARIA 1.2: aria-checked", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-checked" },
  ],
};

export default term;
