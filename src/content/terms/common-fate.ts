import type { Term } from "../schema";

const term: Term = {
  slug: "common-fate",
  nameKo: "공동 운명",
  nameEn: "Law of common fate",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["공동 운명", "공동 운명의 법칙", "공통 운명", "common fate", "law of common fate", "common fate principle", "함께 움직이면 한 묶음"],
  tagline: "같이 움직이는 것끼리 한 묶음으로 보인다",
  summary:
    "함께 움직이는 요소들이 한 묶음으로, 가만있거나 다르게 움직이는 요소와는 다른 것으로 보이는 원리. NN/g는 '함께 맞춰 움직이는 것은 같은 무리에 속하고, 가만있거나 다르게 움직이는 다른 요소와 다르다고 지각된다', IxDF는 새 떼처럼 움직임을 나누는 물체를 한 무리로 본다고 설명한다. 실제로 움직이지 않아도 화살표·회전 각도 같은 단서로 움직임을 암시하면 묶여 보인다(IxDF — The Decision Lab은 같은 방향으로 나는 기러기 떼 그림을 든다).",
  usage: [
    "펼쳐지는 메뉴와 패럴랙스 스크롤, 메뉴 항목마다 같은 호버 효과(The Decision Lab), 같은 방향·패턴으로 나타나고 사라지는 목록 항목(IxDF — 차례로 흘러나오는 목록 애니메이션)처럼 함께 움직이는 것이 같은 무리라는 신호가 된다.",
    "같은 목적의 요소에 같은 움직임을 준다 — 같은 분류의 카드가 함께 밀려 들어오게(IxDF). 이 사전의 설명: 거꾸로, 관련 없는 것까지 같은 움직임으로 묶으면 관계를 잘못 알린다.",
    "움직임으로 묶음을 보일 때도 움직임 줄이기 설정을 따르고, 저절로 5초 넘게 움직이면 멈출 수단을 둔다(WCAG 2.2.2). 움직이지 않고 화살표 같은 단서로 같은 무리를 보일 수도 있다(IxDF).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 공동 운명은 그중 '같이 움직임'으로 묶는 하나다." },
    { slug: "similarity", diff: "유사성은 멈춰 있어도 색·모양·크기가 닮은 것끼리 묶는 원리이고, 공동 운명은 같이 움직이는 것끼리 묶는 원리다(Laws of UX·NN/g는 움직임도 유사성의 한 신호로 든다)." },
    { slug: "stagger", diff: "스태거는 여러 요소를 시차를 두고 차례로 움직이는 모션 기법이고, 공동 운명은 같은 방향·패턴으로 움직이는 것들이 한 무리로 보이는 지각 원리다 — IxDF는 차례로 흘러나오는 목록을 공동 운명의 예로 든다." },
  ],
  prompts: {
    ko: "알림 목록에서 고른 항목을 지울 때 공동 운명을 적용해 줘. 고른 항목들만 같은 방향(왼쪽)으로 함께 200ms 동안 밀려 나가게 하고, 남는 항목은 움직이지 마. 움직임 줄이기 설정이면 움직임 없이 바로 사라지게 해 줘.",
    en: "Apply the law of common fate when deleting selected notifications: only the selected rows slide out together to the left over 200ms while the remaining rows stay still. With prefers-reduced-motion, remove them instantly without movement.",
    wrong: [
      { text: "화면의 모든 요소에 같은 등장 애니메이션을 줘", why: "이 사전의 설명: 관련 없는 것까지 같이 움직이면 한 무리처럼 보인다." },
      { text: "목록을 스태거로 나오게 해 줘", slug: "stagger", why: "시차 등장 기법이 나온다. 묶음을 보이려면 무엇이 같이 움직이고 무엇이 가만있을지를 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 같은 무리에 같은 transform·지속 시간·이징을 준 움직임(CSS transition, WAAPI)으로 나타난다.",
      "@media (prefers-reduced-motion: reduce)에서는 움직임을 줄이거나 없앤다.",
    ],
    aria: [
      "움직임은 화면 낭독기에 전해지지 않는다 — 무엇이 바뀌었는지는 글(role=\"status\")로 알린다.",
      "저절로 5초 넘게 움직이면 멈춤·숨김 수단을 둔다(WCAG 2.2.2).",
    ],
    keyboard: ["계속 움직이는 화면이면 멈춤 버튼에 키보드로 닿게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Common Fate: Gestalt Principle for User Interface Design (Video)", url: "https://www.nngroup.com/videos/common-fate-gestalt/" },
    { title: "Interaction Design Foundation — What is the Law of Common Fate?", url: "https://ixdf.org/literature/topics/law-of-common-fate" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "W3C — Understanding SC 2.2.2: Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
  ],
};

export default term;
