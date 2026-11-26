import type { Term } from "../schema";

const term: Term = {
  slug: "corner-radius",
  nameKo: "모서리 반경",
  nameEn: "Corner radius",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["모서리 반경", "모서리 둥글기", "둥근 모서리", "라운드", "라운딩", "코너 라운드", "corner radius", "border-radius", "rounded corners", "radius"],
  tagline: "모서리를 얼마나 둥글게 깎을지의 값",
  summary:
    "네모난 요소의 모서리를 얼마나 둥글게 깎을지 정한 값. CSS border-radius는 '요소 바깥 테두리 모서리를 둥글게' 하며, 반경 하나면 원형 모서리, 둘이면 타원형 모서리가 된다(MDN). 디자인 시스템은 이것을 단계(토큰)로 정해 부품마다 다르게 쓰지만 값은 출처마다 다르다 — 머티리얼 3는 0부터 '완전히 둥글게'까지 10단계, 플루언트는 대부분 4px를 기본으로, 애틀래시안은 2px부터 16px와 999px(완전히 둥근)까지 둔다.",
  table: {
    head: ["출처", "단계와 값", "어디에"],
    rows: [
      ["머티리얼 3", "None 0 · 4 · 8 · 12 · 16 · 20 · 28 · 32 · 48dp · Full", "버튼은 기본으로 Full에 연결. 카드처럼 정보가 빽빽한 부품에 큰·Full 모서리 주의"],
      ["플루언트 2", "None 0 · Small 2 · Medium 4 · Large 8 · X-Large 12px · Circle 50%", "대부분 4px, 32px보다 작은 것은 2px, 큰 부품은 8·12px. 화면 가장자리에 닿는 부품은 둥글리지 않음"],
      ["애틀래시안", "xsmall 2 · small 4 · medium 6 · large 8 · xlarge 12 · xxlarge 16 · full 999px", "버튼·입력 medium, 카드·메뉴 large, 모달 xlarge, 아바타 full. 초점 고리는 +2px"],
    ],
  },
  usage: [
    "겹친 모서리(바깥 상자 안에 안쪽 상자): 머티리얼 3는 같은 반경을 쓰면 불균형해 보인다며 '바깥 반경 − 안쪽 여백 = 안쪽 반경'으로 맞추라고 한다(예: 48 − 14 = 34dp, optical roundness).",
    "붙어 있는 여러 요소(분할 버튼의 두 쪽 등) 사이에는 어색한 틈이 생기지 않게 안쪽 모서리를 둥글리지 않는다(플루언트). 머티리얼 3는 메뉴·분할 버튼처럼 붙은 항목에 비대칭 모서리(inner corners)를 쓴다.",
    "초점 고리는 요소에서 2px 떨어지고 반경은 요소 반경 +2px로 맞춘다(애틀래시안).",
  ],
  confusables: [
    { slug: "pill-shape", diff: "모서리 반경은 얼마나 둥글지의 값 전체이고, 알약 모양은 그 끝값 — 짧은 변이 완전한 반원이 되도록 끝까지 둥글린 모양이다(머티리얼 3 Full, 애틀래시안 radius.full)." },
    { slug: "border", diff: "테두리는 경계선(두께·색)이고, 모서리 반경은 그 경계의 모서리 모양이다. CSS에서 이름이 border-radius라 헷갈리지만 테두리가 없어도 바탕·그림자가 둥글게 깎인다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "앱의 모서리 반경을 토큰으로 정리해 줘: 작은 배지·체크박스 2px, 버튼·입력 칸 6px, 카드·드롭다운 8px, 모달 12px, 아바타는 완전한 원. 카드 안에 들어가는 이미지는 '카드 반경 − 안쪽 여백'으로 계산해 줘.",
    en: "Turn the app's corner radii into tokens: 2px for small badges and checkboxes, 6px for buttons and inputs, 8px for cards and dropdowns, 12px for modals, fully round for avatars. Inner images inside a card should use the card radius minus its padding.",
    wrong: [
      { text: "모든 걸 똑같이 16px로 둥글게", why: "디자인 시스템은 크기·역할마다 반경 단계를 나눈다. 겹친 상자는 같은 값이면 불균형해 보인다(머티리얼 3)." },
      { text: "버튼 모서리를 완전히 둥글게(라운드)", slug: "pill-shape", why: "끝까지 둥글리면 알약 모양이다. '라운드'만 말하면 몇 px인지 정해지지 않는다." },
    ],
  },
  anatomy: {
    markup: ["border-radius: 8px; 모서리마다 다르게 border-top-left-radius 등, 타원은 가로/세로 반경을 '/'로 나눠 준다(MDN)."],
    aria: ["모양은 접근성 트리에 나오지 않는다. 초점 고리 반경은 요소 반경 +2px로 맞춘다(애틀래시안). 그래야 둥근 모서리와 초점 윤곽이 어긋나거나 잘려 보이지 않는다는 이유는 이 사전의 설명."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — border-radius", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius" },
    { title: "Material Design 3 — Shape: corner radius scale", url: "https://m3.material.io/styles/shape/corner-radius-scale" },
    { title: "Fluent 2 — Shapes (Corner radius)", url: "https://fluent2.microsoft.design/shapes" },
    { title: "Atlassian Design — Radius", url: "https://atlassian.design/foundations/radius" },
  ],
};

export default term;
