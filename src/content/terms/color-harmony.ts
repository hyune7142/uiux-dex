import type { Term } from "../schema";

const term: Term = {
  slug: "color-harmony",
  nameKo: "배색",
  nameEn: "Color harmony",
  category: "style",
  subcategory: "color",
  aliases: ["배색", "색 조화", "색 배합", "색상환", "보색", "유사색", "삼각 배색", "분할 보색", "단색 배색", "color harmony", "color wheel", "complementary colors", "analogous colors", "triadic", "split-complementary", "monochromatic"],
  tagline: "색상환 위 자리로 어울리는 색을 고른다",
  summary:
    "잘 어울리는 색의 조합, 그리고 그것을 색상환 위의 자리 관계로 고르는 방법. NN/g는 색 조화를 '함께 잘 어울리는 색의 묶음'이라 하고 '색 팔레트의 기본 블록이나 밑그림'으로 생각할 수 있다고 하며, 유사색·보색·분할 보색·삼각·단색을 흔한 배색으로 든다. IxDF는 색 조화를 '시각적으로 보기 좋은 색 조합을 만드는 데 초점을 둔 색 이론 원리의 응용'이라 하고, IxDF의 보색 글은 '디자이너는 색상환 위의 기하 관계로 보기 좋은 색 조합을 만든다'고 쓴다. MDN은 HSL에서 색조 각도에 180도를 더하거나 빼면 보색이 된다고 한다(색상환의 같은 지름 위).",
  kinds: {
    parent: "배색 (NN/g)",
    children: [
      { name: "유사색 (analogous)", note: "색상환에서 이웃한 색 — 대비가 낮다" },
      { name: "보색 (complementary)", note: "색상환에서 맞은편 색 — 대비가 높다" },
      { name: "분할 보색 (split-complementary)", note: "한 색 + 그 보색 양옆의 색 — 보색 대비를 조금 누그러뜨린다" },
      { name: "삼각 (triadic)", note: "색상환에서 120도씩 떨어진 세 색" },
      { name: "단색 (monochromatic)", note: "한 색조의 밝고 어두운 변형들" },
    ],
  },
  usage: [
    "팔레트를 처음 만들 때 배색 하나를 골라 출발한다 — NN/g는 색 경험이 없으면 가장 만들고 쓰기 쉬운 단색 배색부터 하라고 한다.",
    "색이 많을수록 균형과 위계를 잡기 어렵다 — NN/g: 네 가지 색을 쓰는 배색도 있지만 두세 색으로 시작한다.",
    "IxDF: 보색은 서로를 더 밝아 보이게 해 CTA 버튼이나 중요한 정보를 눈에 띄게 하는 데 쓸 수 있다.",
    "NN/g: 색의 뜻은 문화마다 달라질 수 있다고 가정하는 것이 안전하다(돈의 색은 중국에선 빨강, 미국에선 초록).",
  ],
  confusables: [
    { slug: "color-palette", diff: "배색은 색들이 어울리는 관계(보색·유사색)이고, 색 팔레트는 그 관계로 골라 실제로 쓰기로 정한 색 묶음과 단계다." },
    { slug: "hsl", diff: "HSL은 색을 적는 방법이고, 배색은 색 사이의 관계다. HSL의 색조(H)가 색상환 각도라서 배색을 계산하기 쉽다 — 보색은 H ± 180(MDN), 삼각은 120도씩(NN/g)." },
    { slug: "60-30-10-rule", diff: "배색은 '어떤 색들'을 고를지이고, 60-30-10 법칙은 고른 색을 '얼마나 넓게' 칠할지의 비율이다." },
    { slug: "color-contrast", diff: "명도 대비는 글자와 바탕의 밝기 차이를 비율로 재는 접근성 기준이다. 보색은 색조가 반대라 '색 대비'가 높아 보여도, 밝기가 비슷하면 명도 대비는 낮을 수 있다(이 사전의 설명) — NN/g는 UberEats의 초록 로고가 주황 바탕 위에서 떨려 읽기 어려웠던 예를 든다." },
  ],
  prompts: {
    ko: "주색 파랑(hsl 220 80% 50%)의 분할 보색 배색으로 강조색 두 개를 골라 줘(색조 220+150, 220+210). 고른 색을 hsl과 hex로 적고, 각각 흰 바탕 위 대비를 표시해 줘.",
    en: "Pick two accent colors as a split-complementary scheme for the primary blue hsl(220 80% 50%) — hues 220+150 and 220+210. List them in hsl and hex with their contrast on white.",
    wrong: [
      { text: "잘 어울리는 색 아무거나", why: "관계가 빠져 결과가 들쭉날쭉하다. 배색 이름(단색·유사색·보색 등)과 기준 색을 말한다." },
      { text: "보색으로 글자랑 배경 만들어 줘", slug: "color-contrast", why: "보색은 색조가 반대일 뿐 밝기 차이는 보장하지 않는다. 글자에는 명도 대비 4.5:1을 따로 말한다." },
    ],
  },
  anatomy: {
    markup: ["HSL로 쓰면 배색을 숫자로 계산할 수 있다: 보색 hsl(h+180 …), 삼각 h+120·h+240, 유사색 h±30(유사색 간격은 이 사전의 예)."],
    aria: ["배색으로 고른 색도 글자·아이콘에 쓸 때는 명도 대비를 따로 확인하고, 색만으로 뜻을 전하지 않는다(NN/g: 색맹인 사람은 일부 색을 구분하지 못할 수 있다)."],
    keyboard: ["색 고르는 방법이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
    { title: "IxDF — Color Harmony", url: "https://ixdf.org/literature/topics/color-harmony" },
    { title: "IxDF — Complementary Colors", url: "https://ixdf.org/literature/topics/complementary-colors" },
    { title: "MDN — hsl()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl" },
  ],
};

export default term;
