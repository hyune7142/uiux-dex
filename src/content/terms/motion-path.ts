import type { Term } from "../schema";

const term: Term = {
  slug: "motion-path",
  nameKo: "모션 경로",
  nameEn: "Motion path",
  category: "motion",
  subcategory: "transition",
  aliases: ["모션 패스", "움직임 경로", "이동 경로", "곡선 경로", "motion path", "movement path", "offset-path", "아크", "arc", "arcs", "arc motion"],
  tagline: "요소가 따라 움직일 길(직선·곡선)을 정함",
  summary:
    "요소가 처음 자리에서 끝 자리까지 지나가는 길. CSS 모션 경로 모듈은 아무 그래픽 요소나 작성자가 정한 길을 따라 움직이게 한다(MDN). W3C 명세는 transform만으로는 처음 자리에서 끝 자리까지 '직선으로' 옮기는 단순한 방식만 되던 것을, offset-path로 길을 정하고 offset-distance로 그 위 자리를 정해(필요하면 길 방향으로 돌려) 넓힌다고 설명한다. 닐슨 노먼 그룹은 화면에서 물체를 옮길 때 처음·끝 자리와 함께 움직임 길을 정하라며, 대각선 직선보다 호(arc) 경로가 더 자연스러워 보이는 경우가 많다고 적는다.",
  usage: [
    "장바구니로 날아가는 표시처럼 화면의 먼 두 점을 잇는 움직임 — 닐슨 노먼 그룹의 예(Seamless)는 호를 그리지만, 화면을 가로지르는 과장된 움직임이라 되풀이하면 거슬리기 쉽다고 함께 적는다.",
    "길의 모양(어디로 가나)과 이징(얼마나 빨리 가나)은 따로 정한다 — 같은 호 경로라도 이징이 다르면 빨라지고 느려지는 곳이 달라진다(이 사전의 설명).",
    "지원 상황: MDN의 offset-path 문서는 2022년 3월부터 여러 브라우저에서 쓸 수 있는 'Baseline Widely available'로 표시하되 일부 기능은 지원이 다를 수 있다고 적는다(2026-11-25 확인).",
    "디즈니 애니메이션 12원칙의 '아크'가 같은 생각이다 — IxDF: 실제 세상의 물체는 대부분 살짝 휜 길로 움직이므로 직선 대신 호를 애니메이션 경로로 쓴다. 스매싱 매거진: 기계(차·기차)는 직선으로, 생물(사람·동물)은 휜 길로 움직이는 경향이 있으니 무엇을 흉내 낼지에 따라 고른다.",
  ],
  confusables: [
    { slug: "ease-in-out", diff: "이즈 인 아웃은 시간에 따른 빠르기(이징)이고, 모션 경로는 공간에서 지나가는 길의 모양이다. 둘은 함께 쓴다 — 길은 offset-path, 빠르기는 animation-timing-function." },
  ],
  prompts: {
    ko: "'담기'를 누르면 작은 점이 버튼에서 오른쪽 위 장바구니 아이콘까지 위로 볼록한 호를 그리며 날아가게 해 줘. CSS offset-path: path()로 길을 정하고 offset-distance를 0%→100%로 500ms, ease-in-out. 움직임 줄이기 설정이면 날아가지 않고 장바구니 숫자만 바뀌게.",
    en: "When 'Add' is pressed, fly a small dot from the button to the cart icon at the top right along an upward arc: define the route with CSS offset-path: path() and animate offset-distance 0%→100% over 500ms, ease-in-out. Under prefers-reduced-motion skip the flight and only update the cart count.",
    wrong: [
      { text: "장바구니로 날아가게", why: "대각선 직선으로 옮기는 transform이 나오기 쉽다. 곡선으로 가려면 '호를 그리는 모션 경로(offset-path)'라고 말한다." },
      { text: "부드러운 곡선으로 움직이게", slug: "ease-in-out", why: "길이 아니라 빠르기 곡선(이징)만 바뀌어 여전히 직선으로 간다. 길의 모양은 '모션 경로'로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "offset-path: path('M 0 100 Q 120 0 240 100') — 길. offset-distance: 0% → 100%를 애니메이션 — 길 위 자리.",
      "offset-rotate로 길 위에서 요소를 돌리고, offset-anchor로 요소의 어느 점을 길에 맞출지 정한다(MDN·W3C).",
    ],
    aria: ["장식 움직임이면 ARIA는 필요 없다. 결과(담김·개수)는 글이나 role=\"status\"로 알린다(이 사전의 설명). 움직임 줄이기 설정을 존중한다(WCAG 2.3.3)."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 길(호·직선·S자)과 이징을 고르면 바로 한 번 재생한다."],
  },
  sources: [
    { title: "MDN — CSS motion path", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Motion_path" },
    { title: "MDN — offset-path", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/offset-path" },
    { title: "W3C — Motion Path Module Level 1", url: "https://www.w3.org/TR/motion-1/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
  ],
};

export default term;
