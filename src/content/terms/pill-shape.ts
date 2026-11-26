import type { Term } from "../schema";

const term: Term = {
  slug: "pill-shape",
  nameKo: "알약 모양",
  nameEn: "Pill shape",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["알약 모양", "알약형", "필 모양", "완전히 둥근 모서리", "캡슐 모양", "pill shape", "pill-shaped", "fully rounded", "full radius", "capsule"],
  tagline: "짧은 변이 반원이 되게 끝까지 둥글린 네모",
  summary:
    "가로로 긴 네모의 모서리를 끝까지 둥글려 양 끝이 반원이 된 모양. 플루언트는 부품의 네 가지 기본 모양(사각형·원·알약·부리) 중 하나로 두고, '알약은 슬라이더의 트랙이나 토글의 홈 같은 길을 나타낼 수 있고, 태그·키워드·목록에서 고른 것을 보일 수도 있다'고 한다. 애틀래시안 radius.full(999px)은 완전히 둥근 반경이라 아바타 같은 원형 요소와 '알약 모양 요소'에 쓴다고 한다. 머티리얼 3 모서리 단계의 마지막 'Full'(완전히 둥근 모서리)이 같은 모양이고, 버튼은 기본으로 Full에 연결돼 있다.",
  usage: [
    "트랙·홈: 슬라이더 트랙, 토글 홈(플루언트).",
    "작은 이름표: 태그, 키워드, 목록에서 고른 항목(플루언트), 이모지 반응(애틀래시안 full).",
    "버튼: 머티리얼 3 버튼은 기본 Full — 덜 둥글게 하려면 토큰을 small·medium 같은 다른 단계로 다시 연결한다.",
    "CSS에서 높이의 절반 이상인 큰 값(예: 999px)을 주면 높이가 바뀌어도 늘 알약이 된다(애틀래시안 999px — 왜 큰 값인지는 이 사전의 설명). 50%를 주면 가로세로가 다를 때 타원이 된다(MDN: 퍼센트는 가로·세로 각각의 크기 기준).",
  ],
  confusables: [
    { slug: "corner-radius", diff: "모서리 반경은 둥글기의 값 전체(0부터)이고, 알약 모양은 그 끝값 — 짧은 변이 반원이 될 때까지 둥글린 모양이다." },
    { slug: "chip", diff: "칩은 고르거나 거르는 작은 버튼 부품이다. 칩이 흔히 알약 모양이지만, 알약 모양은 부품이 아니라 모양 이름이라 여러 곳에 쓰인다 — 플루언트는 트랙·태그·고른 항목에 두고(버튼은 사각형), 머티리얼 3는 버튼 기본을 Full로 둔다." },
  ],
  prompts: {
    ko: "필터 칩과 '구독하기' 버튼을 알약 모양으로 해 줘(border-radius: 999px). 높이 32px 칩은 좌우 안쪽 여백 12px, 높이 44px 버튼은 20px로 두고, 카드나 입력 칸은 알약으로 하지 말고 8px로 둬.",
    en: "Make the filter chips and the 'Subscribe' button pill-shaped (border-radius: 999px): 12px horizontal padding on the 32px-tall chips and 20px on the 44px-tall button. Keep cards and text inputs at 8px instead of pills.",
    wrong: [
      { text: "버튼에 border-radius 50% 줘서 알약", why: "50%는 가로·세로 크기를 각각 기준으로 해 가로로 긴 버튼이 타원이 된다(MDN). 알약은 높이 절반 이상의 길이 값(예: 999px)을 준다." },
      { text: "카드도 알약처럼 완전히 둥글게", slug: "corner-radius", why: "머티리얼 3: '카드처럼 정보가 빽빽한 부품에 큰 모서리나 Full 모서리를 주지 않도록 조심하라(Be careful not to)'." },
    ],
  },
  anatomy: {
    markup: ["border-radius: 9999px(또는 높이 절반 이상) — 이 사전의 설명. 애틀래시안 radius.full 값은 999px."],
    aria: ["모양은 뜻을 전하지 않는다. 알약 모양 태그가 누를 수 있는 것인지 아닌지는 역할(button·링크·그냥 글)로 알린다(이 사전의 설명)."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 초점 고리도 같은 알약 모양으로 둘러 준다(애틀래시안: 초점 고리 반경은 요소 반경 +2px)."],
  },
  sources: [
    { title: "Fluent 2 — Shapes (Pill)", url: "https://fluent2.microsoft.design/shapes" },
    { title: "Atlassian Design — Radius (radius.full)", url: "https://atlassian.design/foundations/radius" },
    { title: "Material Design 3 — Shape: corner radius scale (Full)", url: "https://m3.material.io/styles/shape/corner-radius-scale" },
    { title: "MDN — border-radius", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-radius" },
  ],
};

export default term;
