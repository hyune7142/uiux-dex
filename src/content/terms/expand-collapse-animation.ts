import type { Term } from "../schema";

const term: Term = {
  slug: "expand-collapse-animation",
  nameKo: "펼침·접힘 애니메이션",
  nameEn: "Expand / collapse animation",
  category: "motion",
  subcategory: "transition",
  aliases: ["펼침 애니메이션", "접힘 애니메이션", "높이 애니메이션", "열고 닫기 움직임", "expand animation", "collapse animation", "height auto animation", "interpolate-size", "animateContentSize"],
  tagline: "내용이 펼쳐지고 접힐 때 높이가 부드럽게 바뀜",
  summary:
    "아코디언·펼쳐 보기처럼 내용이 열리고 닫힐 때 크기가 부드럽게 바뀌는 움직임. 크롬 개발자 블로그: 'height: auto로 애니메이션하는 기능'은 오래 요청된 CSS 기능이었고, interpolate-size 속성이나 calc-size() 함수로 길이와 auto 같은 고유 크기 낱말 사이를 부드럽게 오갈 수 있다. 안드로이드 컴포즈: 컴포저블 크기가 바뀔 때는 animateContentSize()를 쓴다. 카본은 펼침 크기별로 시간 토큰을 둔다(작은 펼침 moderate-01, 펼침 moderate-02, 큰 펼침 slow-01).",
  usage: [
    "아코디언·디스클로저·'더 보기'처럼 내용이 늘고 줄 때, 어디가 열렸는지 눈으로 따라가게.",
    "웹: :root { interpolate-size: allow-keywords } 뒤 height: auto로 transition — 아직 지원이 제한적이다(MDN, 2026-11-27). 안 되면 grid-template-rows 0fr↔1fr 같은 방법을 쓴다(이 사전의 설명).",
    "펼침이 클수록 시간을 조금 길게(카본 토큰).",
    "움직임 줄이기 설정에서는 크기 변화 없이 바로 열고 닫는다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "accordion", diff: "아코디언은 제목을 눌러 구역을 펼치는 컴포넌트이고, 펼침·접힘 애니메이션은 그때 높이가 바뀌는 움직임이다." },
    { slug: "disclosure", diff: "디스클로저는 버튼 하나로 내용 하나를 펼치는 부품이고, 펼침·접힘 애니메이션은 그 열고 닫는 움직임이다." },
    { slug: "duration", diff: "지속 시간은 움직임이 걸리는 시간이고, 카본은 펼침 크기에 따라 다른 지속 시간 토큰을 고르게 한다." },
  ],
  prompts: {
    ko: "FAQ 아코디언이 열리고 닫힐 때 높이를 0.25초 감속 곡선으로 부드럽게 바꿔 줘. interpolate-size: allow-keywords로 height: auto에 transition을 주고, 지원하지 않으면 grid-template-rows 0fr↔1fr로. 움직임 줄이기면 바로 열고 닫아 줘.",
    en: "Animate the FAQ accordion's height over 0.25s with an ease-out curve when opening and closing. Use interpolate-size: allow-keywords with a height: auto transition, falling back to grid-template-rows 0fr↔1fr. Under reduced motion, open and close instantly.",
    wrong: [
      { text: "아코디언 만들어 줘", slug: "accordion", why: "부품 구조가 나오고 움직임은 빠지거나 max-height 꼼수로 끝이 어색할 수 있다. 움직임이 필요하면 '펼침·접힘 애니메이션(height: auto 전환)'을 함께 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS: interpolate-size: allow-keywords 또는 height: calc-size(auto, size)에 transition(크롬 개발자 블로그). 컴포즈: Modifier.animateContentSize()."],
    aria: ["열림 상태는 움직임과 따로 aria-expanded로 알린다. 애니메이션 중에도 내용은 같은 DOM에 있다(이 사전의 설명)."],
    keyboard: ["Enter·Space로 열고 닫는다. 움직임이 끝나기 전에 다시 눌러도 반대 방향으로 이어지게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Chrome for Developers — Animate to height: auto; (and other intrinsic sizing keywords) in CSS", url: "https://developer.chrome.com/docs/css-ui/animate-to-height-auto" },
    { title: "MDN — interpolate-size", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/interpolate-size" },
    { title: "Android Developers — Compose animation quick guide (animateContentSize)", url: "https://developer.android.com/develop/ui/compose/animation/quick-guide" },
    { title: "Carbon Design System — Motion overview (Duration)", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
    { title: "Fluent UI — Motion components (Collapse, Preview)", url: "https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-motion-components-preview/library/README.md" },
  ],
};

export default term;
