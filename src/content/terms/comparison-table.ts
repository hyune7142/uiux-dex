import type { Term } from "../schema";

const term: Term = {
  slug: "comparison-table",
  nameKo: "비교표",
  nameEn: "Comparison table / Compare tool",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["비교표", "비교 표", "상품 비교", "제품 비교", "스펙 비교", "비교 도구", "비교하기", "comparison table", "compare table", "comparison tool", "compare feature", "product comparison"],
  tagline: "상품은 칸, 속성은 줄로 놓고 몇 개를 견주게 하는 표",
  summary:
    "몇 개의 상품(또는 서비스)을 칸으로, 속성을 줄로 놓아 특징을 빠르게 견주게 하는 표. 닐슨 노먼 그룹(Kate Moran·Taylor Dykes, 'Comparison Tables for Products, Services, and Features')은 대안이 적을 때(대개 5~7개 미만) 사람들이 저마다의 장단점을 저울질해 고르며, 그런 결정을 가장 잘 돕는 것이 비교표라고 한다. 미리 고른 '고정' 표(5개 이하에 알맞음)와 사용자가 넣을 상품을 고르는 '동적' 표를 나누고, 칸이 상품·줄이 속성인 표준 배치, 짧은 글, 여러 화면에 걸치면 칸 머리 고정, 낯선 속성 풀이, 다른 점만 보기, 비교에서 빼기를 권한다. 가장 큰 문제는 디자인이 아니라 빠지거나 들쭉날쭉한 속성 내용이라고 한다. 베이마드(Comparison Tool — 다른 이름 Compare Feature·Comparison Table)는 사용자들이 목록에서 비교할 상품을 고르는 일과 비교 화면에서 스펙을 견주는 일 모두에 큰 어려움을 겪는다고 하며, 흔한 함정으로 스펙의 저장·형식이 들쭉날쭉한 것과 쉬운 말 풀이가 없는 것을 든다.",
  usage: [
    "견줄 것이 5개를 넘으면 필터 같은 다른 장치로 5개 이하로 줄이게 한다. 모바일은 한 번에 2개쯤이 한계일 수 있지만, 공간이 있으면 2개로만 묶지 않는다(닐슨 노먼 그룹).",
    "하나만 사지 않는 것(옷), 겉모습으로 고르는 것, 값싸고 단순한 것, 서로 견줄 수 없는 것에는 필요 없다(닐슨 노먼 그룹).",
    "줄이 많으면 보일 속성을 고르게 하거나 다른 점만 보이게 하고, 비교에서 뺄 수 있게 한다(닐슨 노먼 그룹).",
  ],
  confusables: [
    { slug: "pricing-table", diff: "가격표는 한 제품의 요금제를 값 중심으로 나란히 놓고 하나를 골라 가입하게 하는 구역이다. 비교표는 여러 상품의 속성을 칸·줄로 견주는 표다 — 닐슨 노먼 그룹은 고정 비교표가 멤버십 등급·가격 패키지에도 잘 맞는다고 한다." },
    { slug: "data-table", diff: "데이터 표는 줄 하나가 항목 하나이고, 같은 속성을 열로 맞춰 많은 줄을 정렬·비교한다. 비교표는 방향을 돌려 몇 개 안 되는 상품을 칸으로 세우고 줄마다 속성을 견주며(닐슨 노먼 그룹 표준 배치), 상품 수를 5개 이하로 권한다." },
    { slug: "working-memory", diff: "작업 기억은 여러 상품의 장단점을 머리로 견줄 때 모자라는 자원이고, 비교표는 그 짐을 대신 지는 외부 기억이다(NN/g, Laws of UX)." },
    { slug: "comparison-prevention", diff: "비교 방해는 같은 단위·같은 줄을 깨뜨려 견주기 어렵게 하는 다크 패턴이다(FTC·deceptive.design). 비교표는 그 반대로 견주기를 돕는다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "무선 청소기 3대를 견주는 비교표를 만들어 줘. <table>에 <caption>, 첫 줄은 상품 이름 칸 머리(<th scope=\"col\">), 왼쪽 첫 칸은 속성 이름(<th scope=\"row\">). 값은 짧게, ✓ 대신 '있음/없음' 글자. 표 위에 '다른 점만 보기' 체크 상자(켜면 값이 모두 같은 줄을 숨기고 숨긴 줄 수를 알림), 칸 머리마다 '비교에서 빼기' 버튼. 표가 길면 칸 머리를 position: sticky로 고정.",
    en: "Build a comparison table for three cordless vacuums: a <table> with a <caption>, product names as column headers (<th scope=\"col\">) and attribute names as row headers (<th scope=\"row\">). Keep values short and use 'Yes/No' text instead of ✓. Above the table add a 'Show differences only' checkbox (hides rows where every value is the same and announces how many were hidden), and a 'Remove from comparison' button in each column header. Make the column headers sticky when the table is long.",
    wrong: [
      { text: "상품 목록을 표로 만들어 줘", slug: "data-table", why: "줄마다 상품 하나인 데이터 표(정렬·거르기)가 나온다. 몇 개를 칸으로 세워 견주려면 '비교표'라고 말한다." },
      { text: "요금제 세 개 나란히 놓고 가입 버튼 달아 줘", slug: "pricing-table", why: "값 중심으로 하나를 골라 가입하는 가격표가 나온다. 상품 속성을 견주려면 '비교표'." },
    ],
  },
  anatomy: {
    markup: ["<table> + <caption>, 칸 머리 <th scope=\"col\">(상품), 줄 머리 <th scope=\"row\">(속성) — 칸이 상품·줄이 속성인 표준 배치(닐슨 노먼 그룹)."],
    aria: [
      "이 사전의 체험: '다른 점만 보기'로 숨긴 줄 수와 비교에서 뺀 상품을 role=\"status\"로 알린다.",
      "이 사전의 체험: ✓·✕ 기호 대신 '있음·없음' 글자를 써서 기호만으로 뜻을 전하지 않는다.",
      "이 사전의 체험: 상품을 빼면 초점을 다음 상품의 빼기 버튼(더 뺄 수 없으면 '모두 되돌리기')으로 옮기고, 되돌리면 '다른 점만 보기'로 옮긴다.",
    ],
    keyboard: ["Tab으로 '다른 점만 보기'(Space) → 칸 머리마다 '비교에서 빼기'(Enter·Space) → '모두 되돌리기'. 표 칸 자체는 Tab이 멈추지 않는다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Comparison Tables for Products, Services, and Features", url: "https://www.nngroup.com/articles/comparison-tables/" },
    { title: "Baymard Institute — Comparison Tool design examples", url: "https://baymard.com/ecommerce-design-examples/39-comparison-tool" },
  ],
};

export default term;
