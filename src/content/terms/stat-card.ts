import type { Term } from "../schema";

const term: Term = {
  slug: "stat-card",
  nameKo: "통계 카드",
  nameEn: "Stat card (KPI card)",
  category: "components",
  subcategory: "content",
  aliases: ["지표 카드", "KPI 카드", "숫자 카드", "요약 숫자 카드", "스탯 카드", "핵심 지표 카드", "통계 타일", "stat card", "kpi card", "metric card", "statistic", "big number", "scorecard"],
  tagline: "핵심 숫자 하나와 변화량을 크게 보여 주는 카드",
  summary:
    "'오늘 매출 1,240만 원 ▲ 12% (지난주보다)'처럼 지표 이름 · 큰 숫자 · 비교 기간 대비 변화를 한 카드에 담은 것. 대시보드 맨 위에 서너 장을 나란히 두어 지금 상태를 한눈에 보게 한다. 카본 디자인 시스템은 발표용 대시보드가 사업 문제와 관련된 핵심 성과 지표(KPI)의 현재 상태를 보여 준다고 하며, 꼭 필요하지 않은 지표는 줄이라고 한다. 오름·내림을 초록·빨강만으로 알리면 색을 구별하기 어려운 사람이 놓치므로 ▲/▼ 모양과 '올랐어요' 같은 글을 함께 쓴다(WCAG 1.4.1).",
  usage: [
    "대시보드·관리자 첫 화면 맨 위 핵심 숫자 3~4개(매출·주문 수·방문자·전환율).",
    "숫자에는 무엇과 비교했는지('지난주보다')를 꼭 붙인다 — 비교 없는 숫자는 좋은지 나쁜지 알 수 없다.",
    "오름이 늘 좋은 것은 아니다(반품률·오류 수). 좋고 나쁨의 색은 방향이 아니라 뜻에 맞춘다.",
    "카본은 대시보드의 KPI를 '숫자 하나와 한 낱말 설명'으로 정의한다. 숫자 옆 작은 추이는 스파크라인, 도넛 차트 가운데의 합계도 같은 요약 숫자(클라우드스케이프)다.",
  ],
  confusables: [
    { slug: "card", diff: "일반 카드는 사진·제목·요약으로 대상 하나를 소개한다. 통계 카드는 숫자 하나와 그 변화를 크게 보여 주는 카드의 한 종류다." },
    { slug: "dashboard-layout", diff: "대시보드 레이아웃은 지표·그래프·표를 한 화면에 배치한 화면 유형이다. 통계 카드는 그 화면 위쪽에 놓이는 숫자 카드 한 장이다." },
    { slug: "count-up", diff: "카운트 업은 숫자가 0부터 올라가는 움직임 효과다. 통계 카드는 그 숫자를 담는 카드로, 움직임 없이도 성립한다(움직임 줄이기 설정이면 최종 값만)." },
    { slug: "chart", diff: "차트는 값 여러 개를 막대·선으로 그려 비교나 흐름을 보인다. 통계 카드는 지표 하나를 큰 숫자로 보인다." },
    { slug: "sparkline", diff: "스파크라인은 숫자 옆에 넣는 축 없는 작은 추이 그림이다. 통계 카드는 지표 하나를 큰 숫자로 — 둘을 함께 쓰는 일이 많다." },
  ],
  prompts: {
    ko: "관리자 첫 화면 위에 통계 카드 3장(매출·주문·방문자)을 나란히 놓아 줘. 카드마다 회색 지표 이름, 32px 굵은 숫자(tabular-nums), 아래 '▲ 12% 지난주보다'. 오름·내림은 색만이 아니라 ▲/▼와 숨은 글 '올랐어요'로도 알리고, '오늘·이번 주' 기간 전환 버튼을 위에 둬.",
    en: "Put three stat cards (Revenue, Orders, Visitors) side by side at the top of the admin home. Each card: a gray metric name, a bold 32px number (tabular-nums), and '▲ 12% vs last week' below. Show up/down with ▲/▼ and hidden text 'up', not color alone, and add a 'Today / This week' period switch above.",
    wrong: [
      { text: "매출을 대시보드로 보여 줘", slug: "dashboard-layout", why: "그래프·표가 있는 화면 전체 구성이 나온다. 숫자 하나를 크게 보이는 카드면 '통계 카드(KPI 카드)'." },
      { text: "매출 숫자 카운트 업으로 보여 줘", slug: "count-up", why: "숫자가 올라가는 움직임만 정해지고 비교 기간·변화량이 빠진다." },
    ],
  },
  anatomy: {
    markup: ["카드(<section> 또는 <li>) 안에 지표 이름(제목) · 숫자 · 변화(▲/▼ + % + 비교 기간).", "숫자는 font-variant-numeric: tabular-nums로 자리가 흔들리지 않게."],
    aria: ["▲/▼는 aria-hidden, 대신 숨은 글 '지난주보다 12% 올랐어요'.", "기간을 바꿔 숫자가 바뀌면 카드마다 알리지 말고 '이번 주 기준으로 바꿨어요' 한 번만 role=\"status\"."],
    keyboard: ["카드 자체는 키 조작이 없다. 상세로 가는 링크·기간 버튼만 Tab으로 닿는다."],
  },
  sources: [
    { title: "Carbon Design System — Dashboards", url: "https://carbondesignsystem.com/data-visualization/dashboards/" },
    { title: "Ant Design — Statistic", url: "https://ant.design/components/statistic" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
    { title: "WCAG 2.2 — Understanding 1.4.1 Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
  ],
};

export default term;
