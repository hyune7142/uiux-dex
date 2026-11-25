import type { Term } from "../schema";

const term: Term = {
  slug: "fade-through",
  nameKo: "페이드 스루(최상위 전환)",
  nameEn: "Fade through / Top level transition",
  category: "motion",
  subcategory: "transition",
  aliases: ["페이드스루", "다 사라진 뒤 나타나기", "페이드 스루", "톱 레벨 전환", "최상위 전환", "fade through", "fade-through", "top level transition", "top level"],
  tagline: "최상위 화면끼리 밀지 않고 페이드로 바꿈",
  summary:
    "앱·사이트의 최상위 목적지(머티리얼의 예: 하단 탭·내비게이션 바) 사이를 옮길 때 화면을 움직이거나 밀지 않고 페이드로 바꾸는 전환. 머티리얼 디자인 3와 플루언트 2는 이를 'Top level' 전환이라 부른다. 플루언트 2는 최상위 요소가 크고 화면을 많이 차지하므로 UI 요소를 옮기거나 밀지 말고 빠른 페이드를 쓰라고 한다. 머티리얼은 여기서 한 걸음 더 나가, 나가는 화면이 다 사라진 뒤 들어오는 화면이 나타나게 하고(겹침 없음) 이를 '페이드 스루(fade through)'라 부른다 — 머티리얼 디자인 2에서는 들어오는 쪽이 92%에서 100%로 커지며 나타난다. 겹치지 않는다는 점은 머티리얼의 설명이고, 플루언트는 겹침 여부를 말하지 않는다.",
  table: {
    head: ["출처", "이름", "원문 설명(요약)"],
    rows: [
      ["머티리얼 디자인 2", "Fade through", "관계가 깊지 않은 요소 사이. 나가는 것이 먼저 사라지고, 들어오는 것이 92%→100%로 커지며 나타남. 예: 하단 내비게이션 목적지 누르기"],
      ["머티리얼 디자인 3", "Top level", "최상위 목적지 사이(내비게이션 바·레일·드로어). 나가는 화면이 빠르게 사라진 뒤 들어오는 화면이 나타남"],
      ["플루언트 2", "Top level", "페이지·목적지 사이. 큰 요소를 옮기거나 밀지 말고 빠른 페이드를 쓴다(겹침 여부는 말하지 않음)"],
    ],
  },
  usage: [
    "하단 탭 바·내비게이션 레일처럼 최상위 화면 사이를 오갈 때(머티리얼 디자인 2·3, 플루언트 2는 페이지·목적지 사이).",
    "머티리얼 디자인 2는 하단 내비게이션 목적지에 페이드 스루가 맞는 이유로, 목적지끼리 관계가 적을 수 있고 옆으로 밀어 넘길 수 있다고 오해하게 하지 않는다는 점을 든다.",
    "머티리얼 디자인 2의 컨테이너 변형에도 '페이드 스루 변형'이 있다 — 겹쳐 반쯤 투명한 장면이 보이는 것을 줄이려고 쓴다.",
  ],
  confusables: [
    { slug: "crossfade", diff: "머티리얼 기준: 크로스페이드는 사라짐과 나타남이 동시에라 둘이 잠깐 겹치고, 페이드 스루는 이전 것이 다 사라진 뒤에 새 것이 나타나 겹치지 않는다. 플루언트 2의 Top level 전환은 빠른 페이드라고만 해 이 구분을 하지 않는다." },
    { slug: "bottom-tab-bar", diff: "하단 탭 바는 부품이고, 이 전환은 그 탭을 눌러 최상위 목적지를 바꿀 때 쓰는 페이드다(머티리얼 디자인 2·3의 예. 플루언트 2는 페이지·목적지 사이 이동이라고만 한다)." },
  ],
  prompts: {
    ko: "하단 탭을 누르면 화면을 페이드 스루로 바꿔 줘. 이전 화면 opacity 1→0을 90ms에 먼저 끝내고, 그다음 새 화면을 opacity 0→1·scale 0.92→1로 210ms, 두 화면이 겹치지 않게. 움직임 줄이기 설정이면 크기 변화는 빼고 투명도만.",
    en: "Switch screens with a fade-through when a bottom tab is tapped: fade the old screen out (opacity 1→0) over 90ms first, then fade the new one in (opacity 0→1, scale 0.92→1) over 210ms so the two never overlap. Under prefers-reduced-motion drop the scale and keep the fade.",
    wrong: [
      { text: "화면을 부드럽게 겹쳐 바꿔 줘", slug: "crossfade", why: "동시에 겹쳐 바뀌는 크로스페이드가 나온다. 이전 화면이 다 사라진 뒤 나타나게 하려면 '페이드 스루'라고 말한다." },
      { text: "탭 바꿀 때 옆으로 넘어가게", why: "옆으로 미는 전환(머티리얼 디자인 3의 Lateral)이 나와 옆으로 밀어 넘길 수 있다고 오해하게 할 수 있다." },
    ],
  },
  anatomy: {
    markup: [
      "이전 화면의 페이드 아웃이 끝난 뒤 새 화면을 시작한다 — 새 화면 animation-delay = 이전 화면의 시간.",
      "이 사전의 설명: 프롬프트의 90ms·210ms는 이 사전이 고른 예시 값이다(머티리얼 원문의 수치 아님).",
    ],
    aria: [
      "이전 화면은 사라진 뒤 DOM에서 빼거나 inert·aria-hidden — 두 화면이 함께 읽히지 않게.",
      "목적지가 바뀌면 새 화면 제목으로 초점을 옮기거나 제목을 알린다.",
    ],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '새 화면 시작' 선택 상자에서 '다 사라진 뒤'(페이드 스루)와 '동시에'(크로스페이드)를 바꿔 본다."],
  },
  sources: [
    { title: "Material Design 2 — The motion system (Fade through)", url: "https://m2.material.io/design/motion/the-motion-system.html" },
    { title: "Material Design 3 — Transition patterns (Top level)", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "Fluent 2 — Motion (Top level)", url: "https://fluent2.microsoft.design/motion" },
  ],
};

export default term;
