import type { Term } from "../schema";

const term: Term = {
  slug: "logo-wall",
  nameKo: "로고 띠(고객사 로고)",
  nameEn: "Logo wall",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["로고 띠", "고객사 로고", "파트너 로고", "로고 모음", "로고 월", "logo wall", "logo grid", "logo suite", "logo cloud", "trusted by"],
  tagline: "쓰는 회사·파트너 로고를 모아 믿음을 주는 구역",
  summary:
    "이 제품을 쓰는 고객사·파트너의 로고를 한 줄이나 격자로 모아 보여 주는 구역. 프라이머 Logo suite: 일관된 모양의 로고를 보여 신뢰와 믿음을 쌓고 사회적 증거를 준다 — 로고는 4개보다 많고 12개보다 적게, 비슷한 면적으로 크기를 맞춘다. 카본(IBM.com) Logo grid: 고객·파트너 로고 묶음을 보여 주며, 제품·서비스의 믿음을 세우는 데 흔히 쓴다.",
  usage: [
    "랜딩 페이지 히어로 아래 '○○가 쓰고 있어요' 줄.",
    "로고는 4개 초과 12개 미만, 서로 비슷한 면적이 되게 크기를 맞춘다(프라이머).",
    "실제로 허락받은 고객사만 싣는다 — 꾸며 낸 로고는 가짜 사회적 증거다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "social-proof", diff: "사회적 증거는 남들이 하는 것을 따라 하게 되는 심리(원리)이고, 로고 띠는 그 원리를 쓰는 화면 구역 하나다(프라이머: social proof를 준다)." },
    { slug: "marquee", diff: "마키는 띠를 옆으로 끝없이 흘려보내는 움직임이고, 로고 띠는 로고를 모아 보이는 구역이다. 흐르게 하려면 멈춤 수단이 필요하다(마키 항목, WCAG 2.2.2)." },
    { slug: "testimonials", diff: "고객 후기는 사람의 말·이름·사진으로 믿음을 주고, 로고 띠는 회사 로고만 모아 보여 준다." },
  ],
  prompts: {
    ko: "히어로 아래에 로고 띠를 넣어 줘: 작은 제목 '1,200개 팀이 쓰고 있어요', 고객사 로고 8개를 한 줄(좁은 화면은 4개씩 2줄)로, 모두 회색 한 가지 색·비슷한 면적으로 맞추고 각 로고 img에 회사 이름 alt.",
    en: "Add a logo wall under the hero: small heading 'Used by 1,200 teams', 8 customer logos in one row (2 rows of 4 on narrow screens), all in one gray tone and similar visual area, with the company name as each logo's alt text.",
    wrong: [
      { text: "후기 구역 만들어 줘", slug: "testimonials", why: "사람의 말과 사진이 든 카드가 나온다. 회사 로고만 모으려면 '로고 띠'." },
      { text: "로고를 흐르게 해 줘", slug: "marquee", why: "흐르는 띠(마키)가 나오고 5초 넘게 움직이면 멈춤 수단이 필요하다(WCAG 2.2.2). 로고를 모아 보이기만 하면 멈춘 '로고 띠'." },
    ],
  },
  anatomy: {
    markup: ["<section> + 작은 제목 + <ul> 안에 로고 <li><img alt=\"회사 이름\"></li>(이 사전의 설명)."],
    aria: ["로고 이미지 alt는 회사 이름. 장식 글('로고')은 붙이지 않는다(이 사전의 설명)."],
    keyboard: ["링크가 아니면 키 조작은 없다. 로고에 링크를 걸면 Tab 순서가 길어진다(이 사전의 설명)."],
  },
  sources: [
    { title: "Primer Brand — Logo Suite", url: "https://primer.style/brand/components/LogoSuite/" },
    { title: "Carbon (v10) — Component index (Logo grid, Carbon for IBM.com)", url: "https://v10.carbondesignsystem.com/community/component-index/" },
  ],
};

export default term;
