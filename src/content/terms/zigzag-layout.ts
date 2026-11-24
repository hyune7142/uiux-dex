import type { Term } from "../schema";

const term: Term = {
  slug: "zigzag-layout",
  nameKo: "지그재그 레이아웃",
  nameEn: "Zigzag layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["지그재그", "지그재그 배치", "zigzag", "zig-zag", "zigzag layout", "alternating layout", "좌우 번갈아 배치", "이미지 텍스트 번갈아", "엇갈림 배치"],
  tagline: "그림과 글을 줄마다 좌우 번갈아 쌓는 배치",
  summary:
    "그림 한 칸·글 한 칸으로 된 줄을 아래로 쌓으면서, 줄마다 그림과 글의 좌우 자리를 번갈아 바꾸는 배치. 기능 소개·'이렇게 써요' 페이지에 흔하다. 단조로움을 깨지만, 닐슨 노먼 그룹 시선 추적 연구(Kim Flaherty, 2017)는 장식 그림을 번갈아 두면 눈이 그림에 걸려 훑어보기가 느려진다고 보고했다.",
  usage: [
    "줄마다 그림이 정보(화면 캡처·도표)를 담고 있고, 줄 수가 3~4개로 짧은 소개 구역.",
    "그림이 장식뿐이거나 항목이 많으면 그림을 한쪽에 맞춘 정렬 배치가 더 빨리 읽힌다.",
    "좁은 화면에서는 한 줄로 쌓되, 모든 줄을 같은 순서(그림 → 글)로 맞춘다.",
  ],
  confusables: [
    { slug: "z-pattern", diff: "Z 패턴은 한 화면 안의 네 지점 시선 순서이고, 지그재그 레이아웃은 좌우를 번갈아 바꾼 줄을 아래로 여러 번 쌓는다." },
    { slug: "split-screen", diff: "스플릿 화면은 화면 하나를 좌우 둘로 크게 나눈 것이고, 지그재그는 그런 두 칸 줄을 좌우를 바꿔 가며 여러 번 쌓는다." },
    { slug: "magazine-layout", diff: "매거진 레이아웃은 한 화면을 여러 단으로 나눠 기사 여러 개를 동시에 보인다. 지그재그는 그림·글 한 줄씩을 아래로 좌우 번갈아 쌓는다." },
  ],
  prompts: {
    ko: "기능 소개 구역을 지그재그 레이아웃으로 만들어 줘. 줄마다 왼쪽 화면 캡처·오른쪽 설명, 다음 줄은 좌우를 바꿔서 3줄. 768px보다 좁으면 모든 줄을 그림 위·글 아래로 같은 순서로 쌓고, 마크업은 줄마다 제목 → 설명 → 그림 순서를 지켜 줘.",
    en: "Build the features section as a zigzag layout: three rows, each with a screenshot on one side and copy on the other, swapping sides every row. Below 768px stack every row the same way (image above text), and keep the source order heading → copy → image in each row.",
    wrong: [
      { text: "Z 패턴으로 기능 소개해 줘", slug: "z-pattern", why: "한 화면 네 지점 배치가 나올 수 있다. 줄마다 좌우를 바꿔 쌓으려면 '지그재그 레이아웃'이라고 말한다." },
      { text: "기능을 카드로 나열해 줘", slug: "card-grid", why: "같은 크기 카드가 격자로 나온다. 그림·글을 크게 한 줄씩 보이려면 지그재그나 정렬 배치." },
    ],
  },
  anatomy: {
    markup: [
      "줄마다 display: grid 2열. 짝수 줄은 flex-direction: row-reverse(또는 grid 자리 바꾸기)로 좌우만 바꾼다.",
      "자리만 바꾸고 문서 순서는 모든 줄이 같게 둔다 — 화면 낭독기는 늘 같은 순서로 읽는다.",
    ],
    aria: [
      "장식 그림은 alt=\"\"로 건너뛰게 하고, 정보 그림은 무엇을 보여 주는지 alt에 쓴다.",
      "보이는 순서와 읽는 순서가 어긋나지 않는지 확인한다(WCAG 1.3.2).",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. 줄 안 링크의 Tab 순서가 줄마다 들쭉날쭉하지 않게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Zigzag Image–Text Layouts Make Scanning Less Efficient", url: "https://www.nngroup.com/articles/zigzag-page-layout/" },
    { title: "Nielsen Norman Group — Image-Focused Design", url: "https://www.nngroup.com/articles/image-focused-design/" },
    { title: "MDN — flex-direction", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-direction" },
    { title: "WCAG 2.2 — Understanding 1.3.2 Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
  ],
};

export default term;
