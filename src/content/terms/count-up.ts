import type { Term } from "../schema";

const term: Term = {
  slug: "count-up",
  nameKo: "카운트 업",
  nameEn: "Count up",
  category: "motion",
  subcategory: "text-effect",
  aliases: ["카운트업", "카운터 애니메이션", "숫자 올라가는 효과", "숫자 롤링", "숫자 카운팅", "count up", "count-up", "countUp", "number counter", "animated counter", "number ticker", "롤링 숫자"],
  tagline: "숫자가 0부터 목표값까지 빠르게 올라가는 효과",
  summary:
    "'누적 이용자 12,480명'처럼 숫자가 0(또는 이전 값)에서 목표값까지 짧은 시간에 빠르게 올라가며 멈추는 효과. 성과 숫자를 강조하는 랜딩 구역이나 대시보드에 쓴다. 끝으로 갈수록 느려지는 이즈 아웃 곡선이 자연스럽다. 화면 낭독기에는 바뀌는 중간 숫자가 아니라 최종 숫자만 읽혀야 한다.",
  usage: [
    "랜딩 페이지의 '이용자 수·평점·누적 거래액' 같은 성과 숫자를, 화면에 보일 때 한 번.",
    "1~2초 안에 끝낸다. 매번 다시 돌거나 계속 바뀌면 숫자를 읽을 수 없다.",
    "실시간 값(재고·시세)이나 정확히 읽어야 하는 값(가격)은 바로 보여 준다. 움직임 줄이기 설정이면 최종 숫자를 곧바로.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "진행 막대는 작업이 얼마나 됐는지 실제 진행을 보여 준다. 카운트 업은 이미 정해진 숫자를 꾸밈으로 올려 보일 뿐이다." },
    { slug: "typing-effect", diff: "타이핑 효과는 글자가 한 자씩 써지고, 카운트 업은 같은 자리의 숫자 값이 계속 바뀌며 올라간다." },
    { slug: "scramble-text", diff: "스크램블은 아무 글자가 무작위로 바뀌다 답으로 확정된다. 카운트 업은 숫자가 작은 값부터 순서대로 올라간다." },
    { slug: "stat-card", diff: "통계 카드는 숫자와 비교 기간·변화량을 담는 카드다. 카운트 업은 그 숫자를 올려 보이는 움직임일 뿐이라 없어도 카드가 성립한다." },
    { slug: "fake-urgency", diff: "가짜 긴급성의 카운트다운은 줄어드는 시간 표시이고, 다시 시작하는 가짜 마감으로 서두르게 하는 다크 패턴이다. 카운트 업은 숫자가 올라가는 움직임일 뿐이다 — 이 사전의 설명." },
    { slug: "tabular-numbers", diff: "고정폭 숫자는 숫자마다 폭을 같게 하는 글자 설정이고, 카운트 업은 숫자가 올라가는 움직임이다 — GOV.UK는 카운터에 고정폭 숫자를 쓰면 숫자가 옆으로 움직이지 않는다고 한다." },
  ],
  prompts: {
    ko: "성과 구역의 '누적 이용자 12,480명' 숫자에 카운트 업 효과를 넣어 줘. 화면에 보일 때(IntersectionObserver) 한 번만 0→12,480을 1.2초 ease-out으로, 천 단위 쉼표와 tabular-nums. 움직이는 숫자는 aria-hidden, 최종 숫자는 화면 낭독기용 글로 따로 두고, 움직임 줄이기 설정이면 바로 최종 숫자를 보여 줘.",
    en: "Add a count-up to the '12,480 users' stat: when it scrolls into view (IntersectionObserver), animate 0 → 12,480 once over 1.2s with ease-out, using thousands separators and tabular-nums. Hide the animating digits with aria-hidden, keep the final number as screen-reader text, and show the final value immediately under prefers-reduced-motion.",
    wrong: [
      { text: "숫자를 진행 막대처럼 채워 줘", slug: "progress-bar", why: "막대가 채워지는 진행 표시가 나와 '작업 중'처럼 보인다. 숫자 자체가 올라가면 '카운트 업'이라고 말한다." },
      { text: "숫자가 실시간으로 바뀌게 aria-live 걸어 줘", why: "올라가는 중간 숫자를 화면 낭독기가 수십 번 읽는다. 최종 숫자만 읽히게 한다." },
    ],
  },
  anatomy: {
    markup: [
      "requestAnimationFrame마다 진행률(0→1, 이징 적용)에 목표값을 곱해 글자를 바꾼다. Intl.NumberFormat으로 쉼표.",
      "font-variant-numeric: tabular-nums — 숫자 폭이 같아 자리가 흔들리지 않는다.",
    ],
    aria: [
      "움직이는 숫자는 aria-hidden=\"true\", 옆에 최종 숫자를 화면 낭독기용 글(sr-only)로 — 처음부터 끝값이 읽힌다.",
      "aria-live를 걸지 않는다. 움직임 줄이기 설정이면 애니메이션 없이 최종값(WCAG 2.3.3).",
    ],
    keyboard: ["키 조작은 없다. 5초 넘게 반복되면 멈춤 수단이 필요하므로(WCAG 2.2.2) 한 번만 짧게 돈다."],
  },
  sources: [
    { title: "MDN — Window: requestAnimationFrame()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame" },
    { title: "MDN — Intl.NumberFormat", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat" },
    { title: "MDN — aria-hidden", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  ],
};

export default term;
