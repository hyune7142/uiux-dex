import type { Term } from "../schema";

const term: Term = {
  slug: "radio-button",
  nameKo: "라디오 버튼",
  nameEn: "Radio button",
  category: "components",
  subcategory: "input",
  aliases: ["라디오", "라디오 그룹", "radio", "radio button", "radio group", "옵션 버튼", "하나만 고르기", "동그라미 선택"],
  tagline: "여러 보기 중 딱 하나만 고르는 동그라미",
  summary: "여러 보기 중 정확히 하나만 고르는 동그라미 목록. 하나를 고르면 앞서 고른 것은 자동으로 풀린다.",
  usage: [
    "배송 방법·결제 수단처럼 서로 배타적인 보기를 모두 보여 주고 하나를 고르게 할 때.",
    "보기가 2~7개쯤일 때. 많으면 드롭다운이 자리를 덜 차지한다.",
    "기본값을 하나 골라 두는 것이 보통이다. 한번 고르면 '아무것도 안 고른' 상태로 되돌릴 수 없다.",
  ],
  confusables: [
    { slug: "fieldset", diff: "필드셋은 라디오 보기들을 묶고 legend로 '배송 방법'처럼 무엇을 고르는지 질문을 다는 틀이다." },
    { slug: "checkbox", diff: "라디오는 하나만 고르고, 체크박스는 여러 개를 동시에 고른다." },
    { slug: "segmented-control", diff: "라디오는 목록 모양으로 보기를 설명과 함께 보여 주고, 세그먼트는 짧은 보기를 붙은 버튼으로 즉시 바꾼다." },
    { slug: "dropdown", diff: "드롭다운은 보기를 접어 두었다가 펼쳐 고른다. 라디오는 모든 보기가 늘 보인다." },
    { slug: "star-rating", diff: "별점은 1~5점이 순서대로 이어져 '여기까지 칠함'으로 보이는 라디오 묶음이다. 속은 같고 모양이 다르다." },
    { slug: "color-picker", diff: "견본 중 하나를 고르는 색상 선택기는 속은 라디오 그룹이고, 동그라미 대신 색 칸으로 보여 준다." },
    { slug: "listbox", diff: "리스트박스는 줄 목록에서 고르고 많은 보기를 스크롤할 수 있다. 라디오는 보기가 몇 개일 때 동그라미 단추로 모두 보여 준다." },
  ],
  prompts: {
    ko: "주문서에 '배송 방법' 라디오 버튼 그룹을 넣어 줘. 보기는 일반 배송·빠른 배송·매장 픽업 세 개, 기본은 일반 배송. 네이티브 <input type=\"radio\">를 같은 name으로 묶고 <fieldset>과 <legend>로 그룹 이름을 붙여 줘.",
    en: "Add a 'Delivery method' radio group to the order form with three options — Standard, Express, Store pickup — defaulting to Standard. Use native <input type=\"radio\"> elements sharing one name, grouped with <fieldset> and <legend>.",
    wrong: [
      { text: "배송 방법 체크 박스로 골라 줘", slug: "checkbox", why: "여러 개가 동시에 골라지는 체크박스가 나온다. 하나만이면 라디오 버튼." },
      { text: "배송 방법 선택 버튼들", slug: "segmented-control", why: "붙은 버튼(세그먼트)으로 만들어져 보기 설명을 넣을 자리가 없다." },
    ],
  },
  anatomy: {
    markup: ["<input type=\"radio\">들이 같은 name을 공유해야 하나만 골라진다.", "<fieldset> + <legend>로 그룹 이름, 각 보기는 <label>."],
    aria: ["네이티브면 ARIA가 따로 필요 없다.", "직접 만들면 role=\"radiogroup\" 안에 role=\"radio\" + aria-checked."],
    keyboard: [
      "Tab은 그룹에 한 번만 들어간다(선택된 보기로).",
      "화살표 키로 다음·이전 보기로 옮기며 바로 선택된다. Space는 초점 있는 보기를 고른다.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Radio Group Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/" },
    { title: "Material Design 3 — Radio button", url: "https://m3.material.io/components/radio-button/overview" },
  ],
};

export default term;
