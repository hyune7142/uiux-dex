import type { Term } from "../schema";

const term: Term = {
  slug: "symmetry",
  nameKo: "대칭성",
  nameEn: "Symmetry",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["대칭성", "대칭의 법칙", "대칭과 질서의 법칙", "대칭 원리", "symmetry", "law of symmetry and order", "symmetry and order", "좌우 대칭"],
  tagline: "대칭으로 놓인 것을 한 묶음으로, 균형 있게 본다",
  summary:
    "대칭으로 놓인 모양이나 요소를 한 묶음으로 지각하고 균형 있다고 느끼는 원리. The Decision Lab은 '대칭과 질서의 법칙'으로 '대칭인 모양이나 요소를 보면 한 묶음으로 지각하는 경향'이라 정의하고, IxDF는 사람이 대칭인 요소를 하나로 묶인 무리로 이해하는 경향이 게슈탈트 원리에서 왔다고 설명한다. IxDF는 게슈탈트에서 대칭과 질서를 프래그넌츠(좋은 형태)라고 부르기도 한다고 쓴다.",
  kinds: {
    parent: "대칭의 종류(IxDF)",
    children: [
      { name: "반사(좌우) 대칭", note: "가운데 축을 기준으로 거울처럼 — 대칭 로고, 머리 영역" },
      { name: "회전(방사) 대칭", note: "한 중심점을 둘러 배치 — 원형 로고" },
      { name: "평행 이동 대칭", note: "같은 간격으로 되풀이 — 타일처럼 깔린 배경 무늬" },
      { name: "미끄럼 반사 대칭", note: "반사와 이동을 함께 — 모래 위 발자국" },
    ],
  },
  usage: [
    "화면에서는 완벽한 대칭보다 '거의 대칭'으로 쓴다. 구글 첫 화면은 가운데 정렬된 요소와 서로 거울처럼 마주한 두 버튼으로 거의 대칭이다(IxDF). 공간을 고르게 나누는 그리드 시스템이 대칭과 질서를 만들기 쉽게 한다(IxDF).",
    "대칭이 아니어도 균형은 잡을 수 있다 — 크기가 다른 요소들을 가상의 중심점에 맞춰 하나로 어우러지게 놓는다(IxDF).",
    "지나친 대칭은 시각적 흥미가 없는 단조로운 화면을 만들 수 있다(The Decision Lab).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 대칭성은 그중 '대칭으로 놓임'으로 묶는 하나다." },
    { slug: "pragnanz", diff: "프래그넌츠는 복잡한 것을 가장 단순하게 보는 경향이고, 대칭성은 대칭으로 놓인 것을 한 묶음·균형으로 보는 것이다. IxDF 대칭 글은 대칭과 질서를 프래그넌츠라고 부르기도 한다고 쓴다." },
    { slug: "grid-system", diff: "그리드 시스템은 화면을 단과 여백으로 나누는 배치 틀이고, 대칭성은 그렇게 고르게 나눈 배치가 균형 있는 한 묶음으로 보이는 원리다(IxDF — 그리드가 대칭을 돕는다)." },
    { slug: "balance", diff: "균형은 화면의 시각적 무게를 고르게 나누는 배치 원리이고 대칭은 그 한 종류다 — NN/g: 균형은 꼭 대칭일 필요가 없다." },
  ],
  prompts: {
    ko: "서비스 첫 화면을 대칭으로 정리해 줘. 제목·한 줄 설명·검색창을 가운데 축에 맞추고, 주 버튼과 보조 버튼을 축 양쪽에 같은 크기로 나란히 둬 줘. 아래 소개 구역은 같은 폭 3단으로.",
    en: "Lay out the service's home screen symmetrically: center the title, one-line description and search field on the vertical axis, place the primary and secondary buttons side by side at equal size on either side of that axis, and use three equal-width columns for the intro section below.",
    wrong: [
      { text: "모든 화면을 완벽한 좌우 대칭으로 맞춰 줘", why: "완벽한 대칭은 배치를 지나치게 좁히고(IxDF) 단조로워질 수 있다(The Decision Lab)." },
      { text: "12단 그리드를 깔아 줘", slug: "grid-system", why: "배치 틀이 나온다. 대칭이 목적이면 무엇을 가운데 축에 맞추고 무엇을 양쪽에 같게 둘지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 가운데 축 정렬(margin-inline: auto, text-align: center, justify-content: center)과 같은 폭 단(grid-template-columns: repeat(3, 1fr))으로 나타난다.",
    ],
    aria: ["보이는 대칭을 맞추려고 DOM 순서를 바꾸지 않는다 — 읽기 순서는 의미대로(WCAG 1.3.2)."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Interaction Design Foundation — What is Symmetry in UX Design?", url: "https://ixdf.org/literature/topics/symmetry" },
    { title: "The Decision Lab — Gestalt Principles (Symmetry and order)", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "Interaction Design Foundation — What are the Gestalt Principles?", url: "https://ixdf.org/literature/topics/gestalt-principles" },
    { title: "W3C — Understanding SC 1.3.2: Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
  ],
};

export default term;
