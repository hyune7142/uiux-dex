import type { Term } from "../schema";

const term: Term = {
  slug: "view-transition",
  nameKo: "뷰 전환",
  nameEn: "View transition (View Transition API)",
  category: "motion",
  subcategory: "transition",
  aliases: ["뷰 트랜지션", "뷰 전환 API", "화면 상태 전환", "view transition", "view transitions", "View Transition API", "View Transitions API", "startViewTransition"],
  tagline: "브라우저가 바뀌기 전·후를 찍어 그 사이를 이어 줌",
  summary:
    "웹 브라우저의 View Transition API로 만드는, 화면의 두 상태 사이 전환. MDN은 한 페이지 앱의 DOM 상태 사이와 여러 페이지 앱의 문서 사이 이동 모두를 애니메이션으로 잇는 방법이라고 설명한다. 브라우저가 이전·새 상태를 찍어 두고, 렌더링을 멈춘 채 DOM을 바꾼 뒤 CSS 애니메이션으로 둘을 잇는다(Chrome for Developers). 아무것도 정하지 않으면 이전 것은 투명도 1→0, 새 것은 0→1로 크로스페이드되고(MDN), 요소에 view-transition-name을 주면 그 요소가 두 자리 사이를 옮겨 가 공유 요소 전환이 된다.",
  usage: [
    "한 페이지 앱의 상태 바꾸기: document.startViewTransition(() => DOM 바꾸기). 여러 페이지 앱은 두 페이지가 CSS로 함께 동의하면 같은 출처 안 이동에서 일어난다(Chrome for Developers).",
    "Chrome for Developers가 드는 쓰임: 목록의 작은 사진이 상세의 큰 사진으로 이어짐, 페이지를 옮겨도 제자리에 있는 내비게이션 바, 거르기에 따라 자리를 옮기는 격자 항목.",
    "지원 상황: MDN의 document.startViewTransition() 문서는 2025년 10월부터 최신 기기·브라우저에서 동작한다는 'Baseline 2025'로 표시한다(2026-11-25 확인). 오래된 브라우저를 위해 Chrome for Developers 예제처럼 함수가 없으면 그냥 DOM만 바꾼다.",
  ],
  confusables: [
    { slug: "shared-element-transition", diff: "뷰 전환은 브라우저 API(도구)의 이름이고, 공유 요소 전환은 그 도구로 만들 수 있는 효과 하나다 — 요소에 view-transition-name을 주면 그 요소가 옮겨 간다." },
    { slug: "crossfade", diff: "크로스페이드는 효과의 이름이고, 뷰 전환은 아무것도 정하지 않으면 그 크로스페이드를 기본으로 보여 준다(MDN)." },
    { slug: "layout-animation", diff: "레이아웃 애니메이션(FLIP)은 스크립트가 전후 위치를 재고 transform으로 움직이는 기법이고, 뷰 트랜지션은 브라우저가 전후 화면을 찍어 잇는 API다. Motion 문서가 둘을 비교한다." },
  ],
  prompts: {
    ko: "목록 보기와 격자 보기를 바꾸는 버튼에 View Transition API를 써 줘. document.startViewTransition 안에서 상태를 바꾸고, 각 항목에 문서 안에서 하나뿐인 view-transition-name을 줘서 자리를 옮겨 가게. 함수가 없는 브라우저에서는 그냥 바로 바뀌게 하고, 움직임 줄이기 설정이면 ::view-transition-group(*)의 애니메이션을 꺼 줘.",
    en: "Use the View Transition API for the list/grid view switch: change the state inside document.startViewTransition and give each item a unique view-transition-name so it moves to its new spot. Where the function is missing, just switch instantly, and under prefers-reduced-motion turn off the ::view-transition-group(*) animation.",
    wrong: [
      { text: "화면 바뀔 때 공유 요소 전환", slug: "shared-element-transition", why: "특정 요소가 옮겨 가는 효과 하나만 생각하게 된다. 브라우저 API로 상태 전환 전체를 잇고 싶으면 'View Transition API'라고 말한다." },
      { text: "부드럽게 전환해 줘", slug: "crossfade", why: "직접 만든 투명도 전환이 나오기 쉽다. 브라우저 기능을 쓰려면 'View Transition API(document.startViewTransition)'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "if (!document.startViewTransition) { 바꾸기(); return; } document.startViewTransition(() => 바꾸기()); (Chrome for Developers 예제의 대안 처리)",
      "옮겨 갈 요소: view-transition-name: card-1 — 한 상태 안에서 이름이 겹치지 않게.",
      "시간·곡선: ::view-transition-group(이름), ::view-transition-old(이름), ::view-transition-new(이름)의 animation 속성.",
    ],
    aria: [
      "MDN은 이 API 없이 직접 만들 때 이전·새 내용이 DOM에 함께 있으면 읽던 자리를 잃거나 초점이 헷갈리고 실시간 알림이 이상하게 들리는 문제가 생길 수 있다고 적는다. 이 사전의 설명: 바꾼 뒤 초점이 사라진 요소에 남지 않게 한다.",
      "prefers-reduced-motion: reduce면 ::view-transition-group(*) 등의 animation을 끈다(이 사전의 설명).",
    ],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '목록'·'격자' 단추(Enter·Space)로 상태를 바꾸고, 지원하지 않는 브라우저에서는 즉시 바뀐다고 화면에 밝힌다."],
  },
  sources: [
    { title: "MDN — View Transition API", url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API" },
    { title: "MDN — Using the View Transition API", url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using" },
    { title: "MDN — Document: startViewTransition() method", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition" },
    { title: "Chrome for Developers — Smooth transitions with the View Transition API", url: "https://developer.chrome.com/docs/web-platform/view-transitions" },
  ],
};

export default term;
