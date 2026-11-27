import type { Term } from "../schema";

const term: Term = {
  slug: "shared-element-transition",
  nameKo: "공유 요소 전환",
  nameEn: "Shared element transition",
  category: "motion",
  subcategory: "transition",
  aliases: ["공유 요소 트랜지션", "공유 요소 애니메이션", "히어로 전환", "매직 무브", "모프 전환", "shared element transition", "shared element", "hero animation", "magic move", "container transform", "컨테이너 변형", "shared layout animation", "layoutId", "zoom transition"],
  tagline: "같은 요소가 자리를 옮기며 두 화면을 이어 줌",
  summary:
    "목록의 작은 사진을 누르면 그 사진이 그대로 커지며 상세 화면의 큰 사진 자리로 옮겨 가듯, 두 화면에 함께 있는 요소가 위치·크기를 바꾸며 화면 전환을 잇는 효과. 사용자가 '방금 누른 그것'을 놓치지 않는다. 웹에서는 View Transitions API로 요소에 같은 view-transition-name을 주면 브라우저가 두 상태의 자리를 재서 옮겨 주고(같은 문서 전환은 2025년 10월 파이어폭스 144부터 주요 브라우저 모두 지원), 직접 만들 때는 처음 자리를 재서 거꾸로 되돌려 놓고 풀어 주는 FLIP 방식을 쓴다. 카드 같은 그릇 전체가 다음 화면으로 커지는 같은 계열을 머티리얼 디자인은 '컨테이너 변형(container transform)'이라 부르고, 이 사전의 카드 → 상세 창도 그 방식이다.",
  usage: [
    "목록 → 상세(사진·카드·앨범 표지), 작은 플레이어 → 전체 화면 플레이어처럼 같은 것이 두 화면에 다 있을 때.",
    "옮겨 가는 요소는 하나(많아야 둘)만. 나머지는 크로스페이드로 조용히 바꾼다.",
    "300~500ms, 감속 곡선. 움직임 줄이기 설정이면 크로스페이드나 즉시 바뀜으로 대신한다.",
    "애플 SwiftUI의 zoom 전환(navigationTransition(.zoom(sourceID:in:)))은 '주어진 원본 뷰에서 나타나는 뷰를 확대'한다 — 누른 원본에서 이어지는 공유 요소 쪽이다. Motion은 두 요소를 잇는 것을 layoutId('Shared layout animations')로 부른다.",
  ],
  confusables: [
    { slug: "view-transition", diff: "뷰 전환은 브라우저 API(도구)이고, 공유 요소 전환은 그 도구에서 요소에 view-transition-name을 줘 만드는 효과 하나다." },
    { slug: "crossfade", diff: "크로스페이드는 같은 자리에서 투명도만 바뀐다. 공유 요소 전환은 그 요소가 자리·크기를 옮긴다 — View Transitions에서 이름 붙인 요소만 옮겨 가고 나머지는 크로스페이드다." },
    { slug: "list-detail", diff: "마스터-디테일은 목록과 상세를 한 화면에 나란히 두는 배치다. 공유 요소 전환은 목록에서 상세로 '넘어갈 때' 고른 항목이 옮겨 가는 움직임이다." },
    { slug: "layout-animation", diff: "레이아웃 애니메이션(FLIP)은 한 화면 안에서 자리가 바뀐 요소를 옛 자리에서 새 자리로 옮긴다. 공유 요소 전환은 두 화면에 걸친 같은 요소를 잇는다." },
  ],
  prompts: {
    ko: "상품 목록에서 사진을 누르면 상세 페이지의 큰 사진으로 이어지는 공유 요소 전환을 만들어 줘. View Transitions API로 목록 사진과 상세 사진에 같은 view-transition-name을 주고 350ms 감속 곡선, 나머지는 기본 크로스페이드. 지원하지 않는 브라우저와 움직임 줄이기 설정에서는 그냥 바뀌게.",
    en: "Build a shared element transition from the product list to the detail page: give the list thumbnail and the detail hero image the same view-transition-name using the View Transitions API, 350ms with a decelerate curve, default crossfade for everything else. In unsupported browsers and under prefers-reduced-motion just switch instantly.",
    wrong: [
      { text: "상세로 갈 때 확대되게", why: "화면 전체가 커지는 확대가 나오기 쉽다(애플 SwiftUI의 zoom 전환은 누른 원본에서 확대되는 공유 요소 쪽이다). 누른 사진만 상세 자리로 옮겨 가려면 '공유 요소 전환'이라고 말한다." },
      { text: "부드럽게 화면 전환", slug: "crossfade", why: "화면 전체가 겹쳐 바뀌는 크로스페이드만 나온다. 이어지는 요소를 지정해야 한다." },
    ],
  },
  anatomy: {
    markup: [
      "View Transitions: 두 상태의 같은 요소에 view-transition-name: hero-photo(문서 안에서 하나뿐인 이름) → document.startViewTransition(() => 화면 바꾸기).",
      "여러 페이지 앱은 두 페이지 CSS에 @view-transition { navigation: auto; }.",
      "직접 만들기(FLIP): 처음 자리(getBoundingClientRect) → 끝 자리로 바꾼 뒤 transform: translate·scale로 처음 자리에 되돌려 놓고 none으로 풀어 준다.",
    ],
    aria: [
      "전환이 끝나면 초점을 새 화면의 제목으로 옮긴다(뒤로 돌아오면 누른 항목으로).",
      "prefers-reduced-motion: reduce면 ::view-transition-group(*) { animation: none; } 또는 짧은 크로스페이드(WCAG 2.3.3).",
    ],
    keyboard: ["키 조작은 없다. Enter로 열어도 같은 전환이 일어나고, 전환 중에도 초점 이동이 막히지 않게 한다."],
  },
  sources: [
    { title: "MDN — View Transition API", url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API" },
    { title: "MDN — view-transition-name", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/view-transition-name" },
    { title: "Chrome for Developers — Smooth transitions with the View Transition API", url: "https://developer.chrome.com/docs/web-platform/view-transitions" },
    { title: "Material Design 3 — Transition patterns (container transform)", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "Apple Developer — NavigationTransition.zoom(sourceID:in:)", url: "https://developer.apple.com/documentation/swiftui/navigationtransition/zoom(sourceid:in:)" },
    { title: "Motion — Layout Animation (Shared layout animations)", url: "https://motion.dev/docs/react-layout-animations" },
  ],
};

export default term;
