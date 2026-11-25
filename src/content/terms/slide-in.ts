import type { Term } from "../schema";

const term: Term = {
  slug: "slide-in",
  nameKo: "슬라이드 인",
  nameEn: "Slide in / out",
  category: "motion",
  subcategory: "enter-exit",
  aliases: ["슬라이드인", "슬라이드 아웃", "밀려 들어오기", "옆에서 밀려 나오기", "slide in", "slide-in", "slide out", "slide-out", "slide-over animation"],
  tagline: "정한 방향의 바깥에서 밀려 들어오는 등장",
  summary:
    "요소가 정한 방향(왼쪽·오른쪽·위·아래)의 바깥에서 제자리로 밀려 들어오고(슬라이드 인), 닫을 때 들어온 쪽으로 밀려 나가는(슬라이드 아웃) 등장·퇴장 효과. 애틀래시안은 슬라이드를 '방향이 있는 등장·퇴장'(플래그가 밀려 들어옴, 드롭다운 열림)으로 설명하고, 닫힌 패널은 들어온 방향으로 나가게 하라고 한다. 닐슨 노먼 그룹은 한 방향에서 밀려 들어오는 애니메이션이 새 요소로 빨리 눈길을 끄는 데 효과적이지만, 하던 일을 방해하지 않아야 하면 자리 이동이 없는 더 은은한 애니메이션이 낫다고 설명한다. 아래에서 올라오는 슬라이드 업은 이 효과의 한 방향이다.",
  usage: [
    "드로어(옆), 플래그·알림(위·옆), 바텀시트(아래)처럼 화면 가장자리에 붙은 요소가 열리고 닫힐 때.",
    "애틀래시안: 투명도와 이동을 함께 쓰면(페이드 + 슬라이드) 공간 관계가 분명해진다. 한 전환에 속성은 한두 개만.",
    "닐슨 노먼 그룹: 메뉴 버튼을 누르면 메뉴 패널이 옆에서 밀려 나오는 것은 동작이 인식됐다는 흔한 피드백이다. 결제처럼 단계가 있는 흐름에서 옆으로 미는 전환은 앞·뒤로 가고 있음을 알려 준다.",
    "머티리얼 디자인 3: 내비게이션 드로어·바텀시트처럼 화면 경계를 넘나드는 요소는 미끄러져 들어오고 나간다.",
  ],
  confusables: [
    { slug: "slide-up", diff: "슬라이드 업은 아래에서 올라오는 한 방향이다. 슬라이드 인은 방향을 가리지 않는 일반 이름이다." },
    { slug: "drawer", diff: "드로어는 옆에서 열리는 패널(부품)이고, 슬라이드 인은 그 패널이 밀려 들어오는 움직임이다." },
  ],
  prompts: {
    ko: "알림 플래그가 화면 오른쪽 바깥에서 슬라이드 인으로 들어오게 해 줘. translateX(100%)→0과 opacity 0→1을 함께 250ms 감속 곡선, 닫을 때는 들어온 오른쪽으로 200ms 밀려 나가게. 움직임 줄이기 설정이면 이동 없이 투명도만.",
    en: "Slide the notification flag in from off-screen right: animate translateX(100%)→0 with opacity 0→1 over 250ms using a decelerating curve, and slide it back out to the right over 200ms on dismiss. Under prefers-reduced-motion fade only, without movement.",
    wrong: [
      { text: "알림이 나타나게 해 줘", slug: "fade-in", why: "제자리에서 나타나는 페이드 인이 나와 어디서 왔는지 보이지 않는다. 방향을 말하고 '슬라이드 인'이라고 한다." },
      { text: "아래에서 올라오는 창", slug: "bottom-sheet", why: "움직임이 아니라 바텀시트 부품이 통째로 만들어진다. 효과만이면 '아래에서 슬라이드 인(슬라이드 업)'." },
    ],
  },
  anatomy: {
    markup: [
      "transform: translateX()·translateY()만 움직인다(애틀래시안: width·height·top 같은 배치 속성은 피함).",
      "감싼 요소의 overflow: hidden이면 '영역 바깥에서' 들어오는 모양이 된다.",
    ],
    aria: ["효과 자체엔 ARIA가 없다. 이동이 크므로 움직임 줄이기 설정이면 이동을 빼고 투명도만(이 사전의 설명, WCAG 2.3.3)."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '들어오는 방향'을 고르면 바로 한 번 재생한다."],
  },
  sources: [
    { title: "Atlassian Design — Applying motion", url: "https://atlassian.design/foundations/motion/applying-motion" },
    { title: "Nielsen Norman Group — Animation for Attention and Comprehension", url: "https://www.nngroup.com/articles/animation-usability/" },
    { title: "Nielsen Norman Group — The Role of Animation and Motion in UX", url: "https://www.nngroup.com/articles/animation-purpose-ux/" },
    { title: "Material Design 3 — Transition patterns", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
  ],
};

export default term;
