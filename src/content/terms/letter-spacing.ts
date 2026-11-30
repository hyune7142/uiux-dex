import type { Term } from "../schema";

const term: Term = {
  slug: "letter-spacing",
  nameKo: "자간",
  nameEn: "Letter spacing / Tracking",
  category: "style",
  subcategory: "typography",
  aliases: ["자간", "글자 간격", "글자 사이 간격", "트래킹", "레터 스페이싱", "letter spacing", "letter-spacing", "letterspacing", "tracking", "character spacing"],
  tagline: "모든 글자 사이를 고르게 벌리거나 좁힌다",
  summary:
    "글자와 글자 사이의 가로 간격을 글 전체에 고르게 더하거나 빼는 것. Butterick's Practical Typography는 '글 덩어리에서 글자 사이 가로 여백을 조정하는 것(문자 간격·트래킹이라고도 한다)'이라 하고, 정해진 짝에만 작용하는 커닝과 달리 '모든 짝에 작용한다'고 쓴다. CSS의 letter-spacing은 '글자 사이 간격을 정하며, 이 값은 글자의 원래 간격에 더해진다' — 양수는 벌리고 음수는 좁힌다(MDN). CSS-Tricks도 값이 기본 간격을 바꾸는 게 아니라 그 위에 더해진다고 강조한다.",
  table: {
    head: ["출처", "값", "어디에"],
    rows: [
      ["Butterick", "대문자·스몰캡에 5~12% (CSS 0.05em~0.12em)", "소문자 본문엔 보통 안 한다 — 9pt보다 작은 글자는 조금 더하고, 큰 제목은 줄이기도"],
      ["USWDS 토큰", "-0.03 · -0.02 · -0.01em · auto · 0.025 · 0.1 · 0.15em", "6단계 + 기본"],
      ["애플 HIG", "시스템 글꼴은 크기마다 자간을 알아서 조정", "목업에서는 직접 맞춰야 할 수 있다"],
    ],
  },
  usage: [
    "대문자만 쓴 짧은 이름표·버튼 글자에 조금 벌린다(Butterick 5~12%).",
    "Butterick: 글자 사이에 다른 글자가 들어갈 만큼 벌렸다면 지나친 것이다.",
    "CSS-Tricks: em·rem 같은 글자 상대 단위를 쓰면 글자 크기가 바뀔 때 자간도 따라 바뀐다.",
    "MDN: 아랍 문자처럼 글자가 이어지는 언어에는 자간을 주면 글자가 끊겨 보일 수 있다.",
  ],
  confusables: [
    { slug: "kerning", diff: "커닝은 글꼴에 정해진 특정 글자 짝(AV, To)만 좁히거나 벌리는 것이고, 자간은 모든 글자 짝에 같은 양을 더한다(Butterick). IxDF는 글자·줄 간격을 각각 커닝·레딩이라고도 부른다고 써서 둘이 자주 섞인다." },
    { slug: "line-height", diff: "자간은 글자 사이(가로), 행간은 줄 사이(세로)다." },
    { slug: "all-caps", diff: "올캡스는 글자를 대문자로 바꾸는 것이고 자간은 글자 사이를 벌리는 값이다 — Butterick은 대문자에 늘 자간을 더하라고 한다." },
  ],
  prompts: {
    ko: "버튼의 대문자 영문 라벨(SIGN UP)에만 letter-spacing 0.08em을 주고, 한글 본문과 제목에는 자간을 주지 말아 줘. em 단위로 적어서 글자 크기가 바뀌어도 비율이 유지되게.",
    en: "Add letter-spacing: 0.08em only to the all-caps English button label (SIGN UP); leave Korean body text and headings at the default. Use em so it scales with font size.",
    wrong: [
      { text: "AV 사이가 벌어져 보이니 자간 줄여 줘", slug: "kerning", why: "자간은 모든 글자 사이를 줄여 다른 곳까지 빽빽해진다. 특정 짝의 틈은 커닝(font-kerning)으로 말한다." },
      { text: "글자 간격 2px", why: "px는 글자 크기가 바뀌어도 그대로라 비율이 깨진다(CSS-Tricks: 글자 상대 단위 권장). 0.1em처럼 말한다." },
    ],
  },
  anatomy: {
    markup: ["letter-spacing: 0.05em; — 원래 간격에 더해지는 값, 음수 가능(MDN). 기본값 normal."],
    aria: ["MDN: 너무 큰 양수는 글자가 따로 떨어져 보이고, 너무 큰 음수는 글자가 겹쳐 단어를 알아볼 수 없게 된다 — 글꼴마다 폭이 달라 경우마다 확인한다."],
    keyboard: ["글자 간격이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — letter-spacing", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/letter-spacing" },
    { title: "Butterick's Practical Typography — Letterspacing", url: "https://practicaltypography.com/letterspacing.html" },
    { title: "CSS-Tricks — letter-spacing", url: "https://css-tricks.com/almanac/properties/l/letter-spacing/" },
    { title: "USWDS — Letterspacing tokens", url: "https://designsystem.digital.gov/design-tokens/typesetting/letterspacing/" },
    { title: "Apple HIG — Typography (tracking)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "IxDF — Typography", url: "https://ixdf.org/literature/topics/typography" },
  ],
};

export default term;
