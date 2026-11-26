import type { Term } from "../schema";

const term: Term = {
  slug: "balance",
  nameKo: "균형",
  nameEn: "Balance",
  category: "style",
  subcategory: "spacing",
  aliases: ["균형", "시각적 균형", "비대칭 균형", "방사형 균형", "무게 균형", "balance", "visual balance", "asymmetrical balance", "radial balance", "visual weight"],
  tagline: "축 양쪽의 시각적 무게를 맞춘다",
  summary:
    "화면 요소의 시각적 무게가 한쪽으로 쏠리지 않게 배치하는 원리. NN/g는 균형을 '디자인 요소의 만족스러운 배치나 비율'이라 하고, 화면 가운데를 지나는 가상의 축 양쪽에 시각적 신호가 '고르게(그러나 꼭 대칭은 아니게)' 나뉠 때 생긴다고 쓴다 — 요소의 개수가 아니라 차지하는 면적이 중요하다. 균형에는 대칭·비대칭·방사형이 있고, 비대칭은 역동적이고 대칭은 조용하고 정적이며 방사형은 눈을 가운데로 이끈다고 한다. IxDF도 시각 디자인 원리로 '균형 — 요소를 고르게 나눈다'를 들고, 비대칭 균형을 함께 다룬다.",
  kinds: {
    parent: "균형 (NN/g)",
    children: [
      { name: "대칭 균형", note: "축을 기준으로 요소가 대칭 — 조용하고 안정적" },
      { name: "비대칭 균형", note: "모양은 달라도 무게가 맞는다 — 역동적, 움직임이 느껴진다" },
      { name: "방사형 균형", note: "한 점에서 원을 그리며 퍼진다 — 눈이 가운데로 간다" },
    ],
  },
  usage: [
    "한쪽에 큰 요소가 있으면 반대쪽에 큰 글자나 넓은 면을 둬서 무게를 맞춘다(NN/g 나이키 예: 왼쪽 글이 조금 더 많아도 오른쪽의 큰 글자가 균형을 맞춘다).",
    "NN/g: 균형 잡힌 디자인에서는 한 곳이 눈을 너무 끌어 다른 곳을 못 보는 일이 없다(초점이 있더라도).",
  ],
  confusables: [
    { slug: "symmetry", diff: "대칭성은 대칭인 요소들을 한 덩어리로 보는 게슈탈트 지각 원리이고, 균형은 화면의 무게를 고르게 나누는 배치 원리다 — NN/g는 균형이 '꼭 대칭일 필요는 없다'고 한다." },
    { slug: "visual-contrast", diff: "대비(시각 원리)는 다른 것을 다르게 보여 눈에 띄게 하고, 균형은 그런 눈에 띄는 요소들의 무게를 화면 전체에 고르게 나눈다 — NN/g는 둘을 따로 된 원리로 나란히 든다." },
    { slug: "golden-ratio", diff: "황금비는 크기를 나누는 특정 비율(약 1.618)이고, 균형은 무게를 고르게 나누는 원리다 — Smashing Magazine은 황금비가 아니어도 같은 비율로 맞추면 균형 잡혀 보인다고 한다." },
    { slug: "optical-alignment", diff: "광학 정렬은 한 요소를 그 자리에서 눈에 가운데로 보이게 미세 조정하는 것이고, 균형은 화면 전체 무게를 고르게 나누는 원리다 — 애플은 기하학적 가운데의 비대칭 아이콘이 균형이 안 맞아 보인다고 한다." },
  ],
  prompts: {
    ko: "랜딩 첫 화면을 비대칭 균형으로 짜 줘: 왼쪽 60%에 큰 제목과 짧은 설명·버튼, 오른쪽 40%에 큰 제품 사진. 사진이 무거우면 제목 크기를 키워 양쪽 무게를 맞추고, 가운데 정렬 대칭은 쓰지 마.",
    en: "Lay out the hero with asymmetrical balance: a big headline, short copy and a button in the left 60%, a large product photo in the right 40%. If the photo feels heavier, enlarge the headline to balance it — no centered symmetric layout.",
    wrong: [
      { text: "균형 있게 = 전부 가운데 정렬", slug: "symmetry", why: "대칭은 균형의 한 종류일 뿐이다. NN/g: 균형은 꼭 대칭일 필요가 없다." },
    ],
  },
  anatomy: {
    markup: ["CSS 속성이 따로 없다 — 격자 비율(grid-template-columns: 3fr 2fr)과 크기·색으로 무게를 맞춘다(이 사전의 설명)."],
    aria: ["눈으로 보는 배치라 읽는 순서(DOM 순서)는 따로 논리적으로 둔다(이 사전의 설명)."],
    keyboard: ["배치 원리라 키보드 동작은 바뀌지 않는다. 시각 배치를 바꾸려고 순서를 뒤섞으면 Tab 순서가 어긋날 수 있다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — 5 Principles of Visual Design in UX (Balance)", url: "https://www.nngroup.com/articles/principles-visual-design/" },
    { title: "IxDF — Visual Design", url: "https://ixdf.org/literature/topics/visual-design" },
  ],
};

export default term;
