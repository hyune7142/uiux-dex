import type { Term } from "../schema";

const term: Term = {
  slug: "crossfade",
  nameKo: "크로스페이드",
  nameEn: "Crossfade",
  category: "motion",
  subcategory: "transition",
  aliases: ["크로스 페이드", "교차 페이드", "디졸브 전환", "겹쳐 바뀌기", "crossfade", "cross-fade", "cross fade", "dissolve"],
  tagline: "이전 것이 사라지는 동시에 새 것이 같은 자리에 나타남",
  summary:
    "같은 자리에서 이전 내용이 페이드 아웃하는 동안 새 내용이 페이드 인해, 둘이 잠깐 겹쳐 보이며 바뀌는 전환. 사진 슬라이드·탭 내용·상태 바뀜에 흔하다. View Transitions API의 기본 전환(::view-transition-old와 ::view-transition-new)도 크로스페이드다. 이전 것이 다 사라진 뒤 새 것이 나타나면 머티리얼 디자인의 '페이드 스루(fade through)'라 하고, 두 내용이 서로 관계없을 때 겹침이 지저분해 보이지 않게 쓴다.",
  kinds: {
    parent: "투명도로 바꾸는 전환",
    children: [
      { name: "크로스페이드", note: "사라짐과 나타남이 동시에 — 둘이 잠깐 겹친다" },
      { name: "페이드 스루", note: "다 사라진 뒤 나타남 — 겹치지 않아 관계없는 내용 사이에" },
    ],
  },
  usage: [
    "같은 자리의 사진·그림·탭 내용·아이콘(재생 ↔ 멈춤)이 바뀔 때.",
    "두 내용의 모양이 비슷하면 크로스페이드, 서로 관계없으면 페이드 스루(겹친 순간이 흐려 보이지 않게).",
    "글이 많은 내용끼리 겹치면 잠깐 두 글이 섞여 읽기 어렵다 — 짧게(200~300ms) 하거나 페이드 스루로.",
  ],
  confusables: [
    { slug: "fade-through", diff: "머티리얼 기준: 페이드 스루는 이전 것이 다 사라진 뒤 새 것이 나타나 겹치지 않고, 크로스페이드는 둘이 동시에 바뀌어 잠깐 겹친다. 플루언트 2·머티리얼 3가 'Top level'이라 부르는 최상위 목적지 사이 페이드 전환과 같은 항목이다." },
    { slug: "view-transition", diff: "뷰 전환(View Transition API)은 아무것도 정하지 않으면 크로스페이드를 기본으로 보여 준다(MDN). 크로스페이드는 효과 이름, 뷰 전환은 그것을 그려 주는 브라우저 도구다." },
    { slug: "fade-in", diff: "페이드 인은 하나가 나타나기만 한다. 크로스페이드는 이전 것이 사라지는 동안 새 것이 같은 자리에서 나타난다." },
    { slug: "fade-out", diff: "페이드 아웃은 하나가 사라지기만 한다. 크로스페이드는 그 사이 새 것이 겹쳐 나타나 '바뀜'이 된다." },
    { slug: "shared-element-transition", diff: "공유 요소 전환은 같은 요소가 자리·크기를 옮기며 두 화면을 잇는다. 크로스페이드는 위치가 그대로이고 투명도만 바뀐다 — View Transitions에서 이름 없는 부분은 크로스페이드, 이름 붙인 요소는 공유 요소로 움직인다." },
    { slug: "card-flip", diff: "카드 뒤집기는 카드를 돌려 뒷면으로 바꾸고, 크로스페이드는 겹쳐 사라지고 나타난다. 안드로이드는 크로스페이드를 '디졸브라고도 한다'며 카드 뒤집기와 같은 글에서 다룬다." },
  ],
  prompts: {
    ko: "상품 사진을 바꿀 때 크로스페이드로 전환해 줘. 두 사진을 같은 자리에 겹쳐 두고 이전 사진 opacity 1→0, 새 사진 0→1을 동시에 250ms linear로. 움직임 줄이기 설정이어도 짧은 투명도 전환은 유지해도 돼.",
    en: "Crossfade the product photo when it changes: stack both images in the same spot and animate the old one opacity 1→0 and the new one 0→1 at the same time over 250ms, linear. A short opacity transition is fine under prefers-reduced-motion.",
    wrong: [
      { text: "사진이 넘어가게 해 줘", slug: "carousel", why: "옆으로 밀려 넘어가는 캐러셀(슬라이드 전환)이 나온다. 제자리에서 겹쳐 바뀌면 크로스페이드다." },
      { text: "사진이 서서히 나오게", slug: "fade-in", why: "새 사진만 나타나고 이전 사진은 툭 사라질 수 있다. '이전 것은 사라지고 동시에 새 것이 나타나게'를 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "두 요소를 같은 칸에 겹친다(grid의 같은 줄·칸, 또는 position: absolute). 이전 것 opacity 1→0, 새 것 0→1을 같은 시간에.",
      "View Transitions: document.startViewTransition(() => 바꾸기) — 기본이 크로스페이드. 시간은 ::view-transition-old(root)·::view-transition-new(root)의 animation-duration.",
      "페이드 스루는 새 것의 animation-delay를 이전 것의 시간만큼 준다.",
    ],
    aria: [
      "이전 내용은 전환 뒤 제거하거나 aria-hidden — 두 내용이 함께 읽히지 않게.",
      "투명도 전환은 움직임이 아니라 움직임 줄이기 설정에서도 대개 괜찮다(짧게).",
    ],
    keyboard: ["키 조작은 없다. 바뀐 내용이 초점을 가진 곳이면 초점이 사라진 요소에 남지 않게 한다."],
  },
  sources: [
    { title: "MDN — View Transition API", url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API" },
    { title: "MDN — ::view-transition-old()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-old" },
    { title: "Material Design 3 — Transition patterns", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "Android Developers — Reveal or hide a view using animation", url: "https://developer.android.com/develop/ui/views/animations/reveal-or-hide-view" },
  ],
};

export default term;
