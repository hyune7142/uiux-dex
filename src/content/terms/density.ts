import type { Term } from "../schema";

const term: Term = {
  slug: "density",
  nameKo: "밀도",
  nameEn: "Density / Information density",
  category: "style",
  subcategory: "spacing",
  aliases: ["밀도", "정보 밀도", "화면 밀도", "컴팩트 모드", "촘촘하게", "density", "information density", "compact", "comfortable", "cozy", "component density"],
  tagline: "같은 공간에 내용을 얼마나 빽빽이 담나",
  summary:
    "주어진 공간에 담기는 내용의 양과, 그것을 정하는 간격의 촘촘함. 머티리얼 3는 '정보 밀도는 주어진 공간 안의 내용(글·이미지·영상) 양'이라 하고, 여백·간격·안쪽 여백을 바꿔 밀도를 높이거나 낮춘다고 한다. 컴포넌트 밀도는 기본 0에서 -1·-2·-3으로 공간이 줄며, 보통 위아래 안쪽 여백이나 높이를 4dp씩 줄인다. 높은 밀도는 데이터 표처럼 많은 정보를 훑고 비교할 때 유용하고 목록·표·긴 폼의 밀도를 높이면 화면에 더 많이 담기지만, 메뉴에서 고르기처럼 집중이 필요한 작업에는 고를 자리가 좁아져 밀도를 높이지 말라고 한다. 카본은 간격 스케일의 큰 단계가 '디자인의 밀도를 조절하는 데' 쓰인다고 하고, 애틀래시안은 cozy·comfortable·compact 보기를 색이 아닌 테마의 예로 든다.",
  usage: [
    "목록·표·긴 폼은 밀도를 높이면 화면에 더 많이 담긴다(머티리얼 3). 메뉴에서 고르기처럼 집중이 필요한 작업과 스낵바·다이얼로그처럼 변화를 알리는 컴포넌트는 밀도를 높이지 않는다(머티리얼 3).",
    "머티리얼 3: 촘촘한 화면은 사람이 골라 켜게(opt in) 하고 기본값으로 두지 말라 — 터치 영역이 48×48 CSS px 아래가 되는 컴포넌트 축소는 기본으로 쓰지 말고, 고를 자리가 줄어드는 곳에는 조심해서 쓴다. 밀도 설정 자체는 기본 크기(48×48)로 둬 쉽게 되돌릴 수 있게.",
    "글자 크기는 그대로 두고 컨테이너 크기(여백)만 줄인다(머티리얼 3).",
  ],
  confusables: [
    { slug: "target-size", diff: "최소 터치 영역은 누를 수 있는 크기의 하한(접근성 기준)이고, 밀도는 간격을 줄여 더 많이 담는 것이다 — 머티리얼 3는 터치 영역이 48×48 아래가 되는 축소를 기본값으로 쓰지 말고 조심해서 쓰라고 한다." },
    { slug: "whitespace", diff: "여백은 빈 공간 자체, 밀도는 그 빈 공간을 줄이고 늘려 정해지는 담는 양이다." },
    { slug: "theme", diff: "테마는 토큰 값 묶음을 통째로 바꾸는 것이고, 밀도는 그중 간격을 바꾸는 한 갈래다 — 애틀래시안은 cozy·comfortable·compact 보기를 색 아닌 테마의 예로 든다." },
  ],
  prompts: {
    ko: "데이터 표에 밀도 선택을 넣어 줘: 기본(행 높이 52px)·조밀(44px)·최대 조밀(36px). 글자 크기는 그대로, 위아래 여백만 4px씩 줄이고, 체크박스·버튼의 터치 영역은 48×48을 유지해 줘. 선택은 설정 메뉴에서 키보드로도 바꿀 수 있게.",
    en: "Add a density setting to the data table: default (52px rows), compact (44px), most compact (36px). Keep font size, reduce vertical padding in 4px steps, keep 48×48 touch targets for checkboxes and buttons, and make the setting keyboard-accessible.",
    wrong: [
      { text: "드롭다운 메뉴 항목도 촘촘하게 줄여 줘", why: "머티리얼 3: 메뉴에서 고르기처럼 집중이 필요한 작업은 밀도를 높이지 마라 — 고를 자리가 좁아져 쓰기 어려워진다." },
    ],
  },
  anatomy: {
    markup: ["html[data-density=\"compact\"] 같은 상태로 간격 토큰 값만 바꾼다(이 사전의 설명 — 애틀래시안: 밀도는 테마로 바꿀 수 있다)."],
    aria: ["머티리얼 3: 기본 터치 영역 48×48 CSS px 이상, 밀도 조절 장치는 접근 가능해야 한다."],
    keyboard: ["밀도 선택은 라디오나 메뉴처럼 키보드로 고를 수 있게 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "Material Design 3 — Grids & spacing: Density", url: "https://m3.material.io/foundations/layout/grids-spacing/density" },
    { title: "Carbon Design System — Spacing overview", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
    { title: "Atlassian Design — Design tokens (themes)", url: "https://atlassian.design/foundations/tokens/design-tokens" },
  ],
};

export default term;
