import type { Term } from "../schema";

const term: Term = {
  slug: "chart-annotation",
  nameKo: "주석(차트 주석)",
  nameEn: "Chart annotation",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 주석", "주석", "차트 메모", "점 주석", "범위 주석", "chart annotation", "annotation", "point annotation", "range annotation"],
  tagline: "차트 위 특정 점·시점·구간에 짧은 설명을 단 글",
  summary:
    "차트의 특정 점·시점·구간 옆에 무슨 일이 있었는지 짧게 적은 글과 표시. 카본: 추세·평균·봉우리·골을 강조하고 추가 정보를 준다. ONS: 점 주석으로 특정 데이터 점에 대해 말하고, 음영 범위로 특정 기간이나 값 범위를 강조한다. 머티리얼: 데이터 점·튀는 값·눈여겨볼 내용을 강조한다. 애플 HIG: 설명하는 제목·부제·주석이 차트의 가장 중요한 정보를 돋보이게 한다.",
  kinds: {
    parent: "주석",
    children: [
      { name: "점 주석", note: "데이터 점 하나에(ONS)." },
      { name: "선 주석", note: "축 위 특정 시점이나 한계 값에 선을 긋고 이름(ONS)." },
      { name: "범위(띠) 주석", note: "기간·값 범위를 음영으로(ONS)." },
    ],
  },
  usage: [
    "봉우리·골이 '왜' 생겼는지(행사·개편·장애) 차트 안에서 알릴 때.",
    "짧게 — ONS는 약 50자(10~12낱말)·한 문장으로, 관련된 자리에 가깝게 두라고 한다.",
    "그림 안 글은 화면 낭독기가 못 읽을 수 있어 같은 내용을 글로도 둔다(이 사전의 체험).",
  ],
  confusables: [
    { slug: "callout", diff: "콜아웃은 페이지 본문 안에 놓이는 안내 상자다. 차트 주석은 차트의 특정 점·구간에 붙는 짧은 글." },
    { slug: "reference-line", diff: "기준선은 목표·평균처럼 축 위 값 하나에 긋는 선이다. 주석은 사건·이유를 적는 글이 주인공(선 주석은 둘이 겹친다)." },
  ],
  prompts: {
    ko: "웹 월 가입자 선 차트에 주석 셋을 달아 줘: 5월 점에 동그라미와 '할인 메일 발송', 3월에 세로 점선과 '앱 개편', 4~5월에 연한 띠와 '봄 행사 기간'. 주석 글은 50자 안쪽, 같은 내용을 차트 아래 숨은 목록으로도.",
    en: "Add three annotations to the web sign-ups line chart: a circle and 'Discount email sent' on May, a dashed vertical line labelled 'App redesign' at March, and a light band 'Spring promo' over April–May. Keep each under 50 characters and repeat them in a visually hidden list below.",
    wrong: [
      { text: "5월에 콜아웃 박스 띄워 줘", slug: "callout", why: "페이지 안 안내 상자가 차트 밖에 나올 수 있다. 차트 위 특정 점의 설명은 '차트 주석(점 주석)'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 안 <circle>·<line>·<rect>(띠) + <text>(이 사전의 체험)."],
    aria: ["그림 안 주석 글은 aria-hidden, 같은 내용을 화면에 안 보이는 목록으로(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "Carbon Design System — Dashboards", url: "https://carbondesignsystem.com/data-visualization/dashboards/" },
    { title: "ONS Service Manual — Annotations", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/annotations" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
  ],
};

export default term;
