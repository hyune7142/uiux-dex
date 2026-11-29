import type { Term } from "../schema";

const term: Term = {
  slug: "bounce",
  nameKo: "바운스",
  nameEn: "Bounce",
  category: "motion",
  subcategory: "easing",
  aliases: ["바운스 효과", "튕기기", "통통 튀기", "공 튀는 효과", "bounce", "bounce easing", "easeOutBounce", "ease-out-bounce", "bouncy"],
  tagline: "공처럼 바닥에 닿아 몇 번 튀어 오르다 멈춤",
  summary:
    "떨어진 공이 바닥(목표)에 부딪혀 점점 낮게 몇 번 튀어 오르다 멈추는 곡선. 목표를 넘지 않고 '닿았다 떨어졌다'를 되풀이하는 것이 스프링(목표를 지나쳤다 돌아옴)과 다르다. 흔히 쓰는 easeOutBounce는 로버트 페너(Robert Penner)의 이징 함수 모음에서 나온 이름이다. 반복되는 출렁임이라 눈길을 강하게 끌어, 실제 화면에서는 아주 짧게·드물게 쓴다.",
  usage: [
    "떨어지는 물체·장바구니에 담긴 상품 아이콘·축하 표시처럼 '바닥에 닿음'이 뜻을 가질 때.",
    "보통 UI 전환(창 열기·메뉴)에는 쓰지 않는다 — 다 튈 때까지 기다리게 되고 가벼워 보인다. 손맛은 스프링이 낫다.",
    "튕김 2~3번, 300~600ms 안쪽. 반복 재생은 하지 않고 움직임 줄이기 설정이면 바로 제자리에.",
    "같은 이름의 다른 모양: 애플 SF Symbols의 Bounce는 기호를 탄성 있게 잠깐 키웠다(위 또는 아래로) 처음 상태로 돌려놓는 효과로, 기본은 한 번 재생하며 동작이 일어났거나 해야 함을 알리는 데 쓴다. 쇼피파이 폴라리스의 모션 토큰에도 'bounce'라는 이름의 키프레임이 있다(토큰 원본 코드에서 이름만 확인).",
  ],
  confusables: [
    { slug: "spring", diff: "스프링은 목표를 지나쳤다가 되돌아오며 출렁이고, 바운스는 바닥에 부딪혀 목표를 넘지 않고 튀어 오른다." },
    { slug: "ease-out", diff: "이즈 아웃은 한 번에 부드럽게 멈춘다. 바운스는 멈추기 전에 몇 번 튀어 오른다 — 'ease-out-bounce'처럼 이름이 붙어 같은 종류로 착각하기 쉽다." },
    { slug: "overscroll-bounce", diff: "오버스크롤 바운스는 스크롤 끝을 넘겨 당겼을 때 튕겨 돌아오는 스크롤 반응이고, 바운스는 목표에 닿아 튀는 속도 곡선이다 — 이름만 같다." },
    { slug: "shake", diff: "흔들기는 제자리에서 좌우로 떠는 움직임(오류 알림 등)이고, 바운스는 위아래로 튀며 멈추는 곡선이다." },
    { slug: "squash-and-stretch", diff: "스쿼시 앤 스트레치는 모양(가로·세로 비율)이 찌그러지고 늘어나는 원칙이고, 바운스는 시간에 따른 빠르기 곡선이다. 튀는 공에 함께 쓰면 바닥에 닿을 때 납작해진다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "장바구니 담기 버튼을 누르면 장바구니 아이콘이 바운스로 작게 튀게 해 줘. 위로 6px 올라갔다 떨어져 두 번 튀고 멈춤, 전체 500ms, transform만. 움직임 줄이기 설정이면 튀지 않고 숫자 배지만 바뀌게.",
    en: "When 'Add to cart' is pressed, make the cart icon do a small bounce: rise 6px, drop and bounce twice before settling, 500ms total, transform only. Under prefers-reduced-motion skip the bounce and just update the count badge.",
    wrong: [
      { text: "탄력 있게 움직이게", slug: "spring", why: "목표를 지나쳤다 돌아오는 스프링이 나온다. 바닥에 닿아 통통 튀면 '바운스'라고 말한다." },
      { text: "아이콘이 흔들리게", slug: "shake", why: "좌우로 떠는 '흔들기(shake)'가 나온다. 오류 표시에 쓰는 다른 효과다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS·WAAPI: linear() 이징에 튀는 곡선의 점을 넣는다(값은 0~1 안에서 1에 닿았다 내려왔다를 되풀이).",
      "@keyframes로 바닥에 닿는 시점(transform: translateY(0))과 튀어 오른 높이를 직접 적어도 된다.",
    ],
    aria: [
      "ARIA는 필요 없다. 반복되는 출렁임은 어지럼을 줄 수 있어 prefers-reduced-motion에서 끈다(WCAG 2.3.3).",
      "5초 넘게 계속 튀면 멈춤 수단이 필요하다(WCAG 2.2.2).",
    ],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — SF Symbols (Animations: Bounce)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
    { title: "Shopify Polaris — motion tokens (source)", url: "https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/themes/base/motion.ts" },
    { title: "MDN — linear() easing function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/linear" },
    { title: "Easing Functions Cheat Sheet (easeOutBounce)", url: "https://easings.net/" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  ],
};

export default term;
