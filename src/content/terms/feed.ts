import type { Term } from "../schema";

const term: Term = {
  slug: "feed",
  nameKo: "피드",
  nameEn: "Feed",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["피드", "타임라인 피드", "소식 피드", "뉴스피드", "feed", "news feed", "activity stream", "feed layout", "role=\"feed\""],
  tagline: "같은 꼴의 글·게시물이 스크롤 따라 이어지는 흐름",
  summary:
    "같은 꼴의 글·게시물·상품이 끝없이 이어지고 스크롤하면 새 것이 붙는 구조. W3C APG: 피드는 사용자가 스크롤할 때 새 내용 구역을 저절로 불러오는 페이지 구역이며, 위젯이 아니라 '구조'다. MDN: 사용자가 스크롤하면 목록 양 끝에 글(article)이 붙거나 빠지는 동적인 스크롤 목록. 안드로이드: 같은 급의 내용 요소를 격자로 놓아 많은 내용을 빨리 보게 하는 레이아웃. ui-patterns.com: 활동 스트림은 사회적 활동을 한곳에 모은 실시간 피드.",
  usage: [
    "SNS 소식·뉴스 목록·상품 추천처럼 같은 급의 내용이 끝없이 이어지는 화면.",
    "APG: 각 글은 article, 전체는 role=\"feed\" — 화면 낭독기가 읽기 모드에서 글 단위로 건너뛰고 새 글을 불러올 수 있다.",
    "피드 뒤에 있는 푸터·링크에 닿을 길(Control+End)을 둔다(APG).",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "무한 스크롤은 끝에서 더 불러오는 '방식'이고, 피드는 같은 꼴 글이 이어지는 '구조'다. 피드는 흔히 무한 스크롤로 불러오지만 더 보기 버튼을 써도 피드다." },
    { slug: "card-grid", diff: "카드 그리드는 카드를 격자로 놓는 배치이고, 피드는 새 글이 계속 붙는 흐름이다. 안드로이드는 피드를 격자로 놓기도 한다." },
    { slug: "timeline", diff: "타임라인은 한 대상의 일을 시간 순서로 줄 세운 기록이고, 피드는 여러 출처의 글을 모아 계속 이어 보여 주는 흐름이다." },
    { slug: "virtual-list", diff: "가상 목록은 보이는 줄만 그리는 성능 방법이고, 피드는 무엇을 보여 주는지의 구조다. 긴 피드를 가상 목록으로 그리기도 한다." },
  ],
  prompts: {
    ko: "커뮤니티 홈을 피드로 만들어 줘: role=\"feed\" 안에 게시물마다 <article aria-labelledby(제목) aria-posinset aria-setsize=\"-1\">. 끝에 닿으면 10개씩 더 불러오고 불러오는 동안 aria-busy=\"true\". Page Down/Up으로 글 사이를 옮기게 해 줘.",
    en: "Build the community home as a feed: role=\"feed\" with each post in <article aria-labelledby(title) aria-posinset aria-setsize=\"-1\">. Load 10 more at the end and set aria-busy=\"true\" while loading. Let Page Down/Up move between posts.",
    wrong: [
      { text: "무한 스크롤 넣어 줘", slug: "infinite-scroll", why: "불러오는 방식만 붙고 글 구조(article·feed 역할)는 빠질 수 있다. 화면 전체 구조를 원하면 '피드'." },
      { text: "타임라인 만들어 줘", slug: "timeline", why: "날짜 선을 따라 점이 찍힌 기록 부품이 나올 수 있다. SNS처럼 글이 이어지는 화면이면 '피드'." },
    ],
  },
  anatomy: {
    markup: ["role=\"feed\"(보이는 제목이 있으면 aria-labelledby) > 글마다 <article>(APG)."],
    aria: ["article마다 aria-labelledby(제목), aria-describedby(본문, 권장), aria-posinset, aria-setsize(모르면 -1). 글을 넣고 빼는 동안 feed에 aria-busy=\"true\", 끝나면 꼭 false(APG)."],
    keyboard: ["APG 권장: Page Down 다음 글, Page Up 이전 글, Control+End 피드 뒤 첫 요소, Control+Home 피드 앞 첫 요소."],
  },
  sources: [
    { title: "WAI-ARIA APG — Feed Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/feed/" },
    { title: "MDN — ARIA: feed role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/feed_role" },
    { title: "Android Developers — Canonical layouts (Feed)", url: "https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts" },
    { title: "UI-Patterns — Activity Stream", url: "https://ui-patterns.com/patterns/ActivityStream" },
  ],
};

export default term;
