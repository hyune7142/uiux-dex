import type { Term } from "../schema";

const term: Term = {
  slug: "cta-section",
  nameKo: "CTA 구역(행동 유도 띠)",
  nameEn: "Call-to-action section",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["CTA 구역", "CTA 띠", "행동 유도 구역", "하단 CTA", "마무리 CTA", "CTA banner", "CTA section", "call to action section", "call-to-action banner"],
  tagline: "페이지 끝에서 핵심 행동을 한 번 더 권하는 띠",
  summary:
    "이야기를 마친 자리(주로 페이지 맨 아래)에서 핵심 행동 버튼을 한 번 더 내미는 구역. 프라이머 CTA banner: 주요 행동에 주의를 끌 때 쓰며, 아껴 쓰고, 보통 페이지 아래에 놓아 사용자 여정을 마무리한다 — 버튼은 보통 맨 위 히어로의 버튼과 같아 일관성을 주고 주요 행동을 기억하게 한다. 카본(IBM.com) CTA section: 이야기의 주요 지점, 예컨대 중요한 구역이나 페이지 끝처럼 다음 단계로 나아갈 준비가 된 곳에서 할 수 있는 행동을 알린다.",
  usage: [
    "랜딩·제품 소개 페이지 맨 아래, 긴 설명 구역 끝.",
    "버튼은 히어로와 같은 행동으로 맞춘다(프라이머).",
    "아껴 쓴다 — 프라이머: 긴 페이지에서는 다른 구역 사이에도 쓸 수 있다.",
  ],
  confusables: [
    { slug: "hero", diff: "히어로는 페이지 맨 위에서 무엇인지 알리며 행동을 처음 권하고, CTA 구역은 다 읽은 뒤 맨 아래에서 같은 행동을 다시 권한다." },
    { slug: "banner", diff: "배너는 공지·광고를 알리는 좁은 띠이고, CTA 구역은 이야기 끝에서 핵심 행동 버튼을 내미는 구역이다." },
  ],
  prompts: {
    ko: "랜딩 페이지 맨 아래, 푸터 바로 위에 CTA 구역을 넣어 줘: 짧은 제목 '지금 바로 시작해 보세요', 한 줄 설명, 히어로와 같은 '무료로 시작하기' 주 버튼과 '요금 보기' 보조 버튼. 배경은 옅은 강조색 띠로.",
    en: "Add a CTA section at the bottom of the landing page, right above the footer: short heading 'Get started today', one line of copy, the same 'Start for free' primary button as the hero plus a secondary 'See pricing' button, on a soft accent-colored band.",
    wrong: [
      { text: "아래에 배너 넣어 줘", slug: "banner", why: "공지 띠나 광고 그림이 나올 수 있다. 행동 버튼으로 마무리하는 구역이면 'CTA 구역'." },
      { text: "버튼을 크게 하나 더 넣어 줘", why: "버튼만 덩그러니 놓인다. 제목·설명과 함께 띠로 묶은 'CTA 구역'으로 말한다." },
    ],
  },
  anatomy: {
    markup: ["<section aria-labelledby> + <h2> + <p> + 주 버튼(대개 다른 페이지로 가는 <a>) + 보조 버튼(이 사전의 설명)."],
    aria: ["제목으로 구역 이름을 붙인다. 버튼 글은 '여기를 누르세요'가 아니라 할 일을 말한다(이 사전의 설명)."],
    keyboard: ["특별한 키 조작은 없다."],
  },
  sources: [
    { title: "Primer Brand — CTA Banner", url: "https://primer.style/brand/components/CTABanner/" },
    { title: "Carbon (v10) — Component index (Call-to-action section, Carbon for IBM.com)", url: "https://v10.carbondesignsystem.com/community/component-index/" },
  ],
};

export default term;
