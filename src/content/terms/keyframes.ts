import type { Term } from "../schema";

const term: Term = {
  slug: "keyframes",
  nameKo: "키프레임",
  nameEn: "Keyframes",
  category: "motion",
  subcategory: "principles",
  aliases: ["키 프레임", "중간 지점", "@keyframes", "keyframe", "keyframes", "waypoints", "from to", "포즈 투 포즈", "pose to pose", "pose-to-pose"],
  tagline: "'이 시각엔 이 모습'을 정해 두는 움직임의 지점",
  summary:
    "움직임의 특정 시각에 '이때는 이 모습'이라고 정해 두는 지점. web.dev는 대부분의 애니메이션 도구에서 타임라인의 시각에 상태를 지정하는 방법이라고 설명한다. CSS에서는 @keyframes 규칙에 0%(from)부터 100%(to)까지 비율로 적고, 그 사이에 원하는 만큼 지점을 더할 수 있다. 지점과 지점 사이의 값은 브라우저가 채운다(보간). MDN에 따르면 @keyframes는 전환(transition)보다 중간 단계를 더 세밀하게 다룰 수 있다.",
  usage: [
    "두 상태 사이를 오가기만 하면 전환(transition)으로 충분하다. 전환은 호버·초점·클래스 바뀜 같은 상태 변화가 있어야 시작한다(web.dev). 이 사전의 설명: 중간 지점이 필요하거나 되풀이·방향을 정해야 하면 @keyframes 애니메이션을 쓴다(되풀이 animation-iteration-count, 방향 animation-direction — MDN).",
    "0%·100%를 빼면 요소의 원래 스타일이 처음·끝이 된다. 모든 지점에 같은 속성을 다 적지 않아도 되며, 빠진 속성은 가능하면 보간하고 안 되면 그 속성은 애니메이션에서 빠진다(MDN).",
    "이징은 지점 사이를 어떻게 지날지 정한다(animation-timing-function, MDN). 스텝 이징의 칸 수도 구간마다 적용된다.",
    "같은 이름의 @keyframes가 여럿이면 마지막 것만 쓰인다(MDN).",
    "디즈니 애니메이션 12원칙의 '포즈 투 포즈'가 이 방식이다 — 스매싱 매거진: 중요한 그림(키프레임)을 먼저 정하고 그 사이 그림(인비트윈)으로 움직임을 채우며, 모바일 경험의 애니메이션·전환 대부분이 이 방식을 쓴다. IxDF: UI에서는 컴포넌트 상태를 만들 때처럼 대개 포즈 투 포즈를 쓴다. 모든 그림을 처음부터 차례로 그리는 반대 방식은 '스트레이트 어헤드'다.",
  ],
  confusables: [
    { slug: "interpolation", diff: "키프레임은 사람이 정하는 지점(처음·중간·끝 모습)이고, 보간은 그 지점들 사이의 값을 브라우저가 계산해 채우는 일이다." },
  ],
  prompts: {
    ko: "알림 점이 살짝 커졌다 돌아오게 @keyframes로 만들어 줘. 0%·100%는 scale(1), 50%는 scale(1.4)와 opacity 0.4, 1초, 2번만 되풀이. 움직임 줄이기 설정이면 애니메이션 없이 점만 보여 줘.",
    en: "Create a @keyframes animation for the notification dot: scale(1) at 0% and 100%, scale(1.4) with opacity 0.4 at 50%, 1s, repeated twice. With prefers-reduced-motion, show the dot without animation.",
    wrong: [
      { text: "처음이랑 끝만 줄 테니 사이는 알아서", slug: "interpolation", why: "사이를 채우는 것은 보간이라 두 지점만으로도 움직이지만, 가운데 모습을 따로 원하면 50% 같은 중간 키프레임을 말해야 한다." },
      { text: "호버하면 색이 바뀌게 애니메이션 넣어 줘", why: "두 상태를 오가는 것은 transition으로 충분하다. 키프레임을 쓸지, 전환을 쓸지 함께 말하면 결과가 정해진다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: @keyframes pop { from { transform: scale(1) } 50% { transform: scale(1.4) } to { transform: scale(1) } } .dot { animation: pop 1s 2 }.",
      "자바스크립트: element.animate([{ transform: \"scale(1)\" }, { offset: 0.5, transform: \"scale(1.4)\" }, { transform: \"scale(1)\" }], 1000).",
    ],
    aria: ["키프레임 자체에는 ARIA가 없다. 움직임 줄이기 설정이면 애니메이션을 빼거나 줄인다(prefers-reduced-motion) — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 키프레임 수(2·3·5개)를 고르면 길 아래 ◆로 지점을 보이고, 공이 그 지점들을 차례로 지난다(사이 지점에서는 위로 뜬다)."],
  },
  sources: [
    { title: "MDN — Using CSS animations", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using" },
    { title: "MDN — @keyframes", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes" },
    { title: "web.dev — Learn CSS: Animations", url: "https://web.dev/learn/css/animations" },
    { title: "web.dev — Learn CSS: Transitions", url: "https://web.dev/learn/css/transitions" },
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
  ],
};

export default term;
