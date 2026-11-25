import type { Term } from "../schema";

const term: Term = {
  slug: "similarity",
  nameKo: "유사성",
  nameEn: "Law of similarity",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["유사성", "유사성의 법칙", "유사성 원리", "유사의 법칙", "law of similarity", "principle of similarity", "similarity principle", "닮은 것끼리 묶인다"],
  tagline: "겉모습이 닮은 것끼리 같은 무리로 보인다",
  summary:
    "색·모양·크기 같은 겉모습을 나누는 요소들이 서로 관련된 것으로 보이는 게슈탈트 원리. NN/g는 '시각적 특징을 나누는 항목은 그렇지 않은 항목보다 더 관련된 것으로 지각된다', Laws of UX는 '떨어져 있어도 비슷한 요소를 하나의 그림·모양·묶음으로 지각하는 경향'이라고 정의한다. 똑같을 필요는 없고 색·모양·크기 같은 특징을 하나 이상 나누면 같은 묶음으로 보인다(NN/g).",
  usage: [
    "자리가 흩어져 있어도 묶는다는 점이 다른 묶음 원리와 다르다. 근접성·공통 영역에 자주 밀려 가장 강한 원리는 아니지만, NN/g는 가장 끈질긴 원리라고 볼 수 있다고 쓴다.",
    "같은 색은 같은 기능으로 읽힌다: 링크 색은 누를 수 있는 글자에만 쓰고 제목·강조 낱말에는 쓰지 않는다. 같은 색 버튼은 같은 중요도로 보이니 주 버튼에는 따로 색을 둔다(NN/g). 하나만 다르게 해 눈에 띄우는 쪽은 폰 레스토프 효과다.",
    "닮으면 같다고 여겨 잘못 묶이기도 한다: 서로 다른 분류에 거의 같은 아이콘을 쓴 메뉴, 광고와 같은 크기·모양이라 광고로 오해받아 지나친 안내 동영상(NN/g). 같은 것은 같게, 다른 것은 분명히 다르게 한다.",
    "Laws of UX·NN/g 모두 방향과 움직임도 같은 무리의 신호로 든다 — 함께 움직이는 경우는 공동 운명에서 따로 다룬다.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 유사성은 그중 '겉모습이 닮음'으로 묶는 하나다." },
    { slug: "common-fate", diff: "공동 운명은 같이 움직이는 것끼리 묶는 원리이고, 유사성은 멈춰 있어도 색·모양·크기가 닮은 것끼리 묶는 원리다." },
    { slug: "chip", diff: "칩은 고르거나 거르는 작은 알약 모양 버튼이고, 유사성은 같은 알약 모양이 '같은 종류의 기능'으로 읽히는 이유다 — NN/g는 둥근 알약 모양 하위 분류 링크가 한 내비게이션 묶음으로 보이는 예를 든다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 비슷한 것들 사이에서 '하나만 다른 것'이 눈과 기억에 남는 것이고, 유사성은 '닮은 것끼리' 한 무리로 보이는 것이다 — 같은 원리의 앞뒷면처럼 쓰인다." },
  ],
  prompts: {
    ko: "설정 화면의 버튼과 링크를 유사성 원리로 정리해 줘. '저장'(주 버튼)만 강조색 채움으로, '취소'·'첨부' 같은 보조 버튼은 모두 같은 테두리 버튼으로 맞춰 줘. 링크 색은 누를 수 있는 글자에만 쓰고 제목에는 쓰지 마.",
    en: "Apply the law of similarity to the settings screen: only 'Save' (primary) gets the filled accent style; every secondary button such as 'Cancel' and 'Attach' uses the same outlined style. Use the link color only for clickable text, never for headings.",
    wrong: [
      { text: "제목도 링크 색으로 강조해 줘", why: "링크 색을 나눈 제목은 누를 수 있다고 여겨진다(NN/g)." },
      { text: "버튼을 모두 같은 초록으로 칠해 줘", why: "같은 색 버튼은 같은 중요도로 보여 어느 것이 주 버튼인지 찾느라 시간이 걸린다(NN/g)." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 같은 역할은 같은 토큰·클래스(색, 모양, 크기, 글꼴 굵기)로, 다른 역할은 분명히 다르게.",
      "디자인 시스템의 버튼 종류(주·보조)와 링크 스타일이 이 원리를 체계로 만든 것이다(IxDF — 같은 모양의 버튼은 행동으로 이어진다고 알린다).",
    ],
    aria: ["색만으로 묶음이나 기능을 알리지 않는다 — 이름·아이콘·밑줄 같은 다른 단서도 함께(WCAG 1.4.1)."],
    keyboard: ["키 조작은 없다. 같은 모양의 요소는 같은 키로 동작하게 한다(이 사전의 설명 — 같은 모양이면 같은 일을 한다고 기대하므로)."],
  },
  sources: [
    { title: "Laws of UX — Law of Similarity", url: "https://lawsofux.com/law-of-similarity/" },
    { title: "Nielsen Norman Group — Similarity Principle in Visual Design", url: "https://www.nngroup.com/articles/gestalt-similarity/" },
    { title: "Interaction Design Foundation — What is the Law of Similarity?", url: "https://ixdf.org/literature/topics/law-of-similarity" },
    { title: "Interaction Design Foundation — What are the Gestalt Principles?", url: "https://ixdf.org/literature/topics/gestalt-principles" },
    { title: "W3C — Understanding SC 1.4.1: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
  ],
};

export default term;
