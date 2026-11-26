import type { Term } from "../schema";

const term: Term = {
  slug: "serif-sans-serif",
  nameKo: "세리프·산세리프",
  nameEn: "Serif / Sans serif",
  category: "style",
  subcategory: "typography",
  aliases: ["세리프", "산세리프", "명조", "고딕", "바탕체", "돋움체", "부리 글꼴", "민부리 글꼴", "serif", "sans serif", "sans-serif", "serif font"],
  tagline: "획 끝에 작은 돌기가 있느냐 없느냐",
  summary:
    "글자 획 끝에 작은 돌기(세리프)가 있는 서체와 없는 서체. IxDF는 '세리프는 글자의 주요 획 처음이나 끝에 덧붙인 획'이고 세리프가 있는 서체를 세리프 서체, 없는 서체를 산세리프(프랑스어 sans = without) 서체라 하며, 세리프는 Old-Style·Transitional·Modern·Slab으로, 산세리프는 Transitional·Humanist·Geometric으로 나눈다고 쓴다. NN/g는 화면이 나빠 세리프가 뭉개지던 시절의 '화면에는 산세리프' 지침이 고해상도 화면에서 바뀌었고, '세리프가 산세리프보다 정말 나은지에 대한 판독성 연구는 결론이 나지 않았다'고 한다. CSS에서는 일반 글꼴 이름 serif(획 끝이 퍼지거나 가늘어지거나 세리프가 있다)와 sans-serif(획 끝이 밋밋하다)로 고른다(MDN).",
  kinds: {
    parent: "IxDF 분류",
    children: [
      { name: "세리프", note: "Old-Style(Garamond) · Transitional(Baskerville) · Modern(Bodoni) · Slab" },
      { name: "산세리프", note: "Transitional(Gill Sans) · Humanist(Helvetica) · Geometric(Futura)" },
    ],
  },
  usage: [
    "NN/g: 고해상도 화면에서는 본문에 세리프를 써도 된다 — 다만 둘의 읽기 속도 차이는 꽤 작아 보여, 어느 쪽을 꼭 쓰라는 강한 사용성 지침은 없다.",
    "한글에서는 세리프가 있는 명조(바탕)와 없는 고딕(돋움)이 이 구분에 해당한다(이 사전의 설명 — 위 출처들은 라틴 서체만 다룬다).",
  ],
  confusables: [
    { slug: "monospaced-font", diff: "세리프·산세리프는 획 끝 모양의 구분이고, 고정폭 글꼴은 글자 폭이 모두 같은지의 구분이다 — 고정폭 글꼴도 세리프(Courier)일 수도 산세리프일 수도 있다(이 사전의 설명)." },
    { slug: "font-pairing", diff: "세리프·산세리프는 서체의 종류이고, 글꼴 조합은 두 서체를 함께 쓰는 법이다. IxDF는 세리프와 산세리프 짝을 권하고, Butterick은 '세리프와 산세리프만 섞을 수 있다는 말은 사실이 아니다'라고 한다." },
    { slug: "legibility", diff: "판독성은 글자를 알아보기 쉬운 정도이고, 세리프·산세리프는 서체 모양이다. NN/g는 어느 쪽이 판독성이 더 좋은지 연구가 결론 나지 않았다고 한다." },
  ],
  prompts: {
    ko: "블로그 제목은 세리프(Noto Serif KR), 본문과 UI는 산세리프(Pretendard)로 해 줘. font-family 끝에는 각각 일반 글꼴 이름 serif, sans-serif를 붙여 줘.",
    en: "Use a serif (Noto Serif KR) for blog headings and a sans serif (Pretendard) for body and UI. End each font-family with the generic name serif or sans-serif.",
    wrong: [
      { text: "화면 글자는 무조건 산세리프로", why: "NN/g: '화면에는 산세리프'는 저해상도 시절 지침이고, 고해상도 화면에선 세리프도 괜찮다. 판독성 차이는 연구로 결론 나지 않았다." },
    ],
  },
  anatomy: {
    markup: ["font-family: \"Noto Serif KR\", serif; / font-family: Pretendard, sans-serif; — 일반 글꼴 이름을 끝에 둔다(MDN: 대체 글꼴)."],
    aria: ["서체보다 크기·대비·행간이 읽기에 더 크게 작용한다는 것은 이 사전의 설명 — NN/g 판독성 지침은 큰 기본 크기·높은 대비·깔끔한 서체를 든다."],
    keyboard: ["글꼴이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "IxDF — Type (Serif, Sans Serif)", url: "https://ixdf.org/literature/topics/type" },
    { title: "NN/g — Serif vs. Sans-Serif Fonts for HD Screens", url: "https://www.nngroup.com/articles/serif-vs-sans-serif-fonts-hd-screens/" },
    { title: "MDN — font-family (generic names)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family" },
    { title: "Butterick's Practical Typography — Mixing fonts", url: "https://practicaltypography.com/mixing-fonts.html" },
  ],
};

export default term;
