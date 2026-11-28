import type { Term } from "../schema";

const term: Term = {
  slug: "infinite-scroll",
  nameKo: "무한 스크롤",
  nameEn: "Infinite scroll",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["무한 스크롤링", "끝없는 스크롤", "자동 더 불러오기", "infinite scroll", "infinite scrolling", "endless scroll", "continuous scroll", "피드 스크롤", "continuous scrolling"],
  tagline: "끝에 닿으면 다음 묶음이 저절로 이어 붙는 목록",
  summary:
    "목록 끝에 거의 닿으면 다음 묶음을 저절로 불러와 아래에 이어 붙이는 방식. 쪽을 넘길 필요 없이 계속 내려가며 훑어볼 수 있지만, 지금 위치를 잃기 쉽고 바닥글에 닿기 어렵다.",
  usage: [
    "SNS 피드·사진 둘러보기처럼 목적 없이 계속 훑어보는 화면에 맞다. 무엇을 찾거나 비교하는 화면에는 맞지 않다(Nielsen Norman Group).",
    "바닥글(회사 정보·고객센터)이 계속 밀려 내려가니 중요한 링크는 다른 곳에도 둔다.",
    "중간 방식으로, 저절로 붙이지 않고 '더 보기' 버튼을 눌러 이어 붙이게 하면 위치·바닥글 문제가 줄어든다.",
  ],
  confusables: [
    { slug: "pagination", diff: "페이지네이션은 번호를 눌러 쪽을 바꾸고 주소가 쪽마다 다르다. 무한 스크롤은 끝에 닿으면 한 쪽 안에 계속 이어 붙는다." },
    { slug: "back-to-top", diff: "맨 위로 버튼은 무한 스크롤로 길어진 페이지에서 꼭대기로 한 번에 돌아오는 보조 버튼이다." },
    { slug: "load-more", diff: "더 보기는 사용자가 버튼을 눌러야 다음 묶음이 붙어 바닥글에 닿을 수 있다(닐슨 노먼 그룹). 무한 스크롤은 끝에 닿으면 저절로 붙는다." },
    { slug: "pull-to-refresh", diff: "당겨서 새로고침은 목록 맨 위에서 당겨 새 항목을 위에 불러온다. 무한 스크롤은 아래 끝에 닿으면 이어지는 항목을 붙인다." },
    { slug: "virtual-list", diff: "가상 목록은 이미 있는 줄 가운데 보이는 것만 '그리는' 방식이고, 무한 스크롤은 끝에서 데이터를 더 '불러오는' 방식이다. 둘을 함께 쓰기도 한다." },
    { slug: "feed", diff: "피드는 같은 꼴 글이 이어지는 '구조'이고, 무한 스크롤은 그것을 불러오는 '방식' 가운데 하나다(더 보기 버튼으로 불러와도 피드다)." },
  ],
  prompts: {
    ko: "사진 피드를 무한 스크롤로 만들어 줘. 목록 끝의 감시 요소가 보이면(IntersectionObserver, 위로 200px 여유) 다음 12장을 불러와 붙이고, 불러오는 동안 목록에 aria-busy=\"true\"와 '불러오는 중' 표시, 다 붙이면 role=\"status\"로 '12장 더 불러왔어요'를 알려 줘. 마지막이면 '모두 봤어요'를 보여 주고 감시를 멈춰.",
    en: "Make the photo feed an infinite scroll: when a sentinel at the end of the list becomes visible (IntersectionObserver with a 200px rootMargin), load and append the next 12 photos. While loading, set aria-busy=\"true\" on the list and show 'Loading', then announce 'Loaded 12 more' via role=\"status\". At the end, show 'You're all caught up' and stop observing.",
    wrong: [
      { text: "목록 아래에 페이지 번호 넣어 줘", slug: "pagination", why: "번호를 눌러 쪽을 바꾸는 페이지네이션이 나온다." },
      { text: "끝까지 스크롤하면 자동 로딩", why: "불러오는 중 표시·화면 낭독기 알림·마지막 처리 없이 붙기만 하는 목록이 나오기 쉽다. 알림과 끝 처리까지 말한다." },
    ],
  },
  anatomy: {
    markup: ["목록 끝에 빈 감시 요소를 두고 IntersectionObserver로 보이는지 지켜본다(스크롤 이벤트보다 가볍다).", "새로 붙여도 이미 본 항목의 자리가 바뀌지 않게 아래에만 붙인다."],
    aria: ["불러오는 동안 목록에 aria-busy=\"true\", 끝나면 role=\"status\"로 몇 개 붙었는지 알린다.", "기사 목록이면 WAI-ARIA feed 패턴(role=\"feed\" + 각 article)을 쓸 수 있다."],
    keyboard: ["키보드 사용자도 Tab·스크롤로 끝에 닿으면 불러오게 한다. 저절로 붙이기 어렵다면 '더 보기' 버튼을 둔다.", "feed 패턴이면 PageDown/PageUp으로 다음·이전 글로 옮긴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Infinite Scrolling Is Not for Every Website", url: "https://www.nngroup.com/articles/infinite-scrolling/" },
    { title: "Nielsen Norman Group — Infinite Scrolling: When to Use It, When to Avoid It", url: "https://www.nngroup.com/articles/infinite-scrolling-tips/" },
    { title: "WAI-ARIA APG — Feed Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/feed/" },
    { title: "MDN — Intersection Observer API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" },
  ],
};

export default term;
