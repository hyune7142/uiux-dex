import type { Term } from "../schema";

const term: Term = {
  slug: "segmented-control",
  nameKo: "세그먼트 컨트롤",
  nameEn: "Segmented control",
  category: "components",
  subcategory: "input",
  aliases: ["세그먼트", "세그먼티드 컨트롤", "세그먼트 버튼", "segmented control", "segmented button", "segment", "버튼 그룹 선택", "content switcher"],
  tagline: "붙어 있는 버튼 중 하나를 골라 보기·값을 바꾸는 막대",
  summary: "두세 개의 버튼이 한 줄로 붙어 있고 그중 하나만 골라지는 선택 막대. 고르는 즉시 정렬·보기 방식 같은 값이 바뀐다.",
  usage: [
    "정렬(최신순·인기순), 단위(일·주·월)처럼 보기 2~5개 중 하나를 바로 바꿀 때.",
    "보기 이름이 짧아 한 줄에 다 들어갈 때. 많거나 길면 라디오 버튼·드롭다운이 낫다.",
    "고르면 아래 내용이 '다른 패널'로 바뀌는 경우는 탭 패턴으로 만든다.",
  ],
  confusables: [
    { slug: "toggle", diff: "세그먼트는 여러 보기 중 하나를 고르고, 토글은 한 기능을 켜고 끈다." },
    { slug: "radio-button", diff: "둘 다 하나만 고른다. 세그먼트는 붙은 버튼 모양으로 즉시 바뀌고, 라디오는 목록 모양으로 보통 제출과 함께 쓴다." },
    { slug: "tabs", diff: "탭은 서로 다른 내용 패널을 바꿔 보여 주고, 세그먼트는 같은 내용의 값(정렬·단위)을 바꾼다." },
    { slug: "stepper", diff: "스테퍼는 −/+로 숫자를 한 단계씩 바꾸고, 세그먼트 컨트롤은 정해진 보기 2~5개 중 하나를 고른다." },
    { slug: "chip", diff: "필터 칩은 떨어진 알약 버튼을 여러 개 함께 켜고 끈다. 세그먼트 컨트롤은 붙은 버튼 중 하나만 고른다." },
    { slug: "toggle-button-group", diff: "토글 버튼 그룹은 모양이 같아도 버튼마다 따로 켜고 꺼 여럿을 함께 켤 수 있다(aria-pressed). 세그먼트는 하나만 고른다." },
    { slug: "split-button", diff: "분할 버튼도 붙은 두 칸처럼 보이지만 실행과 메뉴 열기라는 다른 일을 한다. 세그먼트 컨트롤은 칸 중 하나를 고르는 입력이다." },
  ],
  prompts: {
    ko: "목록 위에 '최신순 | 인기순 | 가격순' 세그먼트 컨트롤을 넣어 줘. 고르는 즉시 목록이 다시 정렬되고, 하나만 선택돼. 접근성은 라디오 그룹(role=\"radiogroup\" 또는 네이티브 라디오)으로, 화살표 키로 옮겨 가게 해 줘.",
    en: "Add a 'Newest | Popular | Price' segmented control above the list. Selecting a segment re-sorts the list immediately; only one can be selected. Build it as a radio group (native radios or role=\"radiogroup\") so arrow keys move the selection.",
    wrong: [
      { text: "정렬 토글 넣어 줘", slug: "toggle", why: "켜고 끄는 스위치 하나가 나온다. 보기 여러 개 중 하나면 세그먼트 컨트롤이라고 말한다." },
      { text: "정렬 탭 만들어 줘", slug: "tabs", why: "탭 패턴(role=\"tablist\")으로 만들어져 아래 내용 패널이 바뀌는 구조가 된다. 값만 바뀌면 세그먼트." },
    ],
  },
  anatomy: {
    markup: [
      "값을 고르는 경우: 네이티브 <input type=\"radio\">들을 <fieldset>으로 묶고 라벨을 버튼처럼 꾸민다.",
      "내용 패널을 바꾸는 경우: 세그먼트 모양이어도 탭 패턴(role=\"tablist\")으로 만든다.",
    ],
    aria: ["그룹 이름은 <legend> 또는 aria-label로 준다(예: '정렬').", "선택 상태는 라디오의 checked(직접 만들면 aria-checked)로 알린다."],
    keyboard: ["Tab으로 그룹에 들어가면 선택된 칸에 초점, 좌우 화살표로 옮기며 바로 선택된다."],
  },
  sources: [
    { title: "Apple HIG — Segmented controls", url: "https://developer.apple.com/design/human-interface-guidelines/segmented-controls" },
    { title: "Material Design 3 — Segmented buttons", url: "https://m3.material.io/components/segmented-buttons/overview" },
    { title: "WAI-ARIA APG — Radio Group Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/" },
  ],
};

export default term;
