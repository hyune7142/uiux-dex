import type { Term } from "../schema";

const term: Term = {
  slug: "carousel",
  nameKo: "캐러셀",
  nameEn: "Carousel",
  category: "components",
  subcategory: "content",
  aliases: ["캐로셀", "슬라이더 배너", "이미지 슬라이드", "슬라이드 쇼", "carousel", "slideshow", "image slider", "넘기는 배너", "auto-forwarding carousel", "자동 넘김 캐러셀", "페이저", "paged scrolling", "HorizontalPager"],
  tagline: "여러 장을 한 자리에서 넘겨 보는 슬라이드",
  summary: "같은 자리에서 여러 장(그림·카드)을 차례로 넘겨 보는 위젯. 이전·다음 버튼과 몇 번째인지 표시가 있고, 자동으로 넘어가면 멈춤 버튼이 꼭 있어야 한다.",
  usage: [
    "상품 사진 여러 장, 비슷한 무게의 소개 카드 몇 장을 좁은 자리에 담을 때.",
    "첫 장 뒤는 잘 안 본다 — 중요한 내용은 첫 장이나 캐러셀 밖에 둔다.",
    "자동 넘김은 읽는 중에 바뀌어 불편하다. 쓰면 멈춤 버튼과 초점·마우스가 있을 때 멈춤이 필수.",
    "닐슨 노먼 그룹은 저절로 넘어가는 캐러셀(auto-forwarding)이 운동 기능이 불편한 사용자가 누르기 전에 내용을 치워 버리고, 천천히 읽는 사용자가 다 읽기 전에 넘어가며, 움직여서 광고로 여겨 무시당하기 쉽다고 적는다.",
    "앱에서는 '페이저'로 만든다 — 컴포즈: 내용을 가로·세로로 넘기려면 HorizontalPager·VerticalPager, SwiftUI: TabView의 page 스타일은 '페이지로 넘기는 스크롤'. 웹의 'pager'는 흔히 페이지네이션을 뜻한다.",
  ],
  confusables: [
    { slug: "reduced-motion", diff: "움직임 줄이기는 기기 설정에 따라 움직임을 빼거나 바꾸는 것이다. 닐슨 노먼 그룹은 캐러셀 자동 넘김이 전정 장애 사용자를 어지럽게 할 수 있다고 적는다." },
    { slug: "hero", diff: "히어로는 첫 화면의 고정된 소개 구역이고, 캐러셀은 여러 장을 넘기는 위젯이다. 히어로 안에 캐러셀을 넣기도 한다." },
    { slug: "tabs", diff: "탭은 이름이 붙은 패널을 골라 보고, 캐러셀은 순서대로 넘겨 본다." },
    { slug: "slider", diff: "슬라이더는 막대 위 손잡이를 끌어 값을 고르는 입력이다. 캐러셀을 '슬라이더'라고도 불러 헷갈리니, 넘겨 보는 위젯이면 캐러셀이라고 말한다." },
    { slug: "card-grid", diff: "카드 그리드는 카드를 모두 한꺼번에 펼쳐 보여 주고, 캐러셀은 한 자리에서 몇 장씩 넘겨 본다." },
    { slug: "pagination", diff: "페이지네이션은 긴 목록을 쪽으로 나눠 번호로 오가고, 캐러셀의 점(●○○)은 한 자리에서 몇 번째 장인지만 보여 준다." },
    { slug: "marquee", diff: "마키는 한 줄 띠가 쉬지 않고 흘러가기만 하고, 캐러셀은 한 장씩 넘기며 몇 번째인지 알리고 직접 넘길 수 있다." },
    { slug: "horizontal-scroll", diff: "가로 스크롤 목록은 여러 카드가 동시에 보이고 사용자가 직접 밀어 보며, 자동으로 넘어가지 않는다. 캐러셀은 한 장씩 갈아 보인다." },
    { slug: "lightbox", diff: "라이트박스는 사진을 눌러야 화면 전체를 덮고 크게 뜬다. 캐러셀은 페이지 안 자리에서 옆으로 넘긴다." },
    { slug: "page-indicator", diff: "페이지 표시점은 캐러셀 아래 붙어 '몇 번째 장'인지만 알리는 작은 점들이다. 캐러셀은 넘기는 위젯 전체다." },
    { slug: "image-gallery", diff: "이미지 갤러리는 작은 사진을 모두 동시에 보여 주고 골라 보게 한다. 캐러셀은 한 자리에서 한 장씩 넘긴다." },
    { slug: "video-player", diff: "동영상 재생기는 영상 하나를 시간 흐름에 따라 재생한다. 캐러셀은 여러 장을 차례로 넘겨 보인다." },
    { slug: "testimonials", diff: "고객 후기 구역은 고객의 말을 모아 보이는 구역이다. 프라이머는 후기를 같은 크기로 최대 3~4개 함께 두는 방식을 든다 — 캐러셀로 돌리면 한 번에 한 장만 보인다." },
    { slug: "closure", diff: "폐쇄성은 일부만 보이는 것을 완성된 것으로 메워 보는 지각 원리다. 캐러셀에서 다음 항목을 걸쳐 보여 옆에 더 있다고 알리는 데 쓴다(NN/g·The Decision Lab)." },
    { slug: "scroll-snap", diff: "스크롤 스냅은 손으로 넘기다 칸에 맞춰 서게 하는 CSS 동작이고, 캐러셀은 버튼·표시점까지 갖춘 컴포넌트다. web.dev는 캐러셀을 스냅의 흔한 예로 든다." },
  ],
  prompts: {
    ko: "상품 사진 3장을 넘겨 보는 캐러셀을 만들어 줘. 이전·다음 버튼과 '1 / 3' 표시, 자동 넘김을 켜고 끄는 버튼을 넣어 줘. 감싼 요소는 aria-roledescription=\"carousel\", 각 장은 role=\"group\"과 aria-roledescription=\"slide\". 자동 넘김은 기본 꺼짐, 초점이나 마우스가 있으면 멈춰.",
    en: "Build a carousel for three product photos with previous/next buttons, a '1 / 3' indicator and a button to start/stop auto-rotation. Use aria-roledescription=\"carousel\" on the container and role=\"group\" with aria-roledescription=\"slide\" on each slide. Auto-rotation is off by default and pauses on focus or hover.",
    wrong: [
      { text: "메인에 슬라이드 배너 넣어 줘", slug: "hero", why: "히어로·배너와 섞여 무엇이 넘어가는지 정해지지 않는다. 넘겨 보는 위젯이면 캐러셀이라고 말한다." },
      { text: "슬라이더 넣어 줘", slug: "slider", why: "값을 끌어 고르는 입력 슬라이더(range)가 나올 수 있다." },
    ],
  },
  anatomy: {
    markup: ["<section aria-roledescription=\"carousel\" aria-label=\"상품 사진\">", "각 장: role=\"group\" aria-roledescription=\"slide\" aria-label=\"1 / 3\"", "이전·다음·자동 넘김 버튼은 진짜 <button>."],
    aria: [
      "자동 넘김 중에는 aria-live=\"off\", 멈추면 \"polite\" — 바뀔 때마다 읽어 방해하지 않게.",
      "자동 넘김 버튼 이름은 상태에 맞게('자동 넘김 멈추기'/'자동 넘김 시작').",
    ],
    keyboard: ["Tab 순서: 자동 넘김 버튼이 먼저, 그다음 이전·다음과 내용.", "초점이 캐러셀 안에 있으면 자동 넘김을 멈춘다(WCAG 2.2.2)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Auto-Forwarding Carousels and Accordions Annoy Users and Reduce Visibility", url: "https://www.nngroup.com/articles/auto-forwarding/" },
    { title: "WAI-ARIA APG — Carousel Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/" },
    { title: "Material Design 3 — Carousel", url: "https://m3.material.io/components/carousel/overview" },
    { title: "Nielsen Norman Group — Designing Effective Carousels", url: "https://www.nngroup.com/articles/designing-effective-carousels/" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
    { title: "Android Developers — Pager in Compose", url: "https://developer.android.com/develop/ui/compose/layouts/pager" },
    { title: "Apple Developer — PageTabViewStyle", url: "https://developer.apple.com/documentation/swiftui/pagetabviewstyle" },
  ],
};

export default term;
