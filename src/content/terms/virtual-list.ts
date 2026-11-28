import type { Term } from "../schema";

const term: Term = {
  slug: "virtual-list",
  nameKo: "가상 목록",
  nameEn: "List virtualization",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["목록 가상화", "가상 스크롤", "가상화 목록", "윈도잉", "지연 목록", "virtual list", "virtualized list", "virtual scroll", "windowing", "lazy list", "LazyColumn", "LazyVStack"],
  tagline: "긴 목록에서 지금 보이는 줄만 그리기",
  summary:
    "아주 긴 목록에서 화면에 보이는 줄만 실제로 그리고, 스크롤하면 그리는 범위(창)를 옮기는 방법. web.dev: 목록 가상화 또는 '윈도잉'은 사용자에게 보이는 것만 렌더링하는 개념으로, 처음 그리는 요소는 전체의 아주 작은 일부이고 스크롤하면 보이는 '창'이 움직인다 — 렌더링과 스크롤 성능이 모두 좋아진다. 안드로이드 컴포즈: 컴포넌트의 뷰포트에 보이는 항목만 구성하고 배치하는 컴포넌트(LazyColumn 등). SwiftUI LazyVStack: 필요할 때만 항목을 만든다.",
  usage: [
    "수천 줄의 표·목록·채팅 기록처럼 한꺼번에 그리면 느려지는 곳.",
    "줄 높이가 일정하면 구현이 단순하다. 줄마다 높이가 다르면 재어 가며 그려야 한다(이 사전의 설명).",
    "그리지 않은 줄은 페이지 안에서 찾기(Ctrl+F)에 걸리지 않는다 — 검색 칸을 따로 두는지 정한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "무한 스크롤은 끝에 닿으면 데이터를 더 '불러오는' 방식이고, 가상 목록은 이미 있는 줄 가운데 보이는 것만 '그리는' 방식이다. 둘을 함께 쓰기도 한다." },
    { slug: "load-more", diff: "더 보기 버튼은 데이터를 언제 더 불러올지 정하고, 가상 목록은 불러온 줄을 얼마나 그릴지 정한다." },
    { slug: "list", diff: "목록은 보이는 부품이고, 가상 목록은 그 목록이 아주 길 때 쓰는 그리는 방법이다. 겉보기는 같다." },
    { slug: "feed", diff: "피드는 무엇을 보여 주는지의 구조이고, 가상 목록은 보이는 줄만 그리는 성능 방법이다. 긴 피드를 가상 목록으로 그리기도 한다." },
  ],
  prompts: {
    ko: "주문 내역 1만 줄을 가상 목록으로 그려 줘: 줄 높이 56px 고정, 보이는 줄 + 위아래 5줄만 DOM에 두고, 전체 높이는 빈 공간으로 유지해 스크롤 막대가 실제 길이를 보이게 해 줘.",
    en: "Render the 10,000-row order history as a virtualized list: fixed 56px rows, keep only visible rows plus 5 overscan rows in the DOM, and preserve the full height as spacer so the scrollbar reflects the real length.",
    wrong: [
      { text: "무한 스크롤로 해 줘", slug: "infinite-scroll", why: "끝에서 더 불러오기만 하고, 불러온 줄은 계속 쌓여 결국 느려진다. 그리는 수를 줄이려면 '가상 목록(윈도잉)'." },
      { text: "목록을 페이지로 나눠 줘", why: "한 번에 볼 수 있는 양이 줄어든다. 스크롤은 그대로 두고 성능만 원하면 '가상 목록'." },
    ],
  },
  anatomy: {
    markup: ["바깥 스크롤 상자(고정 높이) > 전체 높이만큼의 안쪽 상자 > 보이는 줄만 절대 위치 또는 위아래 빈 공간으로(이 사전의 설명)."],
    aria: ["그리지 않은 줄이 있으므로 role=\"list\"(또는 grid)의 줄에 aria-setsize·aria-posinset(표는 aria-rowcount·aria-rowindex)으로 전체 수와 위치를 알린다(이 사전의 설명)."],
    keyboard: ["화살표·Page Down으로 옮길 때 초점이 간 줄은 그려진 범위 안에 있어야 한다 — 초점 줄이 사라지면 초점을 잃는다(이 사전의 설명)."],
  },
  sources: [
    { title: "web.dev — Virtualize large lists with react-window", url: "https://web.dev/articles/virtualize-long-lists-react-window" },
    { title: "Android Developers — Lists and grids (Compose)", url: "https://developer.android.com/develop/ui/compose/lists" },
    { title: "Apple Developer — LazyVStack", url: "https://developer.apple.com/documentation/swiftui/lazyvstack" },
  ],
};

export default term;
