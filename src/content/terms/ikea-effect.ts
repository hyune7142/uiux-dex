import type { Term } from "../schema";

const term: Term = {
  slug: "ikea-effect",
  nameKo: "이케아 효과",
  nameEn: "IKEA effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["이케아 효과", "IKEA effect"],
  tagline: "직접 만든 것을 더 값지게 본다",
  summary:
    "일부라도 직접 만들거나 조립한 제품을 더 높이 평가하는 인지 편향(IxDF). 스웨덴 가구 회사 이케아에서 이름을 땄다. 노턴·모숑·애리얼리(Michael I. Norton, Daniel Mochon & Dan Ariely)가 이름 붙였다 — IxDF 본문은 2011년 연구(하버드 경영대학원)로 적고, 학술지 논문은 2012년 「The IKEA effect: When labor leads to love」(Journal of Consumer Psychology)다(IxDF 참고 문헌·The Decision Lab).",
  usage: [
    "원전 실험(The Decision Lab): 참가자들이 종이접기·레고·이케아 상자를 만들게 하자, 미리 조립된 것보다 자기가 만든 것을 더 높이 쳤다. 종이접기는 전문가 작품만큼 값지다고 여기기도 했다. 다만 상자를 끝내 못 만들거나 만든 레고를 부수면 효과가 사라졌다 — 끝까지 해내야 한다.",
    "UX에서(IxDF): 앱 화면 꾸미기, 프로필 만들기처럼 사용자를 만들기·꾸미기에 참여시키면 성취감과 애착이 생긴다. 수고는 적게, 기여한 느낌은 크게 — 편집할 수 있는 견본과 예시 데이터를 준다. 꾸밀 것이 너무 많거나 일이 너무 어려우면 오히려 만족이 떨어진다(The Decision Lab).",
    "위험(IxDF): 애착이 생기면 결함을 낮춰 보고, 만든 사람만큼 남도 좋아할 거라 넘겨짚고, 바뀌는 것에 저항한다 — 예: 사용자들이 공들여 꾸민 프로필이 2012년 페이스북 타임라인으로 바뀔 때의 반발.",
  ],
  confusables: [
    { slug: "endowment-effect", diff: "소유 효과는 가졌다는 것만으로 더 값지게 보는 것이고, 이케아 효과는 직접 만든 수고가 있어야 생긴다. The Decision Lab은 이케아 효과를 소유 효과의 한 갈래로 보면서도, 만든 것을 해체하게 하면 효과가 사라질 수 있다는 점을 든다." },
  ],
  prompts: {
    ko: "새 사용자가 첫 화면에서 이케아 효과를 느끼게 해 줘. 빈 대시보드 대신 예시 데이터가 든 편집 가능한 견본 3개를 보여 주고, 하나를 골라 이름과 색만 바꾸면 '내 대시보드'로 저장되게 해 줘. 꾸밀 항목은 처음엔 둘만 보여 주고 나머지는 '더 꾸미기'로 접어 줘.",
    en: "Let new users feel the IKEA effect on the first screen: instead of an empty dashboard, show three editable templates with sample data; picking one and changing just its name and color saves it as 'My dashboard'. Show only two customization options at first and fold the rest under 'More options'.",
    wrong: [
      { text: "처음부터 모든 걸 사용자가 직접 설정하게 해", why: "꾸밀 것이 너무 많거나 어려우면 끝까지 못 해 효과가 사라진다(The Decision Lab)." },
      { text: "이미 가진 거니까 더 아끼게 해 줘", slug: "endowment-effect", why: "가졌다는 느낌만으로 값지게 보는 소유 효과다. 이케아 효과는 직접 만든 수고가 있어야 한다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 현상이다. 화면에서는 꾸미기·만들기 기능(테마·배치 바꾸기, 견본에서 시작하기, 프로필 꾸미기)으로 나타난다."],
    aria: ["색·모양 고르기는 라디오 묶음처럼 이름이 읽히게 하고, 고른 결과를 글로도 알린다."],
    keyboard: ["끌어서 배치를 바꾸는 꾸미기에는 위로·아래로 버튼 같은 끌지 않는 대안을 둔다(WCAG 2.5.7)."],
  },
  sources: [
    { title: "Interaction Design Foundation — IKEA Effect", url: "https://ixdf.org/literature/topics/ikea-effect" },
    { title: "The Decision Lab — IKEA Effect", url: "https://thedecisionlab.com/biases/ikea-effect" },
    { title: "W3C — Understanding SC 2.5.7: Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
  ],
};

export default term;
