import type { Term } from "../schema";

const term: Term = {
  slug: "heatmap",
  nameKo: "히트맵",
  nameEn: "Heatmap",
  category: "components",
  subcategory: "data-viz",
  aliases: ["히트맵", "열지도", "히트 맵", "캘린더 히트맵", "잔디 차트", "heatmap", "heat map", "calendar heatmap", "xy heatmap"],
  tagline: "칸의 색 진하기로 두 기준 사이의 값을 보는 격자",
  summary:
    "가로·세로 두 기준으로 나눈 격자의 칸마다 색 진하기로 값을 나타내는 차트. 카본(Spatial charts): 행렬 안의 값 하나하나를 색으로 나타낸 2차원 시각화로, 복잡한 데이터를 한눈에 보게 하며, 색 범위는 데이터 성격에 따라 순차형이나 발산형으로 잡는 것이 가장 흔하다. DVC: 색의 변화로 데이터를 보이며, 표 형태에 적용하면 여러 변수의 데이터를 서로 견주어 살피기 좋다. 히트맵에는 범례가 반드시 필요하다. FT: 두 범주 사이의 패턴을 보이기 좋지만 양의 미세한 차이를 보이기에는 덜 좋다. 날짜 칸으로 만든 캘린더 히트맵은 일·주·월의 시간 패턴을 보이는 대신 양의 정밀함을 내준다(FT).",
  kinds: {
    parent: "히트맵",
    children: [
      { name: "XY 히트맵", note: "요일×시간대처럼 두 범주의 격자(FT XY heatmap)." },
      { name: "캘린더 히트맵", note: "달력 칸마다 색 — 하루 활동 기록 같은 것. '잔디'는 이 사전이 붙인 별칭(출처에 없는 낱말)." },
    ],
  },
  usage: [
    "요일×시간대 접속 수, 날짜별 활동처럼 '언제 몰리는지' 패턴을 볼 때.",
    "정확한 값 비교보다 높고 낮은 곳의 모양을 볼 때(FT). 정확한 값은 툴팁·데이터 표로.",
    "색 범례(적음~많음)를 꼭 붙인다(DVC). 순차형 색 팔레트로 한 색의 진하기를 쓴다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "calendar", diff: "캘린더는 날짜 칸에 일정을 적어 보는 화면이다. 캘린더 히트맵은 날짜 칸을 색 진하기로 칠해 양의 패턴을 보인다." },
    { slug: "chart-color-palette", diff: "차트 색 팔레트는 데이터에 쓸 색 묶음(범주형·순차형·발산형)이다. 히트맵은 그 가운데 순차형·발산형 색으로 칸을 칠하는 차트 종류." },
  ],
  prompts: {
    ko: "요일(세로 7줄)×시간대(가로 6칸, 4시간 단위) 접속 수 히트맵을 만들어 줘. 한 가지 파란색의 진하기로 칠하고(많을수록 진하게), 아래에 '적음–많음' 색 범례. 칸마다 '목요일 12시부터 4시간: 3,600명' 이름, 방향키로 칸을 옮겨 값을 보이게.",
    en: "Make a heatmap of visits by weekday (7 rows) and time slot (6 columns of 4 hours), shaded with one blue from light to dark, with a 'fewer–more' color legend below. Name each cell like 'Thursday 12:00, 4 hours: 3,600' and let arrow keys move between cells.",
    wrong: [
      { text: "접속 수 표에 색 칠해 줘", slug: "data-table", why: "값 글자가 주인공인 데이터 표가 나온다. 색 진하기로 패턴을 보이려면 '히트맵'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <rect> 칸 격자, 줄·칸 머리 글, 색 범례(그라데이션 막대)(이 사전의 체험)."],
    aria: ["칸마다 줄·칸 이름과 값(role=img). 색만으로 값을 전하지 않는다 — 이름·데이터 표로도(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 격자에 Tab 한 번, ←/→로 시간대, ↑/↓로 요일."],
  },
  sources: [
    { title: "Data Viz Catalogue — Heatmap", url: "https://datavizcatalogue.com/methods/heatmap.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Carbon Design System — Spatial charts", url: "https://carbondesignsystem.com/data-visualization/spatial-charts/" },
  ],
};

export default term;
