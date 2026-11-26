import type { Term } from "../schema";

const term: Term = {
  slug: "elevation",
  nameKo: "엘리베이션",
  nameEn: "Elevation",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["엘리베이션", "높이", "높이 단계", "z축 높이", "띄우기", "톤 엘리베이션", "elevation", "elevation level", "surface elevation", "tonal elevation"],
  tagline: "면이 얼마나 떠 있는지의 단계",
  summary:
    "화면의 면이 뒤의 면에서 얼마나 떠 있어 보이는지를 정한 단계. 머티리얼 3는 '두 면 사이의 z축 거리'라 하고 dp로 잰다. 플루언트는 '그림자와 빛을 써서 물체와 그 뒤 면 사이에 지각되는 거리'라 하고, 높이로 시각적 단서를 만들어 훑어보기를 돕고 중요도를 나타낸다고 한다. 높이를 그리는 방법은 출처마다 다르다 — 플루언트는 그림자의 흐림 크기로, 머티리얼 3는 그림자나 색이 다른 면(tonal surface)으로, 애틀래시안은 면의 색과 그림자를 짝지어(다크 모드에서는 높을수록 면이 밝아짐) 나타낸다.",
  table: {
    head: ["출처", "단계", "높이를 그리는 법"],
    rows: [
      ["머티리얼 3", "레벨(dp로 잰 거리)", "그림자 또는 색이 다른 면 — M2와 달리 그림자는 필요할 때만, 색으로 높이를 나타낸다"],
      ["플루언트 2", "그림자 2·4·8·16(낮은 단계), 28·64(높은 단계)", "숫자 = 흐림 px. 날카로운 그림자는 가까움, 크고 부드러운 그림자는 멂"],
      ["애틀래시안", "sunken·default·raised·overlay(+ 특수 overflow)", "면 색 + 그림자 짝. raised·overlay만 그림자. 다크 모드는 높을수록 면이 밝음"],
    ],
  },
  usage: [
    "어디에 어느 단계: 플루언트 표는 라이트·다크 칸이 따로다 — 그림자 16은 라이트에서 테두리 없는 카드·눌린 FAB, 다크에서 콜아웃·호버 카드, 28은 둘 다 바텀시트·사이드 내비게이션·올라온 탭 바, 64는 라이트 팝업 다이얼로그·다크 패널과 팝업 다이얼로그. 애틀래시안은 overlay를 모달·다이얼로그·드롭다운 메뉴·떠 있는 툴바에 둔다.",
    "상호작용: 머티리얼 3는 모든 머티리얼 버튼이 호버 때 한 레벨 오른다고 한다(예: FAB 3 → 4). 애틀래시안은 끄는 중인 UI를 overlay로 올렸다가 놓으면 원래 높이로 되돌린다.",
    "아껴 쓴다: 머티리얼 3는 적은 수의 레벨만 쓰라고 하고, 애틀래시안은 raised·overlay를 남발하면 화면이 어수선해진다며 테두리나 여백으로 충분하면 그것을 쓰라고 한다.",
    "다크 모드: 애틀래시안은 그림자가 잘 안 보여 면의 색도 바꾼다고 한다. 머티리얼 3의 '톤 엘리베이션(tonal surface)'도 색으로 높이를 나타낸다 — 둘을 같은 계열로 묶는 것은 이 사전의 설명.",
  ],
  confusables: [
    { slug: "shadow", diff: "엘리베이션은 '얼마나 떠 있나'라는 단계(거리)이고, 그림자는 그것을 그리는 수단 중 하나다. 머티리얼 3 토큰은 그림자·색을 갖지 않고 플랫폼이 단계마다 그림자 값을 정한다." },
    { slug: "material", diff: "엘리베이션은 면의 높이, 재질은 면의 질감(불투명·반투명·흐림)이다. 플루언트 Solid 재질은 색과 서로 다른 높이로 영역을 구분한다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 무엇을 먼저 보게 할지의 원리이고, 엘리베이션은 그 위계를 z축 높이로 만드는 한 방법이다(플루언트: 높이로 시각적 비중을 키워 위계를 만든다)." },
    { slug: "surface-color", diff: "엘리베이션은 면이 얼마나 떠 있는지이고, 표면은 그 면의 색이다. 카본은 다크 테마에서 층이 하나 더해질 때마다 표면을 한 단계 밝게 해 층을 보인다." },
  ],
  prompts: {
    ko: "카드 목록 화면의 높이 단계를 정리해 줘. 바닥 면은 그림자 없이(default), 카드는 낮은 그림자(raised), 카드에 호버하면 한 단계 위로, 드롭다운 메뉴와 다이얼로그는 가장 높은 단계(overlay). 다크 모드에서는 높은 면일수록 바탕을 조금 더 밝게 해 줘.",
    en: "Set up elevation levels for the card list: the base surface flat with no shadow (default), cards with a low shadow (raised), one level higher on hover, and dropdown menus and dialogs at the top level (overlay). In dark mode make higher surfaces slightly lighter.",
    wrong: [
      { text: "카드에 그림자 진하게 넣어 줘", slug: "shadow", why: "그림자만 말하면 단계가 정해지지 않는다. 여러 면이 겹칠 때는 '몇 단계 높이'로 말해야 메뉴·다이얼로그와 순서가 맞는다." },
      { text: "다크 모드에서도 그림자로만 높이 구분", why: "애틀래시안은 다크 모드에서 그림자가 잘 안 보여 면 색도 바꾼다고 한다." },
    ],
  },
  anatomy: {
    markup: [
      "단계를 토큰으로 정한다(예: elevation.surface.raised + elevation.shadow.raised 짝 — 애틀래시안). 겹침 순서는 z-index·최상위 층(top layer)으로 따로 정한다(이 사전의 설명).",
      "머티리얼 3 토큰은 z축 거리만 담고, 단계별 그림자·값은 플랫폼이 정한다.",
    ],
    aria: ["높이는 눈으로 보는 단서다. 다크 모드에서 높은 면 위의 글자 대비를 따로 확인한다(애틀래시안: 라이트에서 통과했다고 다크도 통과한다고 여기지 말 것)."],
    keyboard: ["높이가 바뀌어도 초점 순서는 그대로다. 다이얼로그처럼 가장 높은 면이 뜨면 초점을 그 안으로 옮긴다(이 사전의 설명)."],
  },
  sources: [
    { title: "Material Design 3 — Elevation overview", url: "https://m3.material.io/styles/elevation/overview" },
    { title: "Fluent 2 — Elevation", url: "https://fluent2.microsoft.design/elevation" },
    { title: "Atlassian Design — Elevation", url: "https://atlassian.design/foundations/elevation" },
    { title: "Fluent 2 — Material (Solid)", url: "https://fluent2.microsoft.design/material" },
  ],
};

export default term;
