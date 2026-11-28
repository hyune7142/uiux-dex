import type { Term } from "../schema";

const term: Term = {
  slug: "landing-page",
  nameKo: "랜딩 페이지",
  nameEn: "Landing page / Homepage",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["랜딩", "랜딩페이지", "홈페이지 첫 화면", "메인 페이지", "첫 페이지", "소개 페이지", "landing page", "homepage", "home page", "front page"],
  tagline: "처음 온 사람에게 누구이고 무엇을 하는지 알리는 첫 페이지",
  summary:
    "사이트에 처음 들어온 사람이 보는 페이지 한 장 전체. 미국 정부 디자인 시스템(USWDS)의 랜딩 페이지 템플릿은 '기관이나 프로그램의 첫인상'을 주는 페이지로, 사람들이 맥락 없이 도착하는 경우가 많아 분명하고 맥락을 알려 줘야 한다고 하며, 확장 헤더·히어로·그림 목록·버튼·격자·푸터로 짜고 폼이나 옆 메뉴는 넣지 말라고 한다. 닐슨 노먼 그룹(Huei-Hsin Wang, 2024)의 홈페이지 원칙 다섯 가지: 홈페이지로 쉽게 돌아오게, 누구이고 무엇을 하는지 알리기, 예시로 내용 보여 주기, 할 수 있는 행동과 다음 단계로 이끌기, 단순하게 두기. 히어로는 이 페이지 맨 위의 구역 하나다.",
  usage: [
    "서비스·기관·제품을 처음 소개하는 첫 화면. 맨 위 히어로에서 무엇을 하는 곳인지 밝히고, 그 아래 예시(그림 목록·카드)로 실제 내용을 보여 준다.",
    "USWDS 템플릿은 폼과 옆 메뉴를 넣지 말라고 한다 — 시각적으로 복잡한 요소라서, 내용을 단순하게 둘 때 랜딩 페이지가 가장 잘 동작한다는 이유다.",
    "닐슨 노먼 그룹: 방문자가 브랜드를 안다고 가정하지 말고, 할 수 있는 행동과 다음 단계를 분명히 보이되 지나치게 복잡하게 만들지 않는다.",
  ],
  confusables: [
    { slug: "hero", diff: "히어로는 페이지 맨 위 첫 화면을 차지하는 구역 하나(제목·설명·버튼)다. 랜딩 페이지는 히어로 아래 예시·안내·푸터까지 담은 페이지 전체다 — USWDS 랜딩 페이지 템플릿도 히어로를 구성 요소 중 하나로 쓴다." },
    { slug: "login-screen", diff: "로그인 화면은 계정이 있는 사람이 들어가는 문이다. 랜딩 페이지는 처음 온 사람에게 무엇을 하는 곳인지 알리는 첫 페이지다." },
    { slug: "category-page", diff: "카테고리 화면은 상품 분류 하나의 첫 화면(하위 분류로 안내)이다. 닐슨 노먼 그룹은 카테고리 화면을 '그 분류의 홈페이지'처럼 본다 — 사이트 전체의 첫 페이지가 랜딩 페이지다." },
    { slug: "above-the-fold", diff: "폴드 위는 페이지에서 스크롤 전에 보이는 윗부분이고, 랜딩 페이지는 페이지 한 장 전체다." },
  ],
  prompts: {
    ko: "서비스 소개 랜딩 페이지를 만들어 줘. 맨 위 헤더(로고·로그인), 그 아래 히어로(h1 한 줄, 무엇을 하는 서비스인지 한 문장, '무료로 시작하기' 버튼), 그 아래 쓰임 예시 3개(그림 + 짧은 제목), 맨 아래 푸터. 폼이나 옆 메뉴는 넣지 마. 휴대폰 폭에서는 예시를 한 줄에 하나씩 쌓아 줘.",
    en: "Build a landing page for the service: a header (logo, log in) at the top, then a hero (a one-line h1, one sentence on what the service does, a 'Start for free' button), then three usage examples (image + short title), and a footer. No forms or side navigation. On phone widths stack the examples one per row.",
    wrong: [
      { text: "맨 위에 히어로 만들어 줘", slug: "hero", why: "첫 구역 하나만 나온다. 예시·푸터까지 페이지 한 장 전체가 필요하면 '랜딩 페이지'라고 말한다." },
      { text: "첫 페이지에 가입 폼도 같이 넣어 줘", why: "USWDS 랜딩 페이지 템플릿은 폼을 넣지 말라고 한다. 가입은 버튼으로 다음 화면(가입 화면)에 보낸다." },
    ],
  },
  anatomy: {
    markup: [
      "<header>(사이트 이름·메뉴) → <main>(첫 <section>이 히어로, 그 안에 페이지의 유일한 <h1>) → 예시 구역(<h2> + 목록) → <footer>.",
      "다른 화면으로 보내는 행동 버튼은 <a>(링크)로 만든다.",
    ],
    aria: [
      "이 사전의 설명: header·main·footer 랜드마크로 구역을 나누면 화면 낭독기 사용자가 구역 사이를 건너뛸 수 있다.",
      "예시 그림이 내용을 전하면 alt에 설명을, 장식이면 alt=\"\".",
    ],
    keyboard: ["Tab이 헤더 링크 → 히어로 버튼 → 예시 링크 → 푸터 순서로 위에서 아래로 지나간다."],
  },
  sources: [
    { title: "U.S. Web Design System — Landing page (template)", url: "https://designsystem.digital.gov/templates/landing-page/" },
    { title: "Nielsen Norman Group — Homepage Design: 5 Fundamental Principles", url: "https://www.nngroup.com/articles/homepage-design-principles/" },
  ],
};

export default term;
