import type { Term } from "../schema";

const term: Term = {
  slug: "step-indicator",
  nameKo: "단계 표시기",
  nameEn: "Step indicator (progress stepper)",
  category: "components",
  subcategory: "navigation",
  aliases: ["단계 표시", "진행 단계", "단계 진행 표시", "프로그레스 스테퍼", "단계 스테퍼", "가입 단계 표시", "1 2 3 단계", "step indicator", "progress stepper", "steps", "wizard steps", "progress tracker"],
  tagline: "여러 단계 절차에서 지금 몇 번째 단계인지 보여 주는 줄",
  summary:
    "가입·주문·신청처럼 여러 화면으로 나눈 절차에서 '① 정보 입력 — ② 배송 — ③ 결제' 단계 이름을 늘어놓고 끝낸 단계·지금 단계·남은 단계를 보여 주는 표시. 머티리얼·여러 라이브러리는 이것을 '스테퍼(stepper)'라고 불러, 숫자를 −/+로 늘리는 '스테퍼(수량 입력)'와 이름이 똑같다 — AI에게는 '단계 표시기' 또는 'progress stepper'라고 말한다. 카본은 '진행 표시기(progress indicator)'라 부르며 기본은 보기 전용, 원하면 끝낸 단계를 눌러 돌아가게 한다.",
  usage: [
    "3~5단계로 나뉜 가입·결제·신청서에서 어디까지 왔고 얼마나 남았는지 알릴 때.",
    "단계 이름은 짧게('배송'), 지금 단계는 색 + 굵기 + '(현재)' 글로. 색만으로 구분하지 않는다.",
    "끝낸 단계로만 돌아갈 수 있게 하고, 아직 안 한 단계로 건너뛰게 하지 않는다.",
  ],
  confusables: [
    { slug: "stepper", diff: "이름이 같은 '스테퍼'지만 그쪽은 숫자를 −/+로 1씩 바꾸는 입력이다. 단계 표시기는 여러 단계 절차의 위치를 보여 주는 탐색 표시다." },
    { slug: "progress-bar", diff: "진행 막대는 '몇 %'를 채워 보여 줄 뿐 단계 이름이 없다. 단계 표시기는 단계마다 이름이 있고 지금 단계를 가리킨다." },
    { slug: "breadcrumb", diff: "브레드크럼은 사이트 구조에서 '위 단계 경로'(홈 > 가전)를 보여 준다. 단계 표시기는 절차의 '앞뒤 순서'(정보 → 배송 → 결제)를 보여 준다." },
    { slug: "page-indicator", diff: "페이지 표시점은 이름 없는 점으로 '몇 번째 장'인지만 알린다. 단계 표시기는 단계 이름과 끝냄·현재·남음 상태가 있다." },
    { slug: "timeline", diff: "타임라인은 이미 일어난 일과 그 시각을 기록한다. 단계 표시기는 앞으로 할 단계와 지금 위치를 보여 준다." },
    { slug: "wizard", diff: "위저드는 입력을 단계별 화면으로 나눠 이전·다음으로 이끄는 흐름 전체다. 단계 표시기는 그 위에서 지금 몇 번째 단계인지 보여 주는 줄 하나다." },
    { slug: "task-list-screen", diff: "작업 목록 화면은 여러 작업과 각 상태(완료·시작 전)를 늘어놓고 가능하면 아무 순서로 하게 한다(GOV.UK). 단계 표시기는 순서대로 가는 절차의 지금 위치를 보여 준다." },
    { slug: "uniform-connectedness", diff: "연결성은 선으로 이어진 것을 한 묶음으로 보는 지각 원리다. 이 사전의 설명: 단계 사이의 선이 단계를 한 흐름으로 묶어 보이게 한다." },
  ],
  prompts: {
    ko: "주문 절차 위에 단계 표시기(progress stepper)를 만들어 줘. '1 장바구니 · 2 배송 · 3 결제' 세 단계를 <ol>로, 끝낸 단계는 ✓와 함께 그 단계로 돌아가는 링크, 지금 단계는 aria-current=\"step\" + 굵게 + 파란 원, 남은 단계는 회색 글(링크 아님). 숫자 증감 스테퍼가 아니야.",
    en: "Add a step indicator (progress stepper) above checkout: three steps '1 Cart · 2 Shipping · 3 Payment' as an <ol>. Completed steps show a ✓ and link back to that step, the current step has aria-current=\"step\", bold text and a blue circle, upcoming steps are gray text (not links). Not a numeric stepper input.",
    wrong: [
      { text: "결제 단계에 스테퍼 넣어 줘", slug: "stepper", why: "−/+ 버튼이 달린 숫자 입력이 나올 수 있다. 단계 위치 표시면 '단계 표시기(progress stepper)'라고 말한다." },
      { text: "주문 진행률 표시해 줘", slug: "progress-bar", why: "가로 막대가 % 만큼 차는 진행 막대가 나와 단계 이름이 안 보인다." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label=\"주문 단계\"> > <ol> > <li>마다 번호 원 + 단계 이름. 사이를 잇는 선은 장식.",
      "끝낸 단계는 <a>(돌아가기), 지금·남은 단계는 글자만.",
    ],
    aria: [
      "지금 단계에 aria-current=\"step\". 끝냄·남음은 '(완료)'·'(남음)' 숨은 글로 함께 읽힌다.",
      "단계가 바뀌면 새 화면 제목(h1)으로 초점을 옮기고, 문서 제목에도 '2/3단계'를 넣는다.",
    ],
    keyboard: ["끝낸 단계 링크만 Tab으로 닿는다. 카본처럼 단계 자체를 버튼으로 만들면 ←/→로 옮기는 변형도 있다."],
  },
  sources: [
    { title: "Carbon Design System — Progress indicator", url: "https://carbondesignsystem.com/components/progress-indicator/usage/" },
    { title: "W3C WAI Tutorials — Multi-page Forms", url: "https://www.w3.org/WAI/tutorials/forms/multi-page/" },
    { title: "MDN — aria-current", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current" },
  ],
};

export default term;
