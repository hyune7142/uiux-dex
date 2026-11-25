import type { Term } from "../schema";

const term: Term = {
  slug: "description-list",
  nameKo: "설명 목록",
  nameEn: "Description list (dl)",
  category: "components",
  subcategory: "content",
  aliases: ["정의 목록", "키 값 목록", "키-값 목록", "항목: 값 목록", "요약 목록", "정보 요약", "상세 정보 목록", "description list", "definition list", "dl", "key value list", "key-value pairs", "summary list"],
  tagline: "'이름: 값' 짝을 줄줄이 늘어놓은 정보 목록",
  summary:
    "'받는 사람: 김하나', '배송지: 서울시…', '결제: 카드'처럼 이름(키)과 값을 짝지어 늘어놓은 목록. HTML의 <dl>(설명 목록) 안에 이름은 <dt>, 값은 <dd>로 넣어 화면 낭독기가 짝을 알아듣게 한다. 영국 정부(GOV.UK) 디자인 시스템의 '요약 목록'이 바로 이것으로, 폼 끝 '입력한 내용 확인'이나 '마지막 수정일' 같은 정보를 보여 주고 줄마다 '바꾸기' 링크를 둔다. GOV.UK는 이름과 값이 짝인 정보에만 쓰고, 여러 열을 비교하는 자료는 표, 그냥 항목 나열은 <ul>·<ol>을 쓰라고 한다.",
  usage: [
    "주문·예약·신청서 '확인' 화면, 상품·파일의 상세 정보(크기·만든 날·소유자).",
    "줄마다 고치게 하려면 '바꾸기' 링크에 숨은 글로 무엇을 바꾸는지 붙인다('배송지 바꾸기').",
    "여러 항목의 같은 키를 나란히 비교하면 설명 목록이 아니라 데이터 표.",
  ],
  confusables: [
    { slug: "inline-edit", diff: "제자리 편집은 설명 목록의 값을 그 자리에서 입력칸으로 바꿔 고치게 한다(패턴플라이). 설명 목록 자체는 읽기 화면이다." },
    { slug: "data-table", diff: "데이터 표는 여러 항목을 같은 열에 맞춰 비교한다. 설명 목록은 한 대상의 '이름: 값' 짝을 위아래로 늘어놓는다." },
    { slug: "list", diff: "목록(<ul>·<ol>)은 같은 종류 항목의 나열이다. 설명 목록(<dl>)은 이름과 값이 짝을 이룬다." },
    { slug: "label", diff: "라벨은 입력칸에 붙어 '무엇을 넣는지' 알리는 이름이다. 설명 목록의 이름(<dt>)은 이미 정해진 값이 무엇인지 알린다 — 고칠 수 없는 읽기 화면이다." },
    { slug: "review-screen", diff: "검토 화면은 넣은 답을 항목: 값 목록으로 모아 보이고 줄마다 '바꾸기'를 단 화면 전체다(GOV.UK 예제는 요약 목록 summary list). 설명 목록은 그 안의 목록 부품이다." },
  ],
  prompts: {
    ko: "주문 확인 화면을 설명 목록으로 만들어 줘. <dl> 안에 줄마다 <div>로 <dt>(받는 사람·배송지·결제 수단)와 <dd> 값, 오른쪽 끝에 '바꾸기' 링크(숨은 글로 '배송지 바꾸기'). 넓은 화면은 이름 30% | 값 | 링크 세 칸, 390 폭에서는 이름 위·값 아래로 쌓아 줘.",
    en: "Build the order review screen as a description list: a <dl> with a <div> per row holding the <dt> (Recipient, Address, Payment) and its <dd> value, plus a 'Change' link at the end with hidden text ('Change address'). On wide screens use three columns (30% key | value | link); at 390px stack the key above the value.",
    wrong: [
      { text: "주문 정보를 표로 보여 줘", slug: "data-table", why: "머리줄과 열이 있는 표가 나와 한 주문의 정보가 '열 하나·줄 하나'로 어색하게 갇힌다. 이름: 값 짝이면 '설명 목록(dl)'." },
      { text: "주문 정보 목록으로 보여 줘", slug: "list", why: "글머리표 목록(<ul>)이 나와 '받는 사람'과 '김하나'의 짝이 화면 낭독기에 전달되지 않는다." },
    ],
  },
  anatomy: {
    markup: ["<dl> > <div>(줄) > <dt>이름 + <dd>값 (+ <dd>동작 링크).", "보기 배치는 CSS grid로 — <dl>의 줄 묶음 <div>는 HTML이 허용한다."],
    aria: ["<dt>/<dd>가 짝을 알려 주므로 role을 더 붙이지 않는다.", "'바꾸기' 링크마다 숨은 글로 대상 이름(sr-only '배송지')을 붙여 같은 이름 링크가 여러 개 되지 않게."],
    keyboard: ["키 조작은 없다. '바꾸기' 링크만 Tab으로 닿는다."],
  },
  sources: [
    { title: "MDN — <dl>: The Description List element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl" },
    { title: "GOV.UK Design System — Summary list", url: "https://design-system.service.gov.uk/components/summary-list/" },
    { title: "WCAG 2.2 — Understanding 1.3.1 Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" },
  ],
};

export default term;
