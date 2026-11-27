import type { Term } from "../schema";

const term: Term = {
  slug: "interaction-state-color",
  nameKo: "상호작용 상태 색",
  nameEn: "Interaction state colors",
  category: "style",
  subcategory: "color",
  aliases: ["상호작용 상태 색", "인터랙션 상태 색", "호버 색", "눌림 색", "선택 색", "비활성 색", "상태 레이어", "interaction state colors", "hover color", "pressed color", "active color", "selected color", "state layer"],
  tagline: "올림·누름·고름에 따라 바뀌는 조작 색",
  summary:
    "마우스를 올리거나(hover) 누르거나(pressed) 고를 때(selected) 컴포넌트 색이 바뀌는 규칙. 플루언트는 '대체로 조작할수록 컴포넌트가 어두워진다 — 가장 밝은 기본 상태에서 더 어두운 호버, 가장 어두운 선택 상태까지'라 하고, 초점 상태는 색 대신 테두리를 두껍게 하며, 윈도우는 반대로 조작할수록 밝아진다고 쓴다. 애틀래시안은 hovered·pressed·selected·focused·disabled 토큰을 쓰고 '고름과 초점을 구분하라'고 한다. 카본은 값이 Black~Gray 70(카본은 숫자가 클수록 어둡다)이면 조작 때 밝아지고 Gray 60~White면 어두워진다고 하며, 호버는 반 단계·눌림(active)은 두 단계·고름은 한 단계 차이로 정한다. 머티리얼 3는 같은 색의 반투명 막(상태 레이어)을 덮는다: 호버 +8%, 초점 +10%, 누름 +10%, 끌기 +16% 불투명도.",
  table: {
    head: ["상태", "플루언트", "카본", "머티리얼 3 (상태 레이어)"],
    rows: [
      ["호버", "기본보다 어둡게", "반 단계 — Black~70(어두운 쪽)은 밝게, 60~White는 어둡게", "+8%"],
      ["누름", "—", "두 단계 (예: Blue 60 → Blue 80)", "+10%"],
      ["고름", "가장 어둡게", "한 단계", "—"],
      ["초점", "색은 그대로, 테두리를 두껍게", "2px 테두리($focus)", "+10%"],
    ],
  },
  usage: [
    "버튼·목록 항목·메뉴 항목처럼 누를 수 있는 모든 것에 같은 규칙을 적용해 반응을 일관되게 한다.",
    "고름은 조작이 끝난 뒤에도 남고, 초점은 지금 키보드가 있는 곳이다 — 애틀래시안: 둘 다일 때는 고름 표시를 유지하고 초점 표시를 더한다. 고름은 체크 표시·밑줄·테두리처럼 색 말고 다른 단서와 짝짓는다.",
    "호버·누름은 잠깐 생기는 상태라 지금 상태(기본 또는 고름) 위에 겹친다(애틀래시안).",
    "카본: 비활성 상태는 대비 기준 대상이 아니며 일부러 흐리게, 늘 회색 계열로 칠한다. 호버 색은 호버에만 쓴다.",
    "머티리얼 3: '상태 레이어는 요소 위에 덮어 그 상태를 나타내는 반투명 막이다(A state layer is a semi-transparent covering on an element that indicates its state).'",
  ],
  confusables: [
    { slug: "semantic-color", diff: "시맨틱 색(상태 색)은 성공·오류처럼 결과의 뜻을 알리는 색이고, 상호작용 상태 색은 올림·누름·고름처럼 조작에 반응하는 색이다." },
    { slug: "focus-visible", diff: "초점 표시는 키보드 초점이 어디 있는지 보이는 윤곽(접근성 기준)이다. 상호작용 상태 색은 호버·누름·고름의 색 변화 규칙이고, 플루언트·애틀래시안은 초점을 색이 아니라 테두리로 따로 그린다." },
    { slug: "opacity", diff: "불투명도는 투명한 정도 자체이고, 머티리얼 3 상태 레이어는 그것을 이용해 같은 색 막을 8~16%로 덮어 상태를 보이는 한 방법이다." },
    { slug: "interaction-states", diff: "상호작용 상태는 기본·호버·초점·눌림·비활성 같은 상태의 종류와 뜻·동작·접근성이다. 상호작용 상태 색은 그 상태마다 색을 얼마나 바꿀지 정하는 규칙이다." },
  ],
  prompts: {
    ko: "버튼의 상호작용 상태 색을 정해 줘: 기본, 호버(한 단계 어둡게), 누름(두 단계 어둡게), 선택(진한 바탕 + 체크 아이콘), 비활성(회색, 불투명도 낮춤). 초점은 색을 바꾸지 말고 2px 초점 고리로 따로 그리고, 다크 모드에서는 호버를 밝게 해 줘.",
    en: "Define button interaction state colors: rest, hover (one step darker), pressed (two steps darker), selected (strong fill plus a check icon), disabled (gray, reduced opacity). Draw focus as a separate 2px ring without changing color, and lighten on hover in dark mode.",
    wrong: [
      { text: "선택된 항목은 초점 색으로 표시해 줘", slug: "focus-visible", why: "애틀래시안은 고름과 초점을 구분하고, 초점 토큰을 고름 표시에 쓰지 말라고 한다." },
      { text: "호버하면 색 바꿔 줘", why: "어둡게인지 밝게인지, 얼마나인지가 빠져 상태마다 제각각이 된다. 단계(반 단계·한 단계)나 상태 레이어 %로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: :hover, :active(누름), :focus-visible(초점), [aria-selected=\"true\"]·[aria-pressed=\"true\"]·:checked(고름), :disabled 상태마다 색 변수를 바꾼다(이 사전의 설명).",
      "머티리얼 3 상태 레이어: 내용 색(보통 on 색)으로 칠한 막을 상태별 불투명도로 덮는다 — 한 번에 하나의 상태 레이어만.",
    ],
    aria: ["고름은 aria-selected·aria-pressed·aria-checked로도 알린다(이 사전의 설명). 색 말고 체크·밑줄·테두리·모양 변화 같은 단서를 함께 둔다(애틀래시안)."],
    keyboard: ["초점이 온 요소는 색이 아니라 초점 고리로 보인다 — 카본은 초점 표시가 3:1 대비를 넘어야 한다고 쓴다."],
  },
  sources: [
    { title: "Fluent 2 — Color (Interaction States)", url: "https://fluent2.microsoft.design/color" },
    { title: "Atlassian Design — Color (Interaction states)", url: "https://atlassian.design/foundations/color" },
    { title: "Carbon Design System — Color overview (Interaction states)", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "Material Design 3 — States: State layers", url: "https://m3.material.io/foundations/interaction/states/state-layers" },
  ],
};

export default term;
