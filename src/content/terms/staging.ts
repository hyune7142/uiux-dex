import type { Term } from "../schema";

const term: Term = {
  slug: "staging",
  nameKo: "스테이징",
  nameEn: "Staging",
  category: "motion",
  subcategory: "principles",
  aliases: ["무대 연출", "시선 연출", "주인공 하나만 움직이기", "staging", "staging principle", "motion staging"],
  tagline: "중요한 것 하나에 눈이 가게 움직임을 연출",
  summary:
    "장면에서 무엇이 중요한지 분명히 보이게 움직임을 연출하는 애니메이션 원칙(디즈니 12원칙의 3번). IxDF: 보는 사람의 눈을 이끌어 장면에서 중요한 것에 주의를 끄는 움직임이다. 요소들이 모두 주의를 다투면 사용자가 아마 헷갈릴 것이므로, 애니메이션으로 어디에 집중할지 보여 주고 덜 중요한 것의 움직임은 최소로 줄인다. 스매싱 매거진(Rachel Hinman): 좋은 스테이징은 애니메이션의 중심 생각을 완전히 분명하게 하며, 모바일 UX에서는 화면 사이 전환과 상호작용을 생각할 때 가장 관련이 깊다(\"most relevant\") — 빛·색·구성·움직임을 함께 써 사용자의 눈이 꼭 가야 할 곳으로 가게 한다.",
  usage: [
    "스매싱 매거진의 예: 아이패드용 키노트는 지금 작업 중인 파일이 앱의 파일 구조 어디에 있는지 보이게 해, 사용자가 발 디딘 곳을 느끼게(grounded) 한다. 스테이징이 약한 화면은 따로 노는 느낌이 든다.",
    "실무에서는 한 장면에 크게 움직이는 것을 하나로 두고, 나머지는 페이드처럼 조용한 움직임으로 낮추거나 멈춘다. 새로 생긴 것·바뀐 것이 그 하나가 되기 쉽다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "choreography", diff: "안무는 여러 요소가 무엇부터·어떤 순서로 움직일지 짜는 일이고, 스테이징은 한 장면에서 무엇에 눈이 가야 하는지를 분명히 하는 원칙이다. 안무가 순서를 정하고, 스테이징은 그중 주인공을 정한다 — 이 사전의 설명." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 크기·색·위치로 멈춰 있는 화면의 중요도를 나누는 것이고, 스테이징은 움직임으로 지금 볼 곳을 정한다 — 이 사전의 설명. 스매싱 매거진은 스테이징이 빛·색·구성·움직임을 함께 쓴다고 한다." },
    { slug: "secondary-action", diff: "보조 동작은 주 동작을 받쳐 주는 덧붙인 움직임이고, 스테이징은 무엇이 주 동작인지 분명히 하는 원칙이다. 보조 동작이 주의를 빼앗으면 스테이징이 무너진다 — 이 사전의 설명. 스매싱 매거진: 보조 동작은 주 동작에서 주의를 빼앗지 말고 그것을 강조해야 한다." },
  ],
  prompts: {
    ko: "대시보드에 새 알림이 오면 알림 카드 하나만 위에서 300ms 미끄러져 들어오고 테두리를 한 번 강조해 줘. 나머지 카드·차트는 움직이지 말고 그대로 둬(스테이징 — 주인공 하나만). 움직임 줄이기면 미끄러짐 없이 강조만.",
    en: "When a new alert arrives on the dashboard, slide only the alert card in from the top over 300ms and highlight its border once. Keep every other card and chart still (staging: one hero at a time). Under reduced motion, skip the slide and keep the highlight.",
    wrong: [
      { text: "대시보드 카드들이 다 같이 움직이며 들어오게", slug: "choreography", why: "요소가 모두 주의를 다투면 사용자가 헷갈릴 수 있다(IxDF). 순서를 짜는 안무와, 볼 곳 하나를 정하는 스테이징을 함께 말한다." },
      { text: "새 알림을 눈에 띄게", slug: "pulse", why: "되풀이되는 펄스가 나와 계속 주의를 끌 수 있다. 한 번 등장해 눈이 가게 하는 것이면 '스테이징 — 그것만 움직이고 나머지는 그대로'라고 말한다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: ["주인공 요소에만 등장 애니메이션을 걸고 나머지는 transition 없이 두거나 opacity만 바꾼다 — 이 사전의 설명."],
    aria: ["눈에 보이는 연출만으로는 화면 낭독기 사용자에게 '새 알림'이 전해지지 않는다. 새로 생긴 내용은 aria-live 영역이나 알림 역할로도 알린다 — 이 사전의 설명."],
    keyboard: ["초점은 연출 때문에 옮기지 않는다. 사용자가 그 내용으로 가야 하면 버튼·링크로 이어 준다 — 이 사전의 설명."],
  },
  sources: [
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
  ],
};

export default term;
