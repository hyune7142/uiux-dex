import type { Term } from "../schema";

const term: Term = {
  slug: "font-pairing",
  nameKo: "글꼴 조합",
  nameEn: "Font pairing / Mixing fonts",
  category: "style",
  subcategory: "typography",
  aliases: ["글꼴 조합", "폰트 조합", "서체 조합", "폰트 페어링", "글꼴 섞기", "font pairing", "mixing fonts", "typeface pairing", "font combination"],
  tagline: "제목·본문 글꼴을 둘까지 짝지어 쓴다",
  summary:
    "한 화면(문서)에 서로 다른 글꼴을 함께 쓰는 법. Butterick's Practical Typography는 '글꼴 섞기는 필수가 아니라 선택'이라며 한 글꼴의 크기·굵기·기울임만으로도 충분하다 하고, '대부분의 문서는 두 번째 글꼴은 견딜 수 있다. 세 번째는 거의 못 견딘다. 넷 이상은 거의 아무것도 못 견딘다'고 쓴다. IxDF도 '단순하게 두 서체까지, 되도록 충분히 다르게 보이는 것'을 권하고, 한 인터페이스에서 제목용 하나·본문용 하나를 쓰라고 한다. 짝짓는 법은 출처마다 다르다 — 아래 표.",
  table: {
    head: ["구분", "Butterick", "IxDF"],
    rows: [
      ["몇 개까지", "두 번째는 대개 괜찮고, 셋째는 드물게", "두 서체까지(제목 하나·본문 하나)"],
      ["어떻게 짝짓나", "알아볼 만큼 다른 두 글꼴이면 무엇이든 — '세리프와 산세리프만 섞을 수 있다는 말은 사실이 아니다', 대비가 낮은 짝이 더 나을 때도", "세리프와 산세리프를 짝지어 보라"],
      ["요령", "글꼴마다 맡은 역할을 일정하게, 한 문단 안에서는 섞지 않기, 같은 디자이너의 글꼴끼리", "제목엔 눈에 띄는 서체, 긴 글엔 단순한 서체 — 또는 굵기·스타일이 많은 한 가족만"],
    ],
  },
  usage: [
    "제목·본문처럼 역할을 나눠 각 글꼴이 늘 같은 자리에 오게 한다(Butterick).",
    "글꼴 하나로 충분하면 섞지 않는다 — 크기·굵기 차이로 위계를 만든다(Butterick, IxDF).",
  ],
  confusables: [
    { slug: "serif-sans-serif", diff: "세리프·산세리프는 서체의 종류이고, 글꼴 조합은 두 서체를 함께 쓰는 법이다 — IxDF는 그 둘의 짝을 권하고 Butterick은 꼭 그럴 필요는 없다고 한다." },
  ],
  prompts: {
    ko: "랜딩 글꼴을 두 개로만 정리해 줘: 제목(h1~h2)은 세리프 Noto Serif KR 700, 본문·버튼·내비게이션은 Pretendard. 한 문단 안에서는 섞지 말고, 세 번째 글꼴은 쓰지 마.",
    en: "Limit the landing page to two fonts: Noto Serif KR 700 for headings (h1–h2), Pretendard for body, buttons and navigation. Don't mix within a paragraph and don't add a third font.",
    wrong: [
      { text: "섹션마다 다른 글꼴로 개성 있게", why: "Butterick: 셋째 글꼴은 드물게만, 넷 이상은 거의 안 된다. IxDF도 너무 많이 섞으면 어수선하고 프로답지 않아 보인다고 한다." },
    ],
  },
  anatomy: {
    markup: ["글꼴을 역할 변수로 둔다: --font-heading, --font-body (이 사전의 설명) — 웹 글꼴이 늘수록 내려받을 파일이 늘어난다(web.dev 웹 글꼴 성능)."],
    aria: ["장식용 글꼴은 판독성이 떨어질 수 있어 짧은 제목에만 쓴다(이 사전의 설명 — NN/g: 이상한 모양의 서체는 판독성이 떨어진다)."],
    keyboard: ["글꼴이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Butterick's Practical Typography — Mixing fonts", url: "https://practicaltypography.com/mixing-fonts.html" },
    { title: "IxDF — Type (typefaces, pairing)", url: "https://ixdf.org/literature/topics/type" },
    { title: "web.dev — Learn Responsive Design: Typography (Web fonts)", url: "https://web.dev/learn/design/typography" },
  ],
};

export default term;
