import type { Term } from "../schema";

const term: Term = {
  slug: "cascader",
  nameKo: "단계식 선택",
  nameEn: "Cascader",
  category: "components",
  subcategory: "input",
  aliases: ["캐스케이더", "단계 선택", "연쇄 선택", "계단식 선택", "지역 선택", "시도 시군구 선택", "cascader", "cascade select", "cascading select", "cascader panel"],
  tagline: "고를 때마다 다음 단계 목록이 옆에 열리는 선택",
  summary:
    "시/도를 고르면 오른쪽에 그 시/도의 시·군·구 목록이, 다시 고르면 그 아래 동 목록이 열리는 식으로, 한 판 안에서 단계를 차례로 내려가 마지막 값을 고르는 선택 상자. 앤트 디자인은 '연관된 데이터 묶음에서 고를 때 — 시/도·시군구·동, 회사 단계, 물건 분류처럼 큰 데이터를 여러 단계 분류로 나눠 고르기 쉽게 하고, 단계 항목을 떠 있는 판 하나에서 고른다'고 설명하고, 엘리먼트 플러스도 '옵션이 뚜렷한 계층 구조면 Cascader로 보고 고른다'고 한다. WAI-ARIA APG에는 이 부품 전용 패턴이 없다.",
  usage: [
    "주소(시/도 → 시군구 → 동), 상품 분류(대 → 중 → 소)처럼 단계가 정해진 데이터에서 맨 끝 값 하나를 고를 때.",
    "단계가 둘뿐이고 보기가 적으면 드롭다운 두 개가 더 단순하다.",
    "깊이가 제각각이라 옆으로 칸을 늘리기 어색하면(폴더 구조) 한 목록 안에서 들여쓰기로 펼치는 트리 선택이 맞다. 기본은 끝 값을 고르지만, 중간 단계도 고르게 하는 설정이 있다(앤트 changeOnSelect, 엘리먼트 플러스 checkStrictly).",
    "고른 결과는 '서울 / 강남구 / 역삼동'처럼 경로 전체로 보여 준다.",
  ],
  confusables: [
    { slug: "dropdown", diff: "드롭다운은 한 단계 목록에서 하나를 고른다. 단계식 선택은 고를 때마다 다음 단계 목록이 옆에 열려 여러 단계를 내려간다." },
    { slug: "tree-select", diff: "트리 선택은 한 목록 안에서 들여쓰기로 층을 접고 편다. 단계식 선택은 단계마다 목록 칸이 옆으로 늘어난다. 중간 층을 값으로 고를 수 있는지는 둘 다 설정에 달렸다." },
  ],
  prompts: {
    ko: "배송지 폼에 '지역' 단계식 선택(캐스케이더)을 만들어 줘. 버튼을 누르면 판이 열리고 시/도 목록, 고르면 오른쪽에 시군구, 다시 고르면 동 목록이 칸으로 이어져. 칸마다 role=\"listbox\" + aria-label(\"시/도\" 등), ↑/↓로 옮기고 →나 Enter로 다음 칸, ←로 앞 칸, 마지막 칸에서 Enter면 '서울 / 강남구 / 역삼동'을 버튼에 넣고 닫아. Esc는 판만 닫고 버튼으로 초점.",
    en: "Add a 'Region' cascader to the shipping form: a button opens a panel with a province list; choosing one opens the district list to its right, then the neighbourhood list. Each column is role=\"listbox\" with an aria-label (\"Province\", etc.); ↑/↓ move, → or Enter go to the next column, ← back; Enter in the last column puts 'Seoul / Gangnam-gu / Yeoksam-dong' on the button and closes. Esc only closes the panel and returns focus to the button.",
    wrong: [
      { text: "지역 드롭다운 세 개 넣어 줘", slug: "dropdown", why: "칸 세 개가 따로 놀아 앞 칸을 바꿔도 뒤 칸 값이 남는 실수가 생기기 쉽다. 한 판에서 이어 고르면 '단계식 선택(캐스케이더)'." },
      { text: "지역 트리 선택 넣어 줘", slug: "tree-select", why: "한 목록 안에서 들여쓰기로 접고 펴는 나무가 나와, 시/도마다 수십 개 구가 한 줄로 길게 펼쳐진다. 단계마다 옆으로 칸을 열려면 '단계식 선택'." },
    ],
  },
  anatomy: {
    markup: [
      "여는 버튼(고른 경로를 보여 줌) + 판 안에 단계마다 목록 칸 하나. 앞 칸에서 고른 줄은 강조로 남고 다음 칸이 옆에 열린다.",
      "APG에 전용 패턴이 없어, 이 사전의 체험은 칸마다 목록 상자(listbox)를 두는 방식으로 만들었다.",
    ],
    aria: [
      "여는 버튼에 aria-expanded, 판을 가리키는 aria-controls.",
      "칸마다 role=\"listbox\" + aria-label, 줄은 role=\"option\"이고 지금 경로의 줄에 aria-selected.",
    ],
    keyboard: [
      "이 사전의 체험: ↑/↓ 칸 안 이동, →·Enter 다음 단계 칸으로, ← 앞 칸으로, 마지막 칸 Enter로 확정, Esc는 판만 닫고 버튼으로 초점.",
      "표준으로 정해진 키 규칙은 없으니, 만든 키를 화면에 짧게 안내한다.",
    ],
  },
  sources: [
    { title: "Ant Design — Cascader", url: "https://ant.design/components/cascader" },
    { title: "Element Plus — Cascader", url: "https://element-plus.org/en-US/component/cascader.html" },
    { title: "WAI-ARIA APG — Listbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" },
  ],
};

export default term;
