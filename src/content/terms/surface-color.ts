import type { Term } from "../schema";

const term: Term = {
  slug: "surface-color",
  nameKo: "표면",
  nameEn: "Surface",
  category: "style",
  subcategory: "color",
  aliases: ["표면", "서피스", "표면 색", "배경 면", "레이어", "면 색", "surface", "surface color", "surface container", "layer", "background layer", "layering"],
  tagline: "글자·버튼이 놓이는 배경 면과 그 층",
  summary:
    "글자·아이콘·버튼이 올라가는 배경 면, 그리고 면이 겹쳐 생기는 층. 머티리얼 3는 surface를 '배경과 화면의 넓고 강조가 낮은 영역에 쓰는 역할'이라 하고, 기본 surface와 그 위의 글자 색 on-surface, 강조 정도가 다른 다섯 가지 surface container(lowest~highest)를 둔다 — 카드·시트·다이얼로그 같은 컴포넌트에는 container 색을 쓴다. 카본은 '중립 회색이 서로 위에 겹쳐 깊이와 공간 관계를 만드는' 층 모델(layering model)을 두는데, 라이트 테마는 층마다 White와 Gray 10을 번갈아 쓰고 다크 테마는 층이 하나 더해질 때마다 한 단계 밝아진다. 애틀래시안은 엘리베이션을 'UI의 바탕을 이루는 층진 표면'이라 부른다.",
  table: {
    head: ["층", "카본 White 테마(라이트)", "카본 Gray 100 테마(다크)"],
    rows: [
      ["바탕(전역 배경)", "White", "Gray 100"],
      ["첫째 층", "Gray 10", "Gray 90"],
      ["둘째 층", "White", "Gray 80"],
      ["셋째 층", "Gray 10", "Gray 70"],
    ],
  },
  usage: [
    "페이지 바탕 → 카드 → 카드 안 입력칸처럼 겹치는 면마다 표면 단계를 하나씩 바꿔 구역을 나눈다(카본 층 모델).",
    "다크 테마에서는 위에 올라온 면일수록 밝게 한다 — 카본 '층마다 한 단계 밝아진다', 애틀래시안 '높을수록 표면이 밝아 보인다'(엘리베이션 항목).",
    "카본: 다크 테마에서 배경보다 어두운 컴포넌트를 올리지 마라(고대비 모드는 예외). 라이트 테마에서는 중간 톤을 피하라.",
  ],
  confusables: [
    { slug: "neutral-color", diff: "중립색은 회색 단계(재료)이고, 표면은 그것을 칠하는 자리(배경·카드·시트의 면)다." },
    { slug: "elevation", diff: "엘리베이션은 면이 얼마나 떠 있는지(z축 거리)이고, 표면은 그 면 자체의 색이다. 머티리얼 3·카본처럼 표면 색을 밝게 바꿔 높이를 나타내기도 한다." },
    { slug: "inverse-color", diff: "표면은 주변과 같은 계열로 층을 쌓는 바탕이고, 인버스 색(inverse surface)은 주변과 반대로 뒤집어 대비를 만드는 바탕이다(머티리얼 3 inverse 역할 — 예: 스낵바)." },
  ],
  prompts: {
    ko: "표면 층을 3단계로 정리해 줘: 페이지 바탕(surface), 카드(surface-container), 카드 안 입력칸(surface-container-high). 라이트에서는 단계마다 살짝 어둡게, 다크에서는 위 층일수록 한 단계 밝게 하고, 각 표면 위 글자는 on-surface로 4.5:1 이상 맞춰 줘.",
    en: "Set up three surface levels: page (surface), card (surface-container), input inside the card (surface-container-high). In light, step slightly darker per level; in dark, each higher level one step lighter. Body text uses on-surface at 4.5:1 or more on every level.",
    wrong: [
      { text: "다크 모드에서 카드를 배경보다 더 어둡게", why: "카본은 다크 테마에서 배경보다 어두운 컴포넌트를 올리지 말라고 한다 — 위 층은 밝게." },
      { text: "카드에 그림자 넣어서 구분해 줘", slug: "elevation", why: "그림자(엘리베이션)도 방법이지만, 평평한 화면에서 면을 나누려면 표면 색 단계로 말한다." },
    ],
  },
  anatomy: {
    markup: ["머티리얼 3 이름: surface, on-surface, on-surface-variant(덜 강조된 글자), surface-container-lowest·low·(기본)·high·highest. 카본: $background(전역 배경), $layer(쌓인 배경) 토큰 묶음."],
    aria: ["표면이 바뀌어도 그 위 글자·아이콘 대비가 유지되는지 단계마다 확인한다(이 사전의 설명)."],
    keyboard: ["색이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Color roles (Surface)", url: "https://m3.material.io/styles/color/roles" },
    { title: "Carbon Design System — Color overview (Layering model)", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "Atlassian Design — Elevation", url: "https://atlassian.design/foundations/elevation" },
  ],
};

export default term;
