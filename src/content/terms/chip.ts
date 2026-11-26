import type { Term } from "../schema";

const term: Term = {
  slug: "chip",
  nameKo: "칩",
  nameEn: "Chip",
  category: "components",
  subcategory: "input",
  aliases: ["칩", "chip", "chips", "필터 칩", "filter chip", "입력 칩", "input chip", "태그 버튼", "해시태그 버튼", "알약 버튼", "필 버튼", "pill"],
  tagline: "눌러서 거르거나 넣고 빼는 작은 알약 모양 버튼",
  summary:
    "알약 모양의 작은 버튼으로, 눌러서 목록을 거르거나(필터 칩), 입력한 값을 하나씩 담아 두고 ×로 빼거나(입력 칩), 추천 답·동작을 바로 실행한다(제안·보조 칩). 머티리얼 디자인 3의 정의다. 누를 수 있다는 점이 숫자·상태만 보여 주는 배지와 다르다.",
  kinds: {
    parent: "칩 — 누를 수 있는 작은 알약 버튼",
    children: [
      { name: "필터 칩", note: "켜고 끄며 목록을 거른다. 여러 개를 함께 켤 수 있다." },
      { name: "입력 칩", note: "받는 사람·태그처럼 넣은 값을 하나씩 보여 주고 ×로 뺀다." },
      { name: "제안 칩", note: "추천 검색어·빠른 답장처럼 눌러서 바로 넣는다." },
      { name: "보조(실행) 칩", note: "'길 찾기'·'일정 추가'처럼 관련 동작을 실행한다." },
    ],
  },
  usage: [
    "검색 결과 위에서 '무료 배송'·'오늘 도착'처럼 조건을 켜고 끄며 거를 때(필터 칩).",
    "이메일 받는 사람·관심 태그처럼 여러 값을 넣고 빼는 입력(입력 칩).",
    "보기 중 하나만 고르면 세그먼트 컨트롤이나 라디오가 맞다. 칩은 여러 개를 함께 켜는 거르기에 강하다.",
  ],
  confusables: [
    { slug: "badge", diff: "배지는 '3'·'새 글'처럼 상태를 보여 주기만 하고 누를 수 없다. 칩은 누르면 거르기·넣기·실행이 일어난다." },
    { slug: "segmented-control", diff: "세그먼트 컨트롤은 붙은 버튼 중 하나만 고른다. 필터 칩은 떨어진 알약을 여러 개 함께 켜고 끈다." },
    { slug: "toggle-button-group", diff: "토글 버튼 그룹도 여럿을 켜고 끄지만 붙은 버튼으로 서식·보기 같은 동작을 켠다. 필터 칩은 목록을 거르는 떨어진 알약이다." },
    { slug: "tag-input", diff: "태그 입력은 낱말을 치면 칩(입력 칩)이 만들어져 칸 안에 쌓이는 입력 전체다. 칩은 그 안의 알약 하나다." },
    { slug: "tag", diff: "태그는 기본이 누를 수 없는 분류 이름표다. 칩은 눌러서 거르고 넣고 빼는 버튼이다." },
    { slug: "attachment", diff: "첨부 파일은 아이콘·파일 이름·종류·크기·상태를 함께 보이는 카드에 가깝다. 칩은 짧은 낱말 하나를 알약 모양으로 보인다." },
    { slug: "filter-panel", diff: "필터 패널은 여러 분류의 거르기 기준과 적용·지우기·결과 수를 담은 영역 전체다. 칩은 그 안에서 기준 하나를 켜거나, 적용한 필터를 보여 주는 알약 하나다." },
    { slug: "similarity", diff: "유사성은 겉모습이 닮은 것끼리 같은 무리로 보이는 원리다. 같은 알약 모양이 같은 종류의 기능으로 읽히는 이유다(NN/g — 알약 모양 하위 분류 링크)." },
    { slug: "pill-shape", diff: "알약 모양은 양 끝이 반원인 모양 이름이다. 칩은 흔히 알약 모양인 버튼 부품이고, 알약 모양은 슬라이더 트랙·태그·버튼에도 쓰인다(플루언트)." },
  ],
  prompts: {
    ko: "상품 목록 위에 필터 칩 세 개('무료 배송', '오늘 도착', '할인 중')를 만들어 줘. 각각 켜고 끄는 버튼으로 aria-pressed를 쓰고, 켜진 칩은 체크 표시와 진한 바탕으로 구분, 켤 때마다 목록을 거르고 '상품 4개'처럼 결과 수를 role=\"status\"로 알려 줘.",
    en: "Add three filter chips above the product list ('Free shipping', 'Arrives today', 'On sale'). Make each a toggle button with aria-pressed, mark selected chips with a check icon and a filled background, filter the list on every change, and announce the result count ('4 products') in a role=\"status\" region.",
    wrong: [
      { text: "상품 위에 태그 배지 달아 줘", slug: "badge", why: "누를 수 없는 표시 딱지가 나온다. 눌러서 거르려면 '필터 칩'이라고 말한다." },
      { text: "정렬을 세그먼트로 만들어 줘", slug: "segmented-control", why: "하나만 고르는 붙은 버튼이 나온다. 조건 여러 개를 함께 켜려면 칩." },
    ],
  },
  anatomy: {
    markup: [
      "필터 칩: <button aria-pressed>. 입력 칩: 글자 + '× 삭제' <button>(이름: '태그 디자인 삭제').",
      "칩 묶음은 role=\"group\"이나 <fieldset>에 이름(예: '필터')을 준다.",
    ],
    aria: [
      "켜짐은 색만으로 알리지 않는다 — aria-pressed와 함께 체크 아이콘·굵기 같은 모양 차이를 둔다(WCAG 1.4.1).",
      "거른 결과 수는 role=\"status\"로 조용히 알린다(WCAG 4.1.3).",
    ],
    keyboard: ["Tab으로 칩마다 이동, Space·Enter로 켜고 끈다. 입력 칩은 삭제 버튼에 초점이 가거나, 칩에서 Backspace·Delete로 지운다."],
  },
  sources: [
    { title: "Material Design 3 — Chips", url: "https://m3.material.io/components/chips/overview" },
    { title: "Material Design 3 — Chips guidelines", url: "https://m3.material.io/components/chips/guidelines" },
    { title: "WAI-ARIA APG — Button Pattern (toggle button)", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
    { title: "MDN — aria-pressed", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed" },
  ],
};

export default term;
