import type { Term } from "../schema";

const term: Term = {
  slug: "dashboard-layout",
  nameKo: "대시보드 레이아웃",
  nameEn: "Dashboard layout",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["대시보드", "대쉬보드", "현황판", "관리자 첫 화면", "dashboard", "dashboard layout", "admin dashboard", "KPI 화면"],
  tagline: "핵심 숫자·그래프를 한 화면에 모아 한눈에 보는 화면",
  summary:
    "목표를 이루는 데 필요한 핵심 정보(숫자·그래프·처리할 일)를 한 화면에 모아 훑어보게 만든 화면. 닐슨 노먼 그룹(페이지 라우브하이머, 2017)은 대시보드를 '사용자가 바로 행동할 수 있는 정보를 한눈에 전하는, 한 화면에 모은 데이터 시각화 모음'으로 보고, 지금 바로 대응하는 운영용과 나중에 판단하는 분석용으로 나눈다. 길이·위치(막대·꺾은선)가 가장 빨리 읽히고, 원·도넛·3D 그래프와 색으로만 크기를 나타내는 것은 느리게 읽힌다. 흔한 배치는 맨 위 핵심 숫자(지표 카드) 한 줄 → 큰 그래프 → 표·목록 순서다.",
  usage: [
    "관리자·매출·서비스 상태 화면처럼 여러 숫자를 매일 확인하는 사람의 첫 화면.",
    "가장 중요한 숫자를 위·앞쪽(왼쪽)에 둔다 — 읽는 순서로 중요도를 정하는 것은 애플 HIG 배치 원칙과 같다. 기간(7일·30일) 같은 공통 거르기는 맨 위에 하나.",
    "숫자에는 비교 기준(지난주 대비 ▲12%)을 붙이고, 색만으로 좋고 나쁨을 알리지 않는다(화살표·글자 함께).",
    "대시보드 종류의 이름은 출처마다 다르다 — NN/g: 운영형(operational, 시간을 다투는 일 중에 중요한 정보를 빨리 전함)·분석형(analytical, 분석·결정에 쓸 정보를 한눈에), 카본: 발표형(presentation)·탐색형(exploration, 찾기·정렬·거르기·롤업·드릴다운).",
  ],
  confusables: [
    { slug: "bento-grid", diff: "벤토 그리드는 크기가 다른 타일로 기능을 소개하는 배치 방식이다. 대시보드 레이아웃은 실제 데이터 숫자·그래프를 매일 보는 화면 유형으로, 벤토 모양 타일을 배치에 쓰기도 한다." },
    { slug: "sidebar-layout", diff: "사이드바는 화면 옆 구역 메뉴다. 대시보드는 그 메뉴로 고른 첫 화면의 내용(지표·그래프)이다." },
    { slug: "stat-card", diff: "통계 카드는 이 화면 위쪽에 놓이는 숫자 하나 + 변화량 카드 한 장이다. 대시보드는 그런 카드·그래프·표를 배치한 화면 전체다." },
    { slug: "pareto-principle", diff: "파레토 법칙은 결과의 대부분이 소수의 원인에서 나온다는 원리다. 대시보드에 무엇을 앞에 둘지 고를 때, 사용·가치의 대부분을 내는 소수의 지표를 가리는 기준이 된다 — 이 사전의 설명." },
    { slug: "small-multiples", diff: "작은 배수는 한 질문에 대해 같은 차트를 묶음별로 나눈 한 덩어리다. 대시보드는 서로 다른 지표·차트를 한 화면에 모은다." },
  ],
  prompts: {
    ko: "매출 대시보드 화면을 만들어 줘. 맨 위 기간 선택(7일·30일), 그 아래 지표 카드 4개(매출·주문·방문·전환율, 각 카드에 지난 기간 대비 ▲▼와 % 글자), 그 아래 왼쪽 3분의 2는 일별 매출 막대그래프, 오른쪽 3분의 1은 처리할 주문 목록. 좁은 화면에선 지표 카드 2×2, 그래프, 목록 순서로 쌓고, 색만으로 오르내림을 표시하지 마.",
    en: "Build a sales dashboard: a period selector (7 days / 30 days) at the top, then four KPI cards (revenue, orders, visits, conversion rate, each with ▲▼ and a % change versus the previous period), then a daily revenue bar chart in the left two-thirds and a list of orders to handle in the right third. On narrow screens stack the KPI cards 2×2, then the chart, then the list, and never show up/down with color alone.",
    wrong: [
      { text: "기능 소개를 대시보드처럼 꾸며 줘", slug: "bento-grid", why: "데이터 없는 소개 타일이면 '벤토 그리드'. 대시보드는 실제 숫자를 보여 주는 화면이다." },
      { text: "숫자를 원그래프로 다 보여 줘", why: "원·도넛 그래프는 크기 비교가 느리다. 막대·꺾은선으로 요청한다(닐슨 노먼 그룹)." },
    ],
  },
  anatomy: {
    markup: [
      "<main> 안에 제목(h1) + 거르기 + 지표 카드 목록(<ul>, 카드마다 이름·값·변화) + 그래프 구역(제목 달린 <section>) + 표(<table>).",
      "CSS Grid로 카드 줄 repeat(auto-fit, minmax(180px, 1fr)), 아래 줄 2fr 1fr.",
    ],
    aria: [
      "그래프는 그림만으로 두지 않는다 — 제목과 요약 글(또는 같은 데이터의 표)을 함께 준다.",
      "기간을 바꿔 숫자가 바뀌면 바뀐 요약을 role=\"status\"로 알린다. 오르내림은 ▲▼와 글자로도 표시한다(WCAG 1.4.1).",
    ],
    keyboard: ["거르기(기간 선택)·표·목록 링크를 Tab으로 위→아래 순서대로 지난다. 그래프에 조작이 있다면 키보드로도 같은 값을 얻게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
    { title: "Apple HIG — Layout (중요도 순서로 배치)", url: "https://developer.apple.com/design/human-interface-guidelines/layout" },
    { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    { title: "Carbon Design System — Dashboards", url: "https://carbondesignsystem.com/data-visualization/dashboards/" },
  ],
};

export default term;
