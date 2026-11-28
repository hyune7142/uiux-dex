import type { Term } from "../schema";

const term: Term = {
  slug: "preattentive-attributes",
  nameKo: "전주의 시각 속성",
  nameEn: "Preattentive visual properties",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["전주의 시각 속성", "전주의 속성", "전주의 처리", "preattentive visual properties", "preattentive attributes", "preattentive processing", "preattentive features"],
  tagline: "찾아보기 전에 먼저 튀어 보이는 색·모양·길이·위치",
  summary:
    "주의를 다 기울이지 않아도 아주 빨리 지각되는 시각 속성. NN/g는 같은 길이의 선들 사이 더 긴 선 하나가 찾아볼 필요 없이 '튀어 나오는' 처리를 전주의 처리(preattentive processing)라 하고, 길이·면적·각도·2차원 위치·색을 예로 든다. IxDF는 콜린 웨어(Colin Ware)의 『Information Visualization: Perception for Design』을 따라 색·형태·움직임·공간 위치 네 가지로 나누고, 의식적 노력 없이 500밀리초 안에 처리된다고 쓴다.",
  table: {
    head: ["속성(IxDF·웨어)", "세부", "쓰임"],
    rows: [
      ["색", "색상, 채도·밝기(세기)", "범주를 가르거나 하나를 튀게 — 크기·순서를 나타내기엔 부적합(NN/g)"],
      ["형태", "길이·크기·모양·기울기·곡률·덧붙인 표시·개수·공간 묶음 등", "길이는 양의 비교에 정확(NN/g)"],
      ["움직임", "깜빡임, 움직임", "주의를 끌지만 금방 성가시고 산만해진다(IxDF)"],
      ["공간 위치", "2차원 위치, 입체 깊이, 볼록·오목", "2차원 위치는 양의 비교에 정확(NN/g)"],
    ],
  },
  usage: [
    "모든 속성이 똑같지는 않다. 큰 네모 하나는 바로 눈에 띄지만 얼마나 큰지는 잘 못 잰다. 반면 길이와 2차원 위치는 비교가 정확해 막대그래프·선그래프·산점도가 빨리 읽힌다. 면적·각도에 기대는 원그래프·도넛·게이지는 양을 빨리·정확히 읽기 어렵다(NN/g, Cleveland & McGill 1985).",
    "색은 강력하지만 순서가 없어 수치를 나타내는 데 쓰지 않는다. 색을 구분하기 어려운 사람이 있으니(NN/g: 일반 인구의 최대 4.5%) 색은 모양·묶음을 거드는 둘째 단서로 쓴다(NN/g, WCAG 1.4.1).",
    "움직임은 주의를 잘 끌지만 쉽게 성가셔지고, 광고에 너무 쓰여 왔다(IxDF). 어떤 속성 조합이 가장 잘 먹히는지는 합의가 없으니 사용자와 시험해 본다(IxDF).",
    "차트 고르기에 옮기면: NN/g는 길이를 견주는 데 아주 능숙하고 2차원 위치도 정확히 어림한다고 한다 — 그래서 수량 비교는 막대(길이)·산점도(위치)가 원(각도)보다 낫다.",
  ],
  confusables: [
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 하나만 다른 것이 '기억'에 더 잘 남는다는 것이고, 전주의 시각 속성은 그 다름이 찾아보기 전에 '지각'되는 색·모양·길이·위치 같은 성질이다. 이 사전의 설명: 전주의 속성으로 다르게 하면 그 하나가 먼저 눈에 띈다." },
    { slug: "badge", diff: "배지는 아이콘 귀퉁이의 작은 숫자·상태 표시 UI이고, 전주의 시각 속성은 그 표시가 찾아보기 전에 눈에 띄게 하는 색·모양·위치 같은 성질이다. 이 사전의 설명: 배지는 색만이 아니라 모양·위치로도 튀어야 한다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 여러 요소를 중요도 순으로 읽히게 짜는 배치이고, 전주의 시각 속성은 그 순서를 만드는 재료(색·크기·위치)다. 이 사전의 설명." },
  ],
  prompts: {
    ko: "서버 상태 대시보드에 전주의 속성을 써 줘. 서버 20대를 같은 크기 회색 원으로 늘어놓고, 응답이 늦는 서버만 빨간 삼각형과 '느림' 글자로 바꿔 찾아보지 않아도 튀게 해 줘. 응답 시간 비교는 원 크기가 아니라 같은 기준선에서 시작하는 가로 막대 길이로 보여 줘.",
    en: "Use preattentive attributes on the server-status dashboard: show 20 servers as identical grey circles and change only the slow ones to a red triangle with a 'Slow' label so they pop out without searching. Compare response times with horizontal bar lengths from a common baseline, not circle sizes.",
    wrong: [
      { text: "느린 서버는 빨간색으로만 표시해 줘", why: "색만으로는 색을 구분하기 어려운 사람이 못 본다. 모양·글자를 함께 바꾼다(WCAG 1.4.1, NN/g)." },
      { text: "응답 시간 비교를 도넛 차트로 보여 줘", why: "면적·각도는 양을 빨리·정확히 읽기 어렵다. 길이·위치(막대·선)가 낫다(NN/g)." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 지각의 성질이다. 화면에서는 색·모양·크기·길이·위치의 차이로 나타난다 — 튀게 할 것 하나에만 쓴다."],
    aria: [
      "튀어 보이는 차이는 화면 낭독기에 전해지지 않으니 같은 뜻을 글(이름표·상태 글)로도 준다.",
      "WCAG 1.4.1: 색만으로 정보를 전하지 않는다. 의미를 가진 그래픽은 바탕과 3:1 이상 대비(WCAG 1.4.11).",
    ],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Interaction Design Foundation — Preattentive Visual Properties", url: "https://ixdf.org/literature/topics/preattentive-visual-properties" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
    { title: "W3C — Understanding SC 1.4.1: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
  ],
};

export default term;
