import type { Term } from "../schema";

const term: Term = {
  slug: "legibility",
  nameKo: "판독성·가독성",
  nameEn: "Legibility / Readability",
  category: "style",
  subcategory: "typography",
  aliases: ["판독성", "가독성", "글자 알아보기", "읽기 쉬움", "legibility", "readability", "legible", "readable", "reading level"],
  tagline: "글자를 알아보기 쉬운가, 글을 읽기 쉬운가",
  summary:
    "글을 읽게 하는 데 걸리는 두 층. NN/g는 둘을 나눈다: 판독성(legibility)은 '사람들이 글의 글자와 단어를 보고, 구분하고, 알아볼 수 있는가'로 주로 시각 디자인, 특히 타이포그래피가 정한다. 가독성(readability)은 '단어와 문장 구조의 복잡함'을 재는 것으로, 보통 읽는 데 필요한 학력 수준으로 나타낸다(그 위에 이해 comprehension이 있다). 애플 HIG는 '판독성 확보(Ensuring legibility)'에서 대부분이 쉽게 읽을 수 있는 글자 크기를 쓰고, 플랫폼별 기본·최소 크기(iOS 17pt·11pt 등)를 따르며, 가는 굵기는 더 크게 쓰라고 한다. 우리말에서는 둘을 흔히 '가독성' 하나로 부른다(이 사전의 설명).",
  table: {
    head: ["층 (NN/g)", "묻는 것", "주로 정하는 것"],
    rows: [
      ["판독성 legibility", "글자·단어를 알아볼 수 있나", "글자 크기, 대비, 바탕, 깔끔한 서체 — 타이포그래피"],
      ["가독성 readability", "문장이 얼마나 복잡한가", "쉬운 낱말, 짧은 문장, 능동태 — 글쓰기"],
      ["이해 comprehension", "뜻을 제대로 알아듣나", "내용 구성"],
    ],
  },
  usage: [
    "NN/g 판독성 지침: 기본 글자 크기를 넉넉히 하고 사용자가 바꿀 수 있게, 글자와 바탕의 대비를 높게, 무늬 있는 바탕보다 단색 바탕, 깔끔한 서체(고해상도 화면에선 세리프도 괜찮지만 손글씨나 블랙레터(gothic style)풍처럼 이상한 모양은 판독성이 떨어진다).",
    "애플 HIG 기본·최소 글자 크기: iOS·iPadOS 17pt/11pt, macOS 13pt/10pt, watchOS 16pt/12pt — 가는 굵기는 이보다 크게. 일반적으로 가는 굵기를 피한다.",
    "NN/g 판독성 시험: 같은 사람들에게 두 디자인의 짧은 글을 읽히고 분당 단어 수로 읽기 속도를 비교한다.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "명도 대비는 글자와 바탕의 밝기 차이를 재는 접근성 기준이고, 판독성은 그 대비를 포함해 크기·서체·바탕까지 글자를 알아보기 쉬운 정도 전체다 — NN/g 판독성 지침의 하나가 '높은 대비'다." },
    { slug: "serif-sans-serif", diff: "세리프·산세리프는 서체 모양이고, NN/g는 어느 쪽이 판독성이 더 좋은지 연구가 결론 나지 않았다고 한다." },
  ],
  prompts: {
    ko: "모바일 화면의 판독성을 높여 줘: 본문 17px 이상, 보조 글자도 바탕과 4.5:1 이상, 300 이하 가는 굵기 금지, 사진 위 글자는 단색 막을 깔아 줘. 문장 길이는 그대로 둬(글쓰기 문제는 따로).",
    en: "Improve legibility on mobile: body text at least 17px, secondary text at 4.5:1 or more, no weights of 300 or lighter, and a solid scrim behind text on photos. Leave sentence length alone (that's a writing issue).",
    wrong: [
      { text: "가독성 좋게 해 줘", why: "글자 모양(판독성)인지 문장 쉽게 쓰기(가독성)인지 몰라 엉뚱한 쪽만 고쳐질 수 있다(NN/g의 구분). 크기·대비·굵기처럼 무엇을 바꿀지 말한다." },
    ],
  },
  anatomy: {
    markup: ["판독성은 글자 크기(rem)·행간·대비·굵기의 조합으로 정한다 — 각 항목(상대 단위 글자 크기·행간·명도 대비·글꼴 굵기)을 함께 본다(이 사전의 설명)."],
    aria: ["NN/g: 무엇이 '작은 글자'인지는 시력에 따라 다르고 나이가 들수록 시력이 떨어진다 — 기본을 넉넉히 하고 사용자가 키울 수 있게 한다."],
    keyboard: ["글자 읽기 문제라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "NN/g — Legibility, Readability, and Comprehension: Making Users Read Your Words", url: "https://www.nngroup.com/articles/legibility-readability-comprehension/" },
    { title: "Apple HIG — Typography (Ensuring legibility)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
  ],
};

export default term;
