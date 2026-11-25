import type { Term } from "../schema";

const term: Term = {
  slug: "pareto-principle",
  nameKo: "파레토 법칙",
  nameEn: "Pareto principle",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["파레토 법칙", "파레토 원리", "Pareto principle", "80/20 법칙", "80/20 rule"],
  tagline: "결과의 대부분은 원인의 일부에서 나온다",
  summary:
    "많은 일에서 결과의 약 80%가 원인의 20%에서 나온다는 원리(Laws of UX). '80/20 법칙'이라고도 한다(NN/g·IxDF). 이탈리아 경제학자 빌프레도 파레토(Vilfredo Pareto)가 19세기 후반 이탈리아 땅의 80%를 인구 20%가 가진 것을 본 데서 왔고, NN/g에 따르면 20세기에 경영 컨설턴트 조지프 주란(Joseph Juran)이 '중요한 소수'에 노력을 쏟자는 뜻으로 이 이름을 퍼뜨렸다.",
  usage: [
    "80/20은 정확한 비율이 아니다: NN/g는 데이터가 꼭 80/20으로 나뉜다는 보장이 없다고 쓴다 — 웹 페이지 5%가 조회 67%를 차지하거나, 많은 소셜 미디어에서 사용자 1%가 글 90%를 쓰기도 한다. 중요한 건 정확한 숫자가 아니라 쏠림의 크기이고, 이 원리는 언제·왜 쏠리는지 예측하거나 설명하지 않는다.",
    "UX에서(NN/g): 분석 데이터를 파레토 차트(큰 순서로 놓은 막대 + 누적 비율 선)로 그려, 지표의 대부분을 만드는 소수 — 예: 부정 피드백의 86%를 만든 기능 3개 — 에 먼저 힘을 쏟는다. IxDF 예: 호텔 예약 사이트 LateRooms는 사용자 98.6%가 메뉴를 쓰지 않는 것을 보고 첫 화면을 검색 중심으로 바꿨다.",
    "20%만 보는 함정(NN/g): 주란도 나중에 '중요한 소수와 사소한 다수'를 '중요한 소수와 쓸모 있는 다수'로 고쳤다. 20%에만 오래 매달리면 몇몇 지표만 과하게 다듬게 되니, 나머지 경험을 살필 여력도 남긴다.",
  ],
  confusables: [
    { slug: "dashboard-layout", diff: "대시보드 레이아웃은 지표 카드·차트를 한 화면에 배치하는 패턴이고, 파레토 법칙은 그중 어떤 소수의 지표·기능이 대부분의 가치를 내는지 가려 앞에 두게 돕는 원리다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "지난 30일 화면별 조회 수로 파레토 차트를 만들어 줘. 화면을 조회 수가 큰 순서로 놓은 막대와 누적 비율 선을 한 그래프에 그리고, 누적 80%에 닿는 지점에 세로 표시를 넣어 그 앞 화면들을 '먼저 살펴볼 후보' 표로 따로 뽑아 줘. 같은 값을 표로도 보여 줘.",
    en: "Build a Pareto chart from page views per screen over the last 30 days: bars sorted from largest plus a cumulative-percentage line on one chart, a vertical marker where the cumulative line reaches 80%, and a separate 'look at first' table of the screens before it. Show the same values as a table too.",
    wrong: [
      { text: "기능 20%만 남기고 나머지는 다 지워 줘", why: "NN/g는 20%에만 매달리는 것을 함정으로 꼽는다. 덜 쓰이는 기능도 누군가에게는 필요하고, 모아 보면 큰 영향을 줄 수 있다." },
      { text: "대시보드에 지표 카드를 깔아 줘", slug: "dashboard-layout", why: "배치 패턴을 만드는 요청이다. 파레토 법칙은 어느 지표가 중요한지 고르는 기준이다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 우선순위를 정하는 원리다. 화면에서는 많이 쓰는 기능을 앞에 두는 배치, 분석 화면의 파레토 차트(막대 + 누적 선)로 나타난다."],
    aria: ["차트는 그림만으로 전하지 않는다 — 같은 값을 표나 글('상위 3개 기능이 사용의 82%')로도 준다."],
    keyboard: ["키 조작은 없다. 많이 쓰는 기능이 앞에 있으면 키보드 사용자도 Tab을 덜 누른다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Laws of UX — Pareto Principle", url: "https://lawsofux.com/pareto-principle/" },
    { title: "Nielsen Norman Group — Prioritize Quantitative Data with the Pareto Principle", url: "https://www.nngroup.com/articles/pareto-principle/" },
    { title: "Interaction Design Foundation — Pareto Principle", url: "https://ixdf.org/literature/topics/pareto-principle" },
  ],
};

export default term;
