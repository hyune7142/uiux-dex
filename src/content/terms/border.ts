import type { Term } from "../schema";

const term: Term = {
  slug: "border",
  nameKo: "테두리",
  nameEn: "Border",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["테두리", "외곽선", "보더", "선 두께", "테두리 두께", "획", "border", "stroke", "border width", "stroke thickness", "outline"],
  tagline: "면의 경계를 그리는 선 — 두께와 색",
  summary:
    "면이나 부품의 경계를 그리는 선. 애틀래시안은 테두리가 '경계를 정하고 강조를 더하며', 두께 토큰은 테두리가 얼마나 눈에 띄는지를, 색 토큰은 그 뜻을 정한다고 한다 — 기본 1px, 고른 상태 2px, 초점 고리 2px. 플루언트는 '테두리는 카드처럼 채움이 없는 모양에서 둘러싼 컨테이너를 알아보게 한다'고 하고, 선(stroke) 두께를 Thin 1px·Thick 2px·Thicker 3px(모바일 4)·Thickest 4px(모바일 6)로 둔다.",
  table: {
    head: ["출처", "두께", "쓰임"],
    rows: [
      ["애틀래시안", "border.width 1px", "모든 부품 테두리와 구분선의 기본"],
      ["애틀래시안", "border.width.selected 2px", "고른 것(활성 탭·고른 항목) — color.border.selected와 짝"],
      ["애틀래시안", "border.width.focused 2px", "초점 고리 — color.border.focused와 짝"],
      ["플루언트 2", "Thin 1 · Thick 2 · Thicker 3/4 · Thickest 4/6px (웹/모바일)", "요소 크기에 맞춰 두께를 고른다 — 아바타 활동 고리는 작으면 2px, 크면 4px"],
    ],
  },
  usage: [
    "채움이 없는 카드의 경계, 입력 칸 둘레, 구분선(애틀래시안: 기본 두께가 구분선에도 같다).",
    "상태 표시: 고른 상태는 두께와 색을 함께 바꾼다 — 애틀래시안은 고른 상태와 초점 상태를 따로, 둘이 겹칠 때도 각각 보이게 확인하라고 한다.",
    "옅은 바탕색만으로는 경계가 안 보일 때 강조 테두리를 짝지어 3:1 대비를 맞춘다(애틀래시안).",
    "애틀래시안은 높이(raised)를 남발하지 말고 테두리나 여백으로 충분하면 그것으로 묶으라고 한다. 평평한 카드는 기본 면 + 테두리.",
  ],
  confusables: [
    { slug: "divider", diff: "구분선은 내용 사이를 가르는 선 하나(부품)이고, 테두리는 면을 둘러싸는 경계다. 애틀래시안은 둘에 같은 기본 두께(1px)를 쓴다." },
    { slug: "shadow", diff: "테두리는 경계를 선으로, 그림자는 높이를 번짐으로 보인다. 플루언트는 윈도우에서 가장자리를 잡는 짧은 그림자(key) 대신 선(stroke)을 쓴다고 한다." },
    { slug: "corner-radius", diff: "모서리 반경은 경계의 모서리 모양이고, 테두리는 경계선의 두께·색이다." },
    { slug: "brutalism", diff: "네오 브루탈리즘은 두꺼운 테두리를 그림자·그라디언트 대신 구조를 만드는 주된 표현으로 쓴다(NN/g)." },
    { slug: "icon-stroke-weight", diff: "아이콘 획 굵기는 아이콘을 그리는 선의 두께이고, 테두리는 면을 둘러싼 선이다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "목록 카드 테두리를 상태별로 정리해 줘: 기본 1px 회색, 고른 카드는 2px 강조색, 키보드 초점은 카드 밖 2px 떨어진 2px 초점 고리. 고른 카드에 초점이 와도 고른 테두리가 보이게, 테두리 색은 바탕과 3:1 이상으로.",
    en: "Define border states for the list cards: 1px gray by default, 2px accent for the selected card, and a separate 2px focus ring offset 2px outside the card for keyboard focus. Keep the selected border visible when focused, and make border colors at least 3:1 against the background.",
    wrong: [
      { text: "고른 카드에 초점 테두리 같이 써", slug: "focus-visible", why: "애틀래시안은 고른 상태와 초점을 다른 토큰 짝으로 나누고, 고른 것에 초점이 와도 고른 표시가 남아야 한다고 한다." },
      { text: "카드 사이에 테두리 넣어서 나눠", slug: "divider", why: "내용 사이를 가르는 선 하나라면 구분선이다. 면 둘레를 감싸려면 테두리다." },
    ],
  },
  anatomy: {
    markup: ["border: 1px solid <색> — 두께 토큰과 색 토큰을 짝지어 쓴다(애틀래시안). 초점 고리는 레이아웃을 밀지 않는 outline(+ outline-offset)으로 그리는 경우가 많다(이 사전의 설명)."],
    aria: ["부품을 알아보는 데 필요한 테두리는 이웃한 색과 3:1 이상(WCAG 1.4.11 — 애틀래시안도 3:1을 말한다)."],
    keyboard: ["초점 고리는 Tab으로 옮겨 다닐 때 지금 어디 있는지 보여 준다(애틀래시안 border.width.focused)."],
  },
  sources: [
    { title: "Atlassian Design — Border", url: "https://atlassian.design/foundations/border" },
    { title: "Fluent 2 — Shapes (Border, Stroke)", url: "https://fluent2.microsoft.design/shapes" },
    { title: "Atlassian Design — Elevation", url: "https://atlassian.design/foundations/elevation" },
    { title: "W3C — Understanding SC 1.4.11: Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" },
  ],
};

export default term;
