import type { Term } from "../schema";

const term: Term = {
  slug: "ease-in-out",
  nameKo: "이즈 인 아웃",
  nameEn: "Ease in out",
  category: "motion",
  subcategory: "easing",
  aliases: ["이즈인아웃", "이즈 인아웃", "ease in out", "ease-in-out", "easeInOut", "양 끝 천천히", "천천히 출발해 천천히 멈춤", "cubic-bezier(0.42, 0, 0.58, 1)", "슬로우 인 슬로우 아웃", "slow in and slow out", "slow in slow out"],
  tagline: "천천히 출발해 가운데서 빠르고 끝에서 다시 천천히",
  summary:
    "천천히 출발해 가운데서 가장 빨라지고 끝에서 다시 천천히 멈추는 속도 곡선(이징). CSS 키워드 ease-in-out은 cubic-bezier(0.42, 0, 0.58, 1)이다(W3C 명세·MDN). MDN은 처음에는 ease-in처럼, 끝에서는 ease-out처럼 움직인다고 설명한다. CSS의 ease(cubic-bezier(0.25, 0.1, 0.25, 1))도 모양이 비슷하지만 MDN에 따르면 ease는 처음에 더 가파르게 빨라진다.",
  usage: [
    "애틀래시안은 모달 크기를 키우거나 요소 자리를 옮길 때 'Ease-in-out bold'(cubic-bezier(0.4, 0, 0, 1))를 쓴다 — 키워드 값과 다른 애틀래시안 자체 곡선이다.",
    "web.dev(Paul Lewis)는 이즈 아웃만 쓸 때보다 극적인 느낌을 줄 수 있지만 처음이 굼떠 너무 길게 쓰지 말라며 \"Something in the range of 300-500ms is typically suitable\"라고 적는다. 같은 글 요약에는 짧게 할 수 없으면 ease-in·ease-in-out을 피하라고 했다.",
    "닐슨 노먼 그룹: ease-in과 ease-in-out은 화면을 떠나는 요소에 쓰기도 하지만, 처음 움직임이 늦게 시작되면 반응이 느리게 느껴질 수 있다. 가장 자주 쓸 곡선으로는 ease-out을 권한다.",
    "디즈니 애니메이션 12원칙의 '슬로우 인 슬로우 아웃'이 같은 생각이다 — IxDF: 차는 천천히 출발해 빨라지고 멈출 때는 그 반대이며, 이징 인·아웃이 없으면 애니메이션이 로봇 같다. 스매싱 매거진: 움직임의 처음과 끝에 그림을 더 많이, 가운데에 더 적게 넣는다.",
  ],
  confusables: [
    { slug: "motion-path", diff: "모션 경로는 공간에서 지나가는 길의 모양(직선·호)이고, 이즈 인 아웃은 그 길을 가는 시간에 따른 빠르기다. 둘은 함께 쓴다." },
    { slug: "ease-in", diff: "이즈 인은 천천히 출발해 빨라진 채 끝난다(끝이 툭 멈춤). 이즈 인 아웃은 끝에서도 다시 느려져 부드럽게 멈춘다." },
    { slug: "ease-out", diff: "이즈 아웃은 빠르게 출발해 천천히 멈춘다(첫 순간이 빠름). 이즈 인 아웃은 출발도 천천히라 첫 반응이 늦게 보일 수 있다." },
    { slug: "animation-principles", diff: "디즈니 애니메이션 12원칙의 6번 '슬로우 인 슬로우 아웃'이 이즈 인 아웃과 같은 생각이다(천천히 출발해 천천히 멈춤). 12원칙은 그 밖에 모양·순서·주의까지 다룬다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "선택한 카드가 목록 안에서 맨 위 자리로 옮겨 가게 해 줘. transform으로 자리 이동 300ms, 이징은 ease-in-out(천천히 출발, 가운데 빠르게, 천천히 멈춤). 움직임 줄이기 설정이면 이동 없이 바로 자리를 바꿔 줘.",
    en: "Move the selected card to the top of the list: animate its position with transform over 300ms using ease-in-out (slow start, fast middle, slow stop). With prefers-reduced-motion, swap the position instantly without movement.",
    wrong: [
      { text: "버튼 누를 때 반응도 ease-in-out으로", slug: "ease-out", why: "출발이 느려 누른 순간 반응이 굼떠 보일 수 있다. 바로 반응해야 하는 움직임은 ease-out(빠르게 출발)을 말한다." },
      { text: "천천히 시작하게", slug: "ease-in", why: "끝까지 빨라지다 툭 멈추는 ease-in이 나올 수 있다. 끝도 부드럽게 멈추려면 'ease-in-out'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: ease-in-out 또는 cubic-bezier(0.42, 0, 0.58, 1).",
      "자바스크립트: element.animate(frames, { duration: 300, easing: \"ease-in-out\" }).",
    ],
    aria: ["곡선 자체에는 ARIA가 없다. 닐슨 노먼 그룹은 기기·브라우저에서 '움직임 줄이기'를 켠 사용자에게는 애니메이션을 없애 그 설정을 존중하라고 한다(prefers-reduced-motion)."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 곡선·속도를 고르면 바로 한 번 재생하고, '다시 재생' 버튼으로 되풀이한다."],
  },
  sources: [
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "W3C — CSS Easing Functions Level 1", url: "https://www.w3.org/TR/css-easing-1/" },
    { title: "Nielsen Norman Group — Executing UX Animations: Duration and Motion Characteristics", url: "https://www.nngroup.com/articles/animation-duration/" },
    { title: "web.dev — The basics of easing", url: "https://web.dev/articles/the-basics-of-easing" },
    { title: "Atlassian Design — Motion", url: "https://atlassian.design/foundations/motion" },
    { title: "Fluent 2 — Motion", url: "https://fluent2.microsoft.design/motion" },
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
  ],
};

export default term;
