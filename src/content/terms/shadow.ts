import type { Term } from "../schema";

const term: Term = {
  slug: "shadow",
  nameKo: "그림자",
  nameEn: "Shadow",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["그림자", "드롭 섀도", "박스 그림자", "텍스트 그림자", "글자 그림자", "안쪽 그림자", "shadow", "drop shadow", "box-shadow", "text-shadow", "inset shadow", "key shadow", "ambient shadow"],
  tagline: "면 아래 그림자로 떠 있음을 보인다",
  summary:
    "요소 둘레나 아래에 그림자를 그려 깊이와 떠 있음을 보이는 효과. CSS에서는 box-shadow가 '요소의 테두리 상자 둘레에 그림자 효과를 더하고', X·Y 오프셋, 흐림·퍼짐 반경, 색으로 그리며 쉼표로 여러 개를 겹칠 수 있다(MDN). text-shadow는 글자에 그림자를 준다 — box-shadow와 거의 같지만 퍼짐 값과 inset이 없다(web.dev). 플루언트는 '날카롭고 또렷한 그림자는 면에 가까움을, 크고 부드러운 그림자는 더 먼 거리를' 나타낸다고 하고, 가장자리를 정하는 날카로운 방향 그림자(key)와 거리를 암시하는 부드럽게 퍼진 그림자(ambient)를 겹친다. USWDS는 그림자 토큰이 '흔히 높이를 나타내는 데 쓰이며' 드롭 섀도(box-shadow)의 크기를 정한다고 한다.",
  kinds: {
    parent: "그림자",
    children: [
      { name: "바깥 그림자 (drop shadow)", note: "box-shadow 기본 — 면이 떠 보인다" },
      { name: "안쪽 그림자 (inset)", note: "inset 키워드 — 그림자가 테두리 안쪽에 생겨 눌린 듯 보인다(MDN·web.dev)" },
      { name: "텍스트 그림자", note: "text-shadow — 글자 모양을 따라간다, 퍼짐·inset 없음(web.dev)" },
    ],
  },
  usage: [
    "그림자 크기로 높이를 나타낸다: 플루언트 그림자 단계의 숫자는 흐림 px다(그림자 2 = 흐림 2px, 그림자 64 = 흐림 64px).",
    "그림자 방향을 일정하게 해 하나의 빛이 있는 것처럼 보이게 한다(플루언트).",
    "색 있는 면 위에서는 같은 그림자가 덜 떠 보인다 — 플루언트는 면 색의 휘도로 그림자 불투명도를 바꾸는 브랜드 그림자 토큰을 쓴다.",
    "MDN: 오프셋이 둘 다 0이면 그림자는 요소 뒤에 깔리고, 흐림·퍼짐이 있으면 둘레로 번진다. 퍼짐이 음수면 그림자가 줄어든다.",
  ],
  confusables: [
    { slug: "elevation", diff: "엘리베이션은 면이 떠 있는 단계(거리)이고, 그림자는 그것을 그리는 수단이다. 머티리얼 3는 그림자 대신 색으로 높이를 나타내기도 한다." },
    { slug: "neumorphism", diff: "뉴모피즘은 밝은 그림자와 어두운 그림자 두 개를 배경과 같은 색 판에 줘 튀어나오거나 눌린 듯 보이게 하는 특정 스타일이다." },
    { slug: "css-filter", diff: "filter: drop-shadow()는 알파 마스크(투명한 그림의 실제 윤곽)를 따라 그림자를 그리고, box-shadow와 거의 같지만 inset·퍼짐 값이 없다(web.dev filters). box-shadow는 요소의 테두리 상자 둘레에 그린다(MDN)." },
    { slug: "border", diff: "그림자는 높이를 번짐으로, 테두리는 경계를 선으로 보인다. 애틀래시안은 평평한 카드를 기본 면 + 테두리로 만들고, 플루언트는 윈도우에서 가장자리를 잡는 짧은 그림자(key) 대신 선을 쓴다고 한다." },
  ],
  prompts: {
    ko: "카드 그림자를 두 겹으로 만들어 줘: 가장자리를 잡는 짧고 진한 그림자(0 1px 2px, 14%)와 거리를 보이는 크고 옅은 그림자(0 8px 16px, 14%). 호버하면 큰 그림자만 커지게, 다크 모드에서는 불투명도를 높여 줘.",
    en: "Give the card a two-layer shadow: a short, darker key shadow (0 1px 2px, 14%) for the edge and a larger, softer ambient shadow (0 8px 16px, 14%) for distance. On hover grow only the large shadow, and raise the opacity in dark mode.",
    wrong: [
      { text: "아이콘 PNG에 box-shadow로 그림자", slug: "css-filter", why: "box-shadow는 그림의 투명한 부분까지 네모로 그림자를 만든다. 모양을 따라가려면 filter: drop-shadow()다." },
      { text: "글자에 box-shadow 줘", why: "글자 모양을 따라가는 그림자는 text-shadow다(MDN)." },
    ],
  },
  anatomy: {
    markup: [
      "box-shadow: [inset] X Y 흐림 퍼짐 색 — 쉼표로 여러 개(MDN). text-shadow: X Y 흐림 색(MDN).",
      "이 사전의 설명: 그림자 값은 높이 단계 토큰으로 묶어 같은 단계는 같은 그림자를 쓴다.",
    ],
    aria: ["그림자만으로 경계나 상태를 알리면 대비가 낮을 수 있다. 꼭 필요한 경계는 테두리나 색 차이로도 보인다(이 사전의 설명). 그림자 위 글자의 text-shadow는 장식이다."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 호버로 그림자를 키우면 키보드 초점(:focus-visible)에도 같은 단서를 준다(이 사전의 설명)."],
  },
  sources: [
    { title: "MDN — box-shadow", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-shadow" },
    { title: "MDN — text-shadow", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-shadow" },
    { title: "web.dev — Learn CSS: Shadows", url: "https://web.dev/learn/css/shadows" },
    { title: "Fluent 2 — Elevation (Shadow system)", url: "https://fluent2.microsoft.design/elevation" },
    { title: "USWDS — Shadow tokens", url: "https://designsystem.digital.gov/design-tokens/shadow/" },
    { title: "web.dev — Learn CSS: Filters (drop-shadow)", url: "https://web.dev/learn/css/filters" },
    { title: "Material Design 3 — Elevation overview", url: "https://m3.material.io/styles/elevation/overview" },
    { title: "Atlassian Design — Elevation", url: "https://atlassian.design/foundations/elevation" },
  ],
};

export default term;
