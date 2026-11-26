import type { Term } from "../schema";

const term: Term = {
  slug: "uniform-connectedness",
  nameKo: "연결성",
  nameEn: "Law of uniform connectedness",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["연결성", "연결성의 법칙", "균일 연결성", "균일 연결성의 법칙", "law of uniform connectedness", "uniform connectedness", "connectedness", "unified connectedness", "선으로 이으면 한 묶음"],
  tagline: "선 등으로 이어진 것끼리 더 관련 있어 보인다",
  summary:
    "시각적으로 이어진 요소가 이어지지 않은 요소보다 더 관련 있어 보이는 원리(Laws of UX의 정의). NN/g는 '(예를 들어 선으로) 이어진 요소는 함께 속한 것으로 보이며, 이 원리는 항목 사이의 작은 차이를 뒤집을 만큼 강하다'고 설명한다. Laws of UX·IxDF는 게슈탈트 묶음 원리의 다섯 범주(근접성·유사성·연속성·폐쇄성·연결성) 중 하나로 든다.",
  usage: [
    "선·화살표처럼 눈에 보이는 연결로 한 요소에서 다음 요소로 잇는다(Laws of UX). 항목 사이에 작은 차이가 있어도 이어 두면 한 묶음으로 보인다(NN/g).",
    "이 사전의 설명: 단계 표시기의 단계 사이 선, 타임라인의 세로 줄이 이 원리를 쓰는 대표 부품이다 — 선이 순서와 관계를 보여 준다.",
    "출처마다 범위가 다르다. Laws of UX·IxDF는 색·테(frame)·상자로 묶는 것도 연결성에 넣는다(구글 검색 결과의 테두리 예). 이 사전은 NN/g처럼 선으로 잇는 것을 연결성, 경계 안에 넣는 것을 공통 영역으로 나눠 설명한다.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 연결성은 그중 '이어져 있음'으로 묶는 하나다." },
    { slug: "common-region", diff: "공통 영역은 같은 경계 안에 넣어 묶고, 연결성(이 사전의 나눔)은 선으로 이어 묶는다. Laws of UX·IxDF는 둘을 겹쳐 쓰기도 한다." },
    { slug: "step-indicator", diff: "단계 표시기는 여러 단계 중 지금 위치를 보여 주는 부품이고, 연결성은 그 단계들 사이의 선이 단계를 한 흐름으로 묶어 보이게 하는 원리다(이 사전의 설명)." },
    { slug: "timeline", diff: "타임라인은 사건을 시간 순으로 늘어놓은 부품이고, 연결성은 그 점들을 잇는 줄이 사건들을 한 흐름으로 보이게 하는 원리다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "가입 단계 표시기에 연결성을 적용해 줘. 1·2·3단계 동그라미를 가로선으로 잇고, 끝낸 구간의 선만 강조색으로 칠해 줘. 선은 장식이니 화면 낭독기에는 숨기고(aria-hidden), 지금 단계는 aria-current=\"step\"으로 알려 줘.",
    en: "Apply uniform connectedness to the sign-up step indicator: join the circles for steps 1, 2 and 3 with a horizontal line, and color only the completed segments with the accent. The lines are decorative, so hide them from screen readers (aria-hidden) and mark the current step with aria-current=\"step\".",
    wrong: [
      { text: "단계마다 카드로 따로 감싸 줘", slug: "card", why: "경계로 감싸 단계 하나하나를 떼어 보이게 한다. 이어진 흐름을 보이려면 잇는 선이 맞다." },
      { text: "선은 빼고 동그라미만 나란히 둬 줘", why: "이 사전의 설명: 선을 빼면 단계가 이어진 흐름이라는 시각 단서가 하나 줄어든다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 잇는 선(border, ::before, svg line)과 화살표로 나타난다.",
      "이어진 순서는 ol 같은 순서 있는 구조로 둔다.",
    ],
    aria: ["선은 장식이니 aria-hidden으로 숨기고, 선이 전하는 순서·관계는 구조(ol, aria-current=\"step\")로 같게 전한다(WCAG 1.3.1)."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Laws of UX — Law of Uniform Connectedness", url: "https://lawsofux.com/law-of-uniform-connectedness/" },
    { title: "Nielsen Norman Group — Connectedness: Gestalt Principle for User Interface Design (Video)", url: "https://www.nngroup.com/videos/connectedness-gestalt/" },
    { title: "Interaction Design Foundation — What is the Law of Uniform Connectedness?", url: "https://ixdf.org/literature/topics/law-of-uniform-connectedness" },
    { title: "W3C — Understanding SC 1.3.1: Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" },
  ],
};

export default term;
