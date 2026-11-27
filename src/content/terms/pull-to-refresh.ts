import type { Term } from "../schema";

const term: Term = {
  slug: "pull-to-refresh",
  nameKo: "당겨서 새로고침",
  nameEn: "Pull to refresh / Swipe to refresh",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["당겨서 새로 고침", "끌어내려 새로고침", "내려서 새로고침", "스와이프 새로고침", "풀 투 리프레시", "pull to refresh", "pull-to-refresh", "swipe to refresh", "swipe-to-refresh", "PullToRefreshBox", "SwipeRefreshLayout"],
  tagline: "목록 맨 위에서 아래로 당겼다 놓으면 내용을 새로 불러오는 몸짓",
  summary:
    "목록 맨 위에서 손가락으로 화면을 아래로 당겼다 놓으면 내용을 새로 불러오는 몸짓. ui-patterns.com은 당기는 동안 목록 위에 새로고침 표시가 나타나 진행을 보이고, 기준선 전에 놓으면 새로고침을 그만두고 표시가 사라진다고 한다. 최신 글이 위에 오는 피드·받은 편지함 같은 목록과 터치 화면에 쓰며, 새로고침 표시는 새 내용이 보일 때까지 남겨 두고, 사용자가 당길 때만 띄우고 자동 동기화에는 같은 표시를 쓰지 말라고 한다. 몸짓은 숨은 조작이라 눈에 보이는 '새로고침' 버튼만큼 알아보기 쉽지 않으며, 지도처럼 사방으로 움직이는 화면, 오래된 것이 위에 오는 목록, 순서 없는 목록에는 버튼을 고려하라고 한다. 안드로이드 개발자 문서(Add swipe-to-refresh to your app)는 같은 동작을 swipe-to-refresh라 부르고, 몸짓을 쓸 수 없는 사용자가 키보드·D-pad 같은 외부 기기로 새로고침하도록 앱 바 넘침 메뉴에 새로고침 동작을 함께 두라고 한다. 컴포즈 문서(Pull to refresh)는 이를 '앱 내용 맨 앞에서 아래로 끌어 데이터를 새로 고치는' 부품으로 설명한다.",
  usage: [
    "최신 것이 위에 오는 피드·받은 편지함(ui-patterns.com).",
    "몸짓을 못 쓰는 사람을 위해 다른 길로도 새로고침하게 한다. 안드로이드 개발자 문서는 이것을 앱 바 넘침 메뉴의 항목으로 두라고 한다 — 버튼으로 보이면 당기기와 다른 동작으로 여길 수 있다며.",
    "지도·오래된 순 목록·순서 없는 목록에는 눈에 보이는 새로고침 버튼(ui-patterns.com).",
  ],
  confusables: [
    { slug: "spinner", diff: "스피너는 처리 중임을 알리는 도는 원 하나다. 당겨서 새로고침은 목록을 당기는 몸짓과 그 뒤 새로 불러오기 전체로, 불러오는 동안 위에 스피너 같은 표시를 띄운다." },
    { slug: "infinite-scroll", diff: "무한 스크롤은 목록 아래 끝에 닿으면 더 오래된 항목을 이어 붙인다. 당겨서 새로고침은 맨 위에서 당겨 새 항목을 위에 불러온다." },
    { slug: "overscroll-bounce", diff: "오버스크롤 바운스는 끝에서 당겼다 튕겨 돌아오는 반응이다. MDN은 모바일 브라우저가 끝에서 바운스나 새로고침을 보인다고 같은 문단에서 다룬다." },
  ],
  prompts: {
    ko: "받은 편지 목록에 당겨서 새로고침을 넣어 줘. 목록 맨 위에서 아래로 끌면 위에 표시가 나타나 끈 거리만큼 내려오고, 기준선(60px)을 넘으면 '놓으면 새로고침', 그 전에 놓으면 취소. 놓으면 도는 표시와 '새로고침 중', 새 글이 위에 붙으면 표시를 없애고 화면 낭독기로 '새 글 1개'. 몸짓을 못 쓰는 사람을 위해 머리줄에 '새로고침' 버튼도.",
    en: "Add pull to refresh to an inbox list: dragging down from the top reveals an indicator that follows the drag; past a 60px threshold it reads 'Release to refresh', releasing earlier cancels. On release show a spinner with 'Refreshing', then prepend the new message, hide the indicator and announce '1 new message'. Also put a 'Refresh' button in the header for people who can't use the gesture.",
    wrong: [
      { text: "목록 끝에 닿으면 더 불러와 줘", slug: "infinite-scroll", why: "아래 끝에서 오래된 항목을 이어 붙이는 무한 스크롤이 나온다. 맨 위에서 당겨 새 내용을 받으려면 '당겨서 새로고침'." },
      { text: "새로 불러올 때 로딩 표시해 줘", slug: "spinner", why: "도는 표시만 나오고 당기는 몸짓은 빠진다. 몸짓까지 원하면 '당겨서 새로고침(pull to refresh)'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "머리줄 '새로고침' <button> → 당김 띠(몸짓을 받는 곳) → 새로고침 표시(당긴 거리만큼 보임) → 목록 <ul>.",
      "웹에서는 끌기를 포인터 이벤트로 받고, touch-action: none은 몸짓을 받는 작은 곳(이 사전의 체험은 목록 위 당김 띠)에만 걸어 목록의 세로 스크롤과 브라우저 기본 당겨서 새로고침을 막지 않게 한다(이 사전의 설명).",
    ],
    aria: [
      "이 사전의 체험: 새로고침 중에는 목록에 aria-busy=\"true\", 끝나면 새 글 수를 role=\"status\"로 읽는다.",
    ],
    keyboard: ["이 사전의 체험: 몸짓 대신 머리줄 '새로고침' 버튼을 Tab으로 가서 Enter·Space. 안드로이드 문서는 이 대안을 넘침 메뉴 항목으로 권하지만, 체험에서는 찾기 쉽게 버튼으로 두었다."],
  },
  sources: [
    { title: "ui-patterns.com — Pull to refresh", url: "https://ui-patterns.com/patterns/pull-to-refresh" },
    { title: "Android Developers — Add swipe-to-refresh to your app", url: "https://developer.android.com/develop/ui/views/touch-and-input/swipe/add-swipe-interface" },
    { title: "Android Developers — Pull to refresh (Jetpack Compose)", url: "https://developer.android.com/develop/ui/compose/components/pull-to-refresh" },
  ],
};

export default term;
