import type { Term } from "../schema";

const term: Term = {
  slug: "chart",
  nameKo: "차트",
  nameEn: "Chart",
  category: "components",
  subcategory: "content",
  aliases: ["차트", "그래프", "막대그래프", "막대 차트", "선 그래프", "꺾은선 그래프", "도표", "chart", "graph", "bar chart", "line chart", "data visualization", "데이터 시각화"],
  tagline: "수치 여러 개를 막대·선·점으로 그려 흐름을 보이는 그림",
  summary:
    "값 여러 개를 막대·선·점 같은 표시(mark)로 그려 비교나 흐름을 한눈에 보이게 한다. 애플 HIG는 좋은 차트가 '데이터 가운데 핵심 몇 가지를 돋보이게 해 사람들이 통찰을 얻고 결정하게 돕는다'고 하고, 축·눈금·격자선·범례·제목으로 구성을 설명한다. 섀드씨엔 Chart는 Recharts 위에 만든 부품이고 accessibilityLayer를 켜면 '키보드 접근과 화면 낭독기 지원'이 붙는다. 애플 HIG는 핵심 메시지를 제목·부제로 요약하고, 색에만 기대지 말고, 핵심 정보를 조작해야만 보이게 하지 말라고 한다.",
  usage: [
    "막대는 범주끼리 비교하거나 하루 합계처럼 기간마다의 합을 보일 때, 선은 시간에 따른 변화와 추세를, 점은 두 속성의 관계와 튀는 값을 보일 때(애플 HIG).",
    "막대 차트는 세로축 아래 끝을 0으로 두면 막대 높이로 값을 어림하기 쉽다(애플 HIG).",
    "눈금 값은 0, 5, 10처럼 익숙한 수열로(애플 HIG).",
    "제목·부제로 차트의 핵심 메시지를 글로 요약한다 — VoiceOver 사용자에게 특히 중요하다(애플 HIG).",
  ],
  confusables: [
    { slug: "stat-card", diff: "통계 카드는 지표 하나를 큰 숫자로 보인다. 차트는 값 여러 개를 막대·선으로 그려 비교나 흐름을 보인다. 통계 카드 안에 작은 차트가 들어가기도 한다." },
    { slug: "data-table", diff: "데이터 표는 값을 글자로 줄과 칸에 늘어놓아 정확히 읽고 정렬한다. 차트는 같은 값을 그림으로 그려 흐름·차이를 한눈에 보인다." },
    { slug: "meter", diff: "미터는 범위 안의 값 하나를 막대 하나로 보인다. 차트는 값 여러 개를 함께 그린다." },
  ],
  prompts: {
    ko: "지난주 걸음 수를 요일별 막대 차트로 보여 줘. 세로축은 0부터, 눈금은 0·5,000·10,000·15,000. 위에 제목 '지난주 걸음 수'와 가장 많은 날을 적은 부제. 막대마다 '목요일 12,400걸음'처럼 읽히는 이름을 주고, 막대 묶음에는 ←/→로 막대 사이를 옮겨 값을 보이게. 고른 막대는 색과 함께 값 글로도 표시.",
    en: "Show last week's steps as a bar chart by weekday. Y axis from 0 with ticks at 0, 5,000, 10,000 and 15,000. A title 'Steps last week' and a subtitle naming the busiest day. Give each bar a readable name such as 'Thursday, 12,400 steps', and let ←/→ move between bars to show their values. Mark the selected bar with its value as text, not color alone.",
    wrong: [
      { text: "걸음 수 숫자 카드 만들어 줘", slug: "stat-card", why: "큰 숫자 하나만 나온다. 요일별로 비교하려면 '막대 차트'." },
      { text: "걸음 수 진행 막대 넣어 줘", slug: "progress-bar", why: "작업 진행률 막대 하나가 나온다. 값 여러 개를 그리려면 '차트'." },
    ],
  },
  anatomy: {
    markup: [
      "표시(mark)·축·눈금·격자선·범례·제목·부제·주석 (애플 HIG 구성).",
      "웹에서는 <svg>로 그리고, 섀드씨엔은 Recharts 부품을 그대로 조합한다.",
      "색은 --chart-1, --chart-2 같은 CSS 변수로 정하고 다크 모드 값을 따로 둔다(섀드씨엔).",
    ],
    aria: [
      "차트는 그림 하나에 이름 하나인 이미지와 달리, 중요한 표시마다 이름이 필요한 경우가 많다(애플 HIG).",
      "이름은 '6/6'보다 '6월 6일'처럼 풀어 쓰고, 색이 아니라 무엇을 나타내는지 적는다(애플 HIG).",
      "보이는 축·눈금 글자는 보조 기술에서 숨긴다 — 값은 표시의 이름으로 얻는다(애플 HIG). 이 사전의 체험은 축 글자를 aria-hidden으로 둔다.",
      "섀드씨엔은 accessibilityLayer로 키보드 접근과 화면 낭독기 지원을 켠다.",
    ],
    keyboard: [
      "애플 HIG: 키보드로 다닐 때 X축을 따라가는 식으로 논리적이고 예측 가능한 길을 준다.",
      "이 사전의 체험: 막대 묶음에 Tab 한 번, ←/→로 이웃 막대, Home/End로 처음·끝 막대.",
    ],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "shadcn/ui — Chart", url: "https://ui.shadcn.com/docs/components/base/chart" },
  ],
};

export default term;
