import type { Term } from "../schema";

const term: Term = {
  slug: "outlined-filled-icons",
  nameKo: "외곽선·채움 아이콘",
  nameEn: "Outlined / Filled icons",
  category: "style",
  subcategory: "iconography",
  aliases: ["외곽선 아이콘", "채움 아이콘", "라인 아이콘", "선 아이콘", "솔리드 아이콘", "outlined icons", "filled icons", "line icons", "solid icons", "icon fill", "fill variant"],
  tagline: "선만 그린 아이콘과 속을 채운 아이콘",
  summary:
    "같은 아이콘을 선만 그린 모양과 속을 채운 모양 두 가지로 두고 상태에 따라 바꿔 쓰는 것. 애플 HIG는 'SF Symbols에서 가장 흔한 변형은 외곽선(outline)이며, 외곽선 심볼은 속이 찬 부분이 없어 글자처럼 보인다'고 하고, 대부분의 심볼에 채움(fill) 변형이 있어 선택을 나타내는 데 쓸 수 있다고 한다. 머티리얼 3는 '채움(Fill)은 외곽선 스타일에서 반전되거나 채워진 스타일로 바꿀 수 있게 하며', 채움이 없음·있음 상태를 전할 수 있다고 하고, 하단 내비게이션의 선택·미선택에 쓰는 예를 든다. 플루언트는 Regular 아이콘을 길 찾기·동작 고르기에, Filled 아이콘을 선택 상태 강조나 조금 더 무게가 필요한 작은 곳에 쓴다고 한다.",
  usage: [
    "탭 바·하단 내비게이션: 고른 탭은 채움, 나머지는 외곽선(머티리얼 3, 애플 fill 변형, 플루언트 Filled = 선택 강조).",
    "즐겨찾기·좋아요처럼 켜고 끄는 상태: 꺼짐은 외곽선, 켜짐은 채움(머티리얼 3: 채움 없음·있음 상태 전환).",
    "머티리얼 3: 외곽선 아이콘은 가볍고 깔끔해 빽빽한 UI에 잘 맞는다.",
  ],
  confusables: [
    { slug: "icon-stroke-weight", diff: "외곽선·채움은 아이콘 속을 채우느냐의 변형이고, 획 굵기는 선이 얼마나 두꺼운가다 — 머티리얼 3는 둘(fill·weight)을 아이콘의 서로 다른 축으로 둔다." },
    { slug: "icon-button", diff: "아이콘 버튼은 아이콘만 있는 누르는 부품이고, 외곽선·채움은 그 아이콘의 모양 변형이다 — 아이콘 버튼의 켜짐 상태를 채움으로 보여 줄 수 있다(이 사전의 설명)." },
    { slug: "illustration", diff: "일러스트레이션은 생각이나 상황을 설명하는 큰 그림이고, 아이콘은 동작·대상을 나타내는 작은 기호다(이 사전의 설명)." },
    { slug: "icon", diff: "아이콘은 작은 그림 기호 자체(상위 개념)이고, 외곽선·채움 아이콘은 그것을 그리는 방식의 두 갈래다." },
  ],
  prompts: {
    ko: "하단 탭 바 아이콘을 외곽선·채움으로 나눠 줘: 고른 탭은 채움 아이콘 + 강조색, 나머지는 외곽선 아이콘 + 회색. 고른 탭은 aria-current=\"page\"로도 알리고, 색만이 아니라 채움으로도 구분되게.",
    en: "Split bottom tab bar icons into outlined and filled: the selected tab uses a filled icon in the accent color, others outlined in gray. Mark the selected tab with aria-current=\"page\" so it's distinguished by fill, not color alone.",
    wrong: [
      { text: "선택된 탭은 아이콘 색만 바꿔 줘", why: "색만으로 상태를 알리게 된다. 채움 변형을 함께 쓰면 색을 구분하기 어려워도 알아본다(애플: fill 변형으로 선택 표시)." },
    ],
  },
  anatomy: {
    markup: ["두 모양을 따로 두거나(SVG 두 개), Material Symbols 같은 가변 아이콘 글꼴이면 font-variation-settings: \"FILL\" 0 → 1 (머티리얼 3 Fill 축 0~1)."],
    aria: ["채움 변화는 눈으로 보는 신호다 — 상태는 aria-pressed·aria-selected·aria-current로도 알린다(이 사전의 설명)."],
    keyboard: ["아이콘 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Apple HIG — SF Symbols (Design variants)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
    { title: "Material Design 3 — Applying icons (Fill)", url: "https://m3.material.io/styles/icons/applying-icons" },
    { title: "Fluent 2 — Iconography (Regular · Filled)", url: "https://fluent2.microsoft.design/iconography" },
  ],
};

export default term;
