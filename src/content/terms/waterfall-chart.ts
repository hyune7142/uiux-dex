import type { Term } from "../schema";

const term: Term = {
  slug: "waterfall-chart",
  nameKo: "워터폴 차트(폭포 차트)",
  nameEn: "Waterfall chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["워터폴 차트", "폭포 차트", "브리지 차트", "증감 누적 막대", "waterfall chart", "bridge chart", "cascade chart"],
  tagline: "시작값이 늘고 줄어 끝값이 되는 과정을 떠 있는 막대로",
  summary:
    "시작값에서 늘어나고 줄어드는 항목을 차례로 더해 끝값에 이르는 과정을, 앞 막대 끝에서 떠 있는 막대로 보이는 차트. 모닝스타 디자인 시스템: 처음 값이 양·음의 기여를 거쳐 늘거나 줄어 마지막 값에 이르는 과정을 보이며, 두 시점 사이 변화를 무엇이 이끄는지 쉽게 이해하게 한다 — 처음과 마지막 막대는 0에서 시작하는 값, 가운데 막대는 앞 막대에 이어 늘고 준 값. FT: 일부 구성 요소가 음수인 부분-전체 관계에 쓸모 있고, 예산처럼 흐름을 따라 데이터의 순서를 보이도록 만들어졌다.",
  usage: [
    "매출에서 영업이익까지, 지난달 잔액에서 이번 달 잔액까지처럼 '무엇 때문에 이만큼 바뀌었나'를 보일 때.",
    "늘어남·줄어듦·합계를 다른 색으로, 막대 사이를 연결선으로 이으면 흐름이 읽힌다(이 사전의 체험).",
    "합계 막대(처음·끝)는 0에서 시작한다(모닝스타).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "막대 차트는 모든 막대가 0에서 시작해 범주끼리 크기를 비교한다. 워터폴은 가운데 막대가 앞 막대 끝에서 떠 있어 증감의 누적을 보인다." },
  ],
  prompts: {
    ko: "이번 달 매출 500에서 원가 −200·인건비 −120·마케팅 −60·기타 수익 +30을 거쳐 영업이익 150에 이르는 워터폴 차트를 그려 줘. 처음·끝 막대는 회색으로 0부터, 늘어남은 파랑·줄어듦은 주황으로 앞 막대 끝에서 떠 있게, 막대 사이 점선 연결선. 막대 이름에 증감과 누계.",
    en: "Draw a waterfall chart from revenue 500 through cost −200, payroll −120, marketing −60 and other income +30 to operating profit 150. Start and end bars in grey from 0, increases blue and decreases orange floating from the previous bar's end, dotted connectors between bars, and each bar named with its change and running total.",
    wrong: [
      { text: "항목별 금액 막대 차트로", slug: "bar-chart", why: "모든 막대가 0에서 시작해 어떻게 쌓여 끝값이 됐는지 안 보인다. 증감의 누적이면 '워터폴 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 막대(<rect>)마다 [앞 누계, 새 누계] 구간, 막대 사이 연결선(<line>)(이 사전의 체험)."],
    aria: ["막대마다 '원가 −200, 누계 300' 이름(role=img)(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 막대 묶음에 Tab 한 번, ←/→로 다음 막대."],
  },
  sources: [
    { title: "Morningstar Design System — Waterfall", url: "https://design.morningstar.com/systems/data-visualization/common-charts/waterfall" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
  ],
};

export default term;
