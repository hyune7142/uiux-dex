import type { Term } from "../schema";

const term: Term = {
  slug: "hero",
  nameKo: "히어로",
  nameEn: "Hero section",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["히어로 섹션", "히어로 영역", "히어로 배너", "hero", "hero section", "hero banner", "lead space", "메인 비주얼", "키 비주얼"],
  tagline: "첫 화면을 차지하는 제목·설명·버튼 구역",
  summary:
    "페이지 맨 위에서 첫 화면을 크게 차지하는 구역. 큰 제목, 한 줄 설명, 핵심 행동 버튼(그리고 대표 이미지)으로 '여기가 무엇이고 무엇을 하면 되는지'를 한눈에 알린다.",
  usage: [
    "랜딩 페이지·제품 소개·캠페인 페이지의 첫 화면.",
    "핵심 행동 버튼은 하나를 주인공으로 둔다(보조 버튼은 덜 눈에 띄게).",
    "카본(IBM.com)은 같은 자리를 'Lead space'라 부른다 — 페이지 맨 위에 놓여 보는 사람이 처음 만나는 곳으로, 도착한 사람에게 방향을 잡아 주고 첫 핵심 내용으로 이끈다.",
    "대표 이미지는 첫 화면에서 가장 큰 요소가 되기 쉬워 표시 속도(LCP)를 좌우한다 — 지연 로딩하지 않는다.",
  ],
  confusables: [
    { slug: "header", diff: "헤더는 로고·메뉴가 있는 맨 위 띠로 모든 페이지에 공통이다. 히어로는 그 아래 페이지마다 다른 첫 구역이다." },
    { slug: "banner", diff: "배너는 공지·광고 같은 좁은 띠, 히어로는 첫 화면 대부분을 차지하는 큰 구역이다." },
    { slug: "carousel", diff: "히어로 안에서 여러 장을 넘기면 캐러셀이다. 자동으로 넘어가면 내용을 놓치기 쉬워 멈춤 버튼이 필요하다." },
    { slug: "bento-grid", diff: "벤토 그리드는 크기가 다른 타일로 여러 내용을 나눠 담는 배치다. 히어로 아래 기능 소개 구역에 자주 쓴다." },
    { slug: "z-pattern", diff: "Z 패턴은 히어로 같은 첫 화면 안에 로고·메뉴·제목·버튼을 Z자 시선 순서로 놓는 방법이다." },
    { slug: "split-screen", diff: "스플릿 화면은 첫 화면을 좌우 반으로 나눈 배치다. 반으로 나눈 히어로를 '스플릿 히어로'라고 한다." },
    { slug: "parallax", diff: "패럴랙스는 히어로 배경을 스크롤보다 느리게 움직여 깊이감을 내는 연출이다. 히어로는 그 자리(구역)다." },
    { slug: "landing-page", diff: "랜딩 페이지는 히어로 아래 예시·안내·푸터까지 담은 페이지 한 장 전체다. 히어로는 그 맨 위 구역 하나다 — USWDS 랜딩 페이지 템플릿도 히어로를 구성 요소 중 하나로 쓴다." },
    { slug: "full-bleed", diff: "풀블리드는 본문 폭 안에서 일부만 화면 양끝까지 넓히는 배치다(MDN·NICE). 히어로를 풀블리드로 만들 수도 있다." },
    { slug: "above-the-fold", diff: "폴드 위는 스크롤 없이 보이는 높이(어디까지)이고, 히어로는 그 자리에 흔히 놓이는 큰 제목·버튼 구역(무엇)이다." },
    { slug: "cta-section", diff: "CTA 구역은 다 읽은 뒤 맨 아래에서 핵심 행동을 다시 권하는 띠이고, 히어로는 맨 위에서 처음 권한다. 프라이머: CTA 버튼은 보통 히어로 버튼과 같다." },
  ],
  prompts: {
    ko: "랜딩 페이지 맨 위에 히어로 구역을 만들어 줘. 왼쪽에 h1 제목 한 줄, 설명 한 문장, '무료로 시작하기' 주 버튼 하나, 오른쪽에 제품 화면 이미지. 휴대폰 폭에서는 위아래로 쌓아 줘.",
    en: "Build a hero section at the top of the landing page: a one-line h1 headline, a one-sentence description and a single primary 'Start for free' button on the left, and a product screenshot on the right. Stack them vertically on mobile.",
    wrong: [
      { text: "맨 위에 배너 넣어 줘", why: "얇은 공지 띠가 나올 수 있다. 첫 화면을 차지하는 큰 구역이면 '히어로'라고 말한다." },
      { text: "멋진 메인 화면 만들어 줘", why: "무엇이 들어가는지 정하지 않아 장식만 늘어난다. 제목·설명·버튼·이미지를 하나씩 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<main>의 첫 <section> 안에 그 페이지의 유일한 <h1>을 둔다.",
      "다른 페이지로 가면 <a>, 이 자리에서 무언가를 하면 <button>.",
      "대표 이미지는 뜻이 있으면 alt에 설명을, 장식이면 alt=\"\"를 쓴다.",
    ],
    aria: [
      "특별한 ARIA 없이 제목 구조(h1)로 충분하다.",
      "이미지·영상 위에 글자를 올리면 명도 대비 4.5:1(큰 글자 3:1)을 지킨다.",
    ],
    keyboard: [
      "특별한 키 조작은 없다. Tab 순서가 제목을 읽은 뒤 버튼으로 자연스럽게 이어져야 한다.",
      "자동 재생되는 배경 영상·슬라이드에는 멈춤 버튼을 둔다(WCAG 2.2.2).",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Landmark Regions", url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/" },
    { title: "MDN — <h1>–<h6>: The HTML Section Heading elements", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements" },
    { title: "web.dev — Largest Contentful Paint (LCP)", url: "https://web.dev/articles/lcp" },
    { title: "WCAG 2.2 — Understanding 1.4.3 Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "Carbon (v10) — Component index (Lead space, Carbon for IBM.com)", url: "https://v10.carbondesignsystem.com/community/component-index/" },
  ],
};

export default term;
