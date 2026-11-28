import type { Term } from "../schema";

const term: Term = {
  slug: "chart-axis",
  nameKo: "축(눈금·축 제목)",
  nameEn: "Axis / Axis labels / Ticks",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 축", "가로축", "세로축", "x축", "y축", "눈금", "축 제목", "축 레이블", "0 기준선", "축 끊김", "chart axis", "x-axis", "y-axis", "axis label", "axis title", "tick mark", "zero baseline"],
  tagline: "값을 재는 기준 자 — 눈금·축 제목·0 기준선",
  summary:
    "차트 가장자리에서 값이나 범주의 자리를 정해 주는 기준 자. 애플 HIG: 축은 표시들이 나타내는 데이터의 기준틀을 정하고, 눈금(tick)은 0·50%·100%처럼 중요한 값의 자리를 눈으로 찾게 돕는 기준점이다. GSS: 눈금 표시는 축 위에 일정한 간격으로 나오는 작은 표시. 클라우드스케이프: 축 제목은 축 레이블을 더 풀어 설명한다. 머티리얼: 레이블이 붙은 축은 보여 주는 데이터의 척도와 범위를 알린다.",
  kinds: {
    parent: "축",
    children: [
      { name: "축 제목", note: "'가입자(명)'처럼 무엇을 어떤 단위로 쟀는지(클라우드스케이프)." },
      { name: "눈금·눈금 레이블", note: "0, 50, 100처럼 익숙한 간격(애플 HIG)." },
      { name: "0 기준선", note: "0의 자리 선은 다른 격자선보다 진하게(ONS). 0 기준선이 강조를 더한다(클라우드스케이프)." },
      { name: "축 끊김", note: "축 일부를 물결선으로 바꿔 생략을 표시(카본). GSS는 막대 차트의 값 축을 끊지 말라고 한다." },
    ],
  },
  usage: [
    "막대·영역은 값 축을 0에서 시작한다 — 길이·넓이로 값을 읽기 때문(카본, GSS). 선·산점도는 잘라 시작해도 된다는 출처가 있다(카본·ONS·HIG).",
    "축 제목에 단위를 적는다. 눈금 숫자는 오른쪽 맞춤과 고정폭 숫자로 자릿수를 맞춘다(이 사전의 설명).",
    "보이는 축 글자는 장식으로 숨기고 값은 표시의 이름으로 준다(애플 HIG, 이 사전의 체험).",
  ],
  confusables: [
    { slug: "gridlines", diff: "격자선은 눈금에서 그림 영역을 가로질러 뻗은 연한 선이다. 축은 가장자리의 기준 자(눈금·레이블·제목)." },
    { slug: "reference-line", diff: "기준선(목표·평균·한계)은 의미 있는 값 하나에 긋는 선이다. 0 기준선은 축의 일부로, 값이 0인 자리를 나타낸다." },
  ],
  prompts: {
    ko: "매장 월 가입자 막대 차트의 세로축을 0부터 시작하고, 눈금은 0·25·50·75로, 위에 축 제목 '가입자(명)'·아래 '월'. 0 자리 선은 격자선보다 진하게, 눈금 숫자는 오른쪽 맞춤.",
    en: "On the monthly store sign-ups bar chart, start the Y axis at 0 with ticks at 0, 25, 50 and 75, add axis titles 'Sign-ups (people)' and 'Month', draw the zero line darker than the gridlines and right-align the tick labels.",
    wrong: [
      { text: "차이가 잘 보이게 세로축을 50부터 시작해 줘", slug: "bar-chart", why: "막대 차트는 0에서 시작해야 길이가 값과 맞는다. 잘라 시작하면 작은 차이가 몇 배로 보인다(이 사전의 체험)." },
    ],
  },
  anatomy: {
    markup: ["<svg> 안 축 선·눈금(<line>)·눈금 레이블·축 제목(<text>)(이 사전의 체험)."],
    aria: ["애플 HIG: 축 글자는 보조 기술에서 숨길 수 있다 — 값은 표시마다 이름으로. 이 사전의 체험은 축 묶음을 aria-hidden으로 둔다."],
    keyboard: ["축 자체는 조작하지 않는다."],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "Carbon Design System — Axes and labels", url: "https://carbondesignsystem.com/data-visualization/axes-and-labels/" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "ONS Service Manual — Axes and gridlines", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
  ],
};

export default term;
