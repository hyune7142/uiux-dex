import type { Term } from "../schema";

const term: Term = {
  slug: "choreography",
  nameKo: "모션 안무(시퀀싱)",
  nameEn: "Motion choreography / Sequencing",
  category: "motion",
  subcategory: "principles",
  aliases: ["안무", "모션 안무", "코레오그래피", "시퀀싱", "움직임 순서 짜기", "등장 순서", "choreography", "motion choreography", "transition choreography", "sequencing", "sequence"],
  tagline: "여러 요소의 움직임을 무엇부터·어떤 순서로 짤지",
  summary:
    "여러 요소가 함께 움직일 때 무엇이 언제, 어떤 순서로 움직일지 짜는 일. 플루언트 2는 \"the arrangement and order of movements in an animation\"이라 하고, 안무가 나쁘면 싸 보이거나 끝나기까지 너무 오래 걸린다고 한다. 머티리얼 2는 인터페이스가 바뀌는 동안 사용자의 초점을 붙잡는 조율된 움직임 순서라고 하며, 그중 시퀀싱(sequencing)을 부분들이 일어나는 순서로 설명한다. 카본은 한 화면에서 여러 움직임이 하나의 경험이 되게 맞추는 일로 다루고, 스태거(시간차 등장)는 그 안의 한 기법이다.",
  table: {
    head: ["카본 권장 순서", "종류", "예(원문)"],
    rows: [
      ["1", "고정 내용", "UI 셸, 상단·옆 내비게이션"],
      ["2", "고정 내용(본문)", "머리말, 글, 그림"],
      ["3", "동적 내용", "데이터 표 내용, 데이터베이스 조회 결과"],
      ["4", "주요 동작", "주요 버튼"],
      ["5", "움직이는 내용", "데이터 시각화"],
    ],
  },
  usage: [
    "카본: 가장 안정된 내용(고정 내용·머리줄)부터 시작해 가장 중요한 정보(주요 버튼·계산 결과)로 끝내 주의를 거기에 모은다. 모든 종류가 늘 있는 것은 아니다.",
    "카본: 표 내용을 20ms씩 스태거하면 인지 부담이 크게 준다. 스태거할 요소 수에 맞춰 간격을 줄여 전체를 500ms 안에 둔다.",
    "플루언트 2: 중요한 요소는 더 눈에 띄는 움직임과 긴 시간으로, 덜 중요한 요소는 묶어서 같은 시각에 움직인다.",
    "머티리얼 2: 요소를 나가는 것(outgoing)·들어오는 것(incoming)·남는 것(persistent)으로 나눠 순서를 짠다. 차례(시퀀싱)를 만들 때는 페이드·크로스페이드·페이드 스루 세 가지 페이드를 쓸 수 있다.",
  ],
  confusables: [
    { slug: "stagger", diff: "스태거는 같은 효과를 여러 요소에 짧은 시간차로 거는 기법 하나이고, 안무는 무엇을 먼저·나중에·함께 움직일지 화면 전체의 순서를 짜는 일이다. 카본·플루언트 2는 스태거를 안무 안에서 다룬다." },
    { slug: "staging", diff: "스테이징은 한 장면에서 무엇에 눈이 가야 하는지 분명히 하는 원칙이고, 안무는 여러 움직임의 순서·배열을 짜는 일이다. 안무가 순서를, 스테이징이 주인공을 정한다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "대시보드가 열릴 때 카본 권장 순서로 들어오게 해 줘: 머리줄 → 제목·본문 → 표 줄(줄마다 20ms 스태거) → 주요 버튼. 단계 사이 100ms, 각 요소는 아래 8px에서 페이드 업 200ms. 움직임 줄이기 설정이면 순서 없이 바로 보여 줘.",
    en: "When the dashboard opens, choreograph the entrance in Carbon's recommended order: header → title and body → table rows (20ms stagger per row) → primary button. 100ms between stages; each element fades up from 8px over 200ms. With prefers-reduced-motion, show everything at once.",
    wrong: [
      { text: "다 같이 스태거로", slug: "stagger", why: "위에서부터 같은 간격으로만 차례가 정해진다. 무엇을 먼저 보여 주고 무엇을 마지막에 둘지(주요 버튼 등)는 순서로 따로 말한다." },
      { text: "화면 전체가 페이드 인되게", slug: "fade-in", why: "모든 요소가 한꺼번에 나타난다. 안무를 원하면 무엇이 먼저·마지막인지 요소별 순서를 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "같은 등장 효과에 요소마다 다른 지연을 준다: animation-delay·transition-delay 또는 Web Animations의 delay = 단계 × 간격 (+ 같은 단계 안 순번 × 스태거).",
      "아직 보이지 않는 요소도 처음부터 문서 순서대로 있게 두고, 지연만으로 보이는 순서를 바꾼다 — 이 사전의 설명.",
    ],
    aria: ["순서 자체에는 ARIA가 없다. 플루언트 2는 움직임으로 전하는 정보를 ARIA 실시간 영역(live region)처럼 다른 방법으로도 알리라고 한다."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '순서'(카본 권장·모두 동시에·거꾸로)와 '단계 간격'을 선택 상자로 고르면 작은 화면 한 장이 그 순서로 다시 들어온다."],
  },
  sources: [
    { title: "Carbon Design System — Motion: Choreography", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/choreography/" },
    { title: "Fluent 2 — Motion (Choreography)", url: "https://fluent2.microsoft.design/motion" },
    { title: "Material Design 2 — Choreography", url: "https://m2.material.io/design/motion/choreography.html" },
  ],
};

export default term;
