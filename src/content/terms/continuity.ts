import type { Term } from "../schema";

const term: Term = {
  slug: "continuity",
  nameKo: "연속성",
  nameEn: "Law of continuity",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["연속성", "연속성의 법칙", "연속의 법칙", "연속성 원리", "law of continuity", "law of continuation", "principle of continuation", "continuation", "선을 따라 이어 본다"],
  tagline: "눈은 선과 곡선을 따라가며 이어서 본다",
  summary:
    "사람의 눈이 선과 곡선을 저절로 따라가며 이어 보고, 이어지는 길 위의 요소들을 한 묶음으로 보는 원리. NN/g는 '눈은 선과 곡선을 저절로 따라가 이어 간다 — 이를 이용해 사용자를 원하는 길로 안내하라', IxDF는 '시각 요소를 끊기지 않은 선이나 무늬로 짜 맞추는 경향'이라고 설명한다. 눈은 실제로 어떻게 그려졌든 가장 매끄러운 길을 따른다(IxDF).",
  usage: [
    "한 줄로 늘어선 내비게이션 링크는 눈이 하나에서 다음으로 쉽게 옮겨 가서, 그 줄에 둔 중요한 링크가 잘 보인다(The Decision Lab). IxDF는 일직선으로 놓인 메뉴·내비게이션 바, 남은 양을 보여 주는 진행 막대의 이어진 선을 예로 든다.",
    "눈은 가장 매끄럽고 단순한 길을 따르니, 보여 주고 싶은 정보를 그 길 위에 둔다(The Decision Lab). 이 사전의 설명: 정렬선이 어긋나면 그 길이 끊긴다.",
    "일부가 빠지거나 가려져도 눈은 길을 이어 본다 — 그래서 빈틈을 메워 보는 폐쇄성과 가깝다(IxDF).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 연속성은 그중 '선과 길을 따라 이어 보기'다." },
    { slug: "closure", diff: "폐쇄성은 빈틈을 메워 닫힌 모양을 보는 것이고, 연속성은 선과 길을 따라 이어 보는 것이다. IxDF는 둘이 밀접하다고 쓴다." },
    { slug: "progress-bar", diff: "진행 막대는 작업이 얼마나 됐는지 보여 주는 부품이고, 연속성은 그 이어진 선이 한 일과 남은 양을 한 줄로 따라 읽게 하는 원리다(IxDF의 예)." },
  ],
  prompts: {
    ko: "요금제 비교 화면에 연속성을 적용해 줘. 요금제 이름·가격·설명·버튼을 모두 같은 왼쪽 정렬선에 맞춰 눈이 위에서 아래로 끊기지 않고 따라가게 하고, 주 버튼은 그 흐름의 끝에 둬 줘.",
    en: "Apply the law of continuity to the plan comparison screen: align every plan name, price, description and button to the same left edge so the eye flows top to bottom without breaks, and place the primary button at the end of that flow.",
    wrong: [
      { text: "요소들을 자유롭게 흩어 배치해 줘", why: "이 사전의 설명: 이어지는 길이 없으면 눈이 따라갈 순서를 잃는다." },
      { text: "진행 막대를 넣어 줘", slug: "progress-bar", why: "진행 막대 부품이 나온다. 눈길을 이끄는 정렬이 목적이면 '같은 선에 맞춰'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 지각 원리다. 화면에서는 같은 축 정렬(같은 왼쪽 여백, flex·grid 정렬), 이어진 선(진행 막대, 경로)으로 나타난다."],
    aria: ["눈이 따라가는 읽기 순서와 DOM 순서를 같게 둔다 — 의미 있는 순서(WCAG 1.3.2)."],
    keyboard: ["Tab 순서도 눈이 따라가는 길과 같게 둔다(WCAG 2.4.3 초점 순서 — 의미와 조작을 해치지 않는 순서)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Continuation: Gestalt Principle for User Interface Design (Video)", url: "https://www.nngroup.com/videos/continuation-gestalt/" },
    { title: "Interaction Design Foundation — What is the Law of Continuity?", url: "https://ixdf.org/literature/topics/law-of-continuity" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "W3C — Understanding SC 1.3.2: Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
  ],
};

export default term;
