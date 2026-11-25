import type { Term } from "../schema";

const term: Term = {
  slug: "sticky-footer",
  nameKo: "스티키 푸터",
  nameEn: "Sticky footer / Pancake stack",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["스티키 푸터", "푸터 바닥 붙이기", "푸터 하단 붙이기", "팬케이크 스택", "sticky footer", "pancake stack", "footer at bottom", "auto 1fr auto"],
  tagline: "내용이 짧아도 푸터를 화면 맨 아래에 붙이는 배치",
  summary:
    "페이지 내용이 화면 높이보다 짧을 때도 푸터가 화면(뷰포트) 맨 아래에 붙어 있고, 내용이 길면 푸터가 내용 아래로 밀려나는 배치. MDN 레이아웃 쿡북(Sticky footers)은 이 두 가지를 요구 사항으로 들고, 감싸는 요소를 최소 높이 100%의 한 단 격자로 만들어 grid-template-rows: auto 1fr auto(머리 · 본문 · 푸터)로 푸는 방법과, 플렉스박스(세로 방향, 본문 flex-grow: 1)로 푸는 방법을 보인다. web.dev(Una Kravets, 'Ten modern layouts in one line of CSS')는 같은 한 줄을 'Pancake Stack'이라 부르며 흔히 sticky footer라 불린다고 하고, 웹사이트와 앱(모바일 앱에서는 푸터가 흔히 도구 막대) 모두에 쓰인다고 한다. 이름과 달리 스크롤해도 화면에 떠 있는 고정 바닥 막대가 아니다 — 내용이 길면 푸터는 맨 끝에서야 보인다(MDN 두 번째 요구 사항).",
  usage: [
    "본문이 짧은 페이지(로그인·오류·빈 목록)에서도 푸터를 화면 바닥에 두고 싶을 때 — 이 사전의 설명.",
    "머리 · 본문 · 푸터 세 줄 중 본문 줄(1fr)만 남는 공간을 가져간다(MDN·web.dev).",
    "MDN 예제는 감싸는 요소에 min-height: 100%를 쓰고, 페이지 전체라면 <body>에 min-height: 100vh를 주고 격자 그릇으로 써도 된다고 한다.",
  ],
  confusables: [
    { slug: "footer", diff: "푸터는 페이지 맨 아래 정보 구역 그 자체(무엇을 담나)다. 스티키 푸터는 그 푸터를 내용이 짧을 때도 화면 바닥에 두는 배치(어디에 놓이나)다." },
    { slug: "sticky-header", diff: "고정 헤더는 스크롤해도 화면 위에 붙어 따라온다. 스티키 푸터는 따라다니지 않는다 — 내용이 짧을 때만 화면 바닥에 닿아 있고, 길면 맨 끝까지 내려가야 보인다(MDN 요구 사항)." },
    { slug: "holy-grail-layout", diff: "성배 레이아웃은 머리·푸터 사이에 메뉴 | 본문 | 보조 세 단을 둔 페이지 틀이다. web.dev는 같은 글에서 성배를 스티키 푸터(Pancake Stack)에 양옆 사이드바를 더한 것이라고 설명한다." },
  ],
  prompts: {
    ko: "페이지 틀을 스티키 푸터로 만들어 줘. <body> 바로 아래 감싸는 요소를 display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh로 하고, 그 안에 <header> <main> <footer> 순서로 둬. 본문이 짧아도 푸터는 화면 맨 아래, 본문이 길면 푸터는 본문 뒤로 밀려나게. position: fixed나 sticky는 쓰지 마.",
    en: "Build the page shell as a sticky footer: make the wrapper directly inside <body> display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh, with <header>, <main> and <footer> inside in that order. With short content the footer sits at the bottom of the screen; with long content it is pushed below the content. Don't use position: fixed or sticky.",
    wrong: [
      { text: "푸터를 화면 아래에 고정해 줘", why: "position: fixed로 스크롤해도 늘 떠 있는 바닥 막대가 나올 수 있다. 내용이 짧을 때만 바닥에 붙이려면 '스티키 푸터(auto 1fr auto)'라고 말한다." },
      { text: "헤더처럼 푸터도 따라오게 해 줘", slug: "sticky-header", why: "스크롤을 따라다니는 고정 막대가 나온다. 이름이 비슷해도 스티키 푸터는 따라다니지 않는다." },
    ],
  },
  anatomy: {
    markup: [
      "감싸는 요소(또는 <body>)에 display: grid; grid-template-rows: auto 1fr auto; 최소 높이 100%(또는 100vh) — 자식은 <header> <main> <footer> 순서(MDN).",
      "플렉스박스로는 감싸는 요소를 flex-direction: column, 본문에 flex-grow: 1, 머리·푸터에 flex-shrink: 0(MDN 대안).",
    ],
    aria: ["배치는 보이는 자리만 정한다. 다른 구역 요소(article · aside · main · nav · section) 안에 넣지 않은 <header>·<footer>는 banner·contentinfo 랜드마크가 된다(APG Landmark Regions)."],
    keyboard: ["배치 자체에 키 조작은 없다. Tab 순서는 문서 순서(머리 → 본문 → 푸터) 그대로다."],
  },
  sources: [
    { title: "MDN — Layout cookbook: Sticky footers", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Sticky_footers" },
    { title: "web.dev — Ten modern layouts in one line of CSS (Pancake Stack)", url: "https://web.dev/articles/one-line-layouts" },
  ],
};

export default term;
