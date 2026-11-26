import type { Term } from "../schema";

const term: Term = {
  slug: "hsl",
  nameKo: "HSL",
  nameEn: "HSL (hue, saturation, lightness)",
  category: "style",
  subcategory: "color",
  aliases: ["HSL", "색조 채도 명도", "색상 채도 밝기", "색조", "채도", "명도", "hsl()", "hsla", "hue", "saturation", "lightness", "hue saturation lightness"],
  tagline: "색을 색조·채도·명도 세 값으로 적는다",
  summary:
    "색을 색조(hue)·채도(saturation)·명도(lightness) 세 값으로 적는 방법. web.dev는 '색조는 색상환 위의 값으로 0~360도, 빨강에서 시작한다(0이자 360)', '채도는 고른 색조가 얼마나 선명한가 — 채도 0%면 회색으로 보인다', '명도는 흰색에서 검정까지 더해진 빛의 정도 — 100%면 늘 흰색'이라 설명한다. MDN은 hsl()이 'sRGB 색 공간의 색을 색조·채도·명도 성분으로 나타낸다'고 하고, 명도 100%는 흰색, 0%는 검정, 50%가 '보통'이며, 선택적인 알파 값으로 투명도를 더한다고 쓴다. hex(#3a86ff)와 달리 숫자 하나만 바꿔 '같은 색을 더 밝게', '같은 밝기의 다른 색'을 만들 수 있다.",
  table: {
    head: ["값", "범위", "바꾸면"],
    rows: [
      ["H 색조", "0~360도 (0·360 빨강, 120 초록, 240 파랑)", "색상환을 돈다 — 다른 색이 된다"],
      ["S 채도", "0~100% (0% 회색)", "선명함이 바뀐다"],
      ["L 명도", "0~100% (0% 검정, 50% 보통, 100% 흰색)", "밝기가 바뀐다"],
      ["A 알파 (선택)", "0~1 또는 0~100%", "투명도가 바뀐다 — hsl(220 80% 50% / 40%)"],
    ],
  },
  usage: [
    "같은 색조로 명도만 바꿔 연한 바탕·진한 글자 짝이나 색 단계를 만든다(이 사전의 설명).",
    "보색은 색조에 180도를 더하거나 빼서 구한다 — MDN: 10deg의 보색은 190deg.",
    "MDN·web.dev는 HSL 말고도 oklch() 같은 다른 색 표기를 다룬다. HSL의 명도는 색조마다 눈에 보이는 밝기가 같지 않을 수 있어(같은 50%라도 노랑은 밝고 파랑은 어둡게 보인다) 대비는 따로 잰다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "color-harmony", diff: "배색은 어울리는 색들의 관계이고, HSL은 색 하나를 적는 방법이다. HSL의 색조가 색상환 각도라 배색 계산(보색 ± 180)에 편하다." },
    { slug: "color-palette", diff: "색 팔레트는 쓰기로 정한 색 모음이고, HSL은 그 색을 적는 표기다. 같은 H·S에서 L만 바꾸면 팔레트의 단계를 만들 수 있다." },
    { slug: "gradient", diff: "그라디언트는 두 색 이상을 점점 이어 칠한 이미지이고, HSL은 그 양 끝 색을 적는 데 쓸 수 있는 표기다." },
  ],
  prompts: {
    ko: "버튼 색을 hsl로 정리해 줘: 기본 hsl(220 80% 50%), 호버는 명도만 42%, 연한 바탕은 명도 95%. 색조와 채도는 그대로 두고, 흰 글자와 기본·호버 색의 대비가 4.5:1 넘는지 확인해 줘.",
    en: "Express the button colors in hsl: base hsl(220 80% 50%), hover at 42% lightness, soft background at 95% lightness — keep hue and saturation fixed, and check white text reaches 4.5:1 on base and hover.",
    wrong: [
      { text: "색을 조금 더 밝게 해 줘", why: "얼마나·무엇을(명도만? 채도도?) 빠져 결과가 들쭉날쭉하다. HSL의 L 값으로 말하면 정확하다." },
      { text: "명도 50%면 다 같은 밝기니까 대비 괜찮지?", slug: "color-contrast", why: "HSL 명도는 눈에 보이는 밝기(휘도)와 같지 않다 — 명도 대비는 따로 계산한다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: ["hsl(220deg 80% 50%) 또는 hsl(220 80 50) — 단위는 생략할 수 있다(MDN). 투명도는 hsl(220 80% 50% / 0.4). hsla()는 hsl()의 다른 이름(MDN)."],
    aria: ["색 표기법이라 접근성은 결과 색의 명도 대비로 판단한다."],
    keyboard: ["색 표기법이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "web.dev Learn CSS — Color (HSL)", url: "https://web.dev/learn/css/color" },
    { title: "MDN — hsl()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/hsl" },
    { title: "IxDF — Color Harmony (Hue, Value, and Saturation)", url: "https://ixdf.org/literature/topics/color-harmony" },
  ],
};

export default term;
