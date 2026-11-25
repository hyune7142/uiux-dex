import type { Term } from "../schema";

const term: Term = {
  slug: "serial-position-effect",
  nameKo: "계열 위치 효과",
  nameEn: "Serial position effect",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["계열 위치 효과", "serial position effect", "초두 효과", "primacy effect", "최신 효과", "recency effect"],
  tagline: "목록의 처음과 끝은 기억나고 가운데는 잊힌다",
  summary:
    "목록에서 처음과 끝 항목을 가장 잘 기억하고 가운데는 잘 잊는 경향(Laws of UX, The Decision Lab). 처음 쪽이 잘 기억되는 것을 초두 효과(primacy effect), 끝 쪽이 잘 기억되는 것을 최신 효과(recency effect)라 하고 둘이 합쳐 계열 위치 효과가 된다(IxDF, The Decision Lab). 이름은 독일 심리학자 에빙하우스(Hermann Ebbinghaus)가 붙였다 — The Decision Lab은 1885년 자기 자신을 대상으로 한 기억 실험에서라고 쓴다.",
  usage: [
    "왜 그런가(출처가 든 설명): 처음 항목은 되뇔 여유가 있어 장기 기억에 들어가기 쉽고, 끝 항목은 아직 작업 기억(단기 기억)에 남아 있다. 가운데는 어느 쪽에도 덜 남는다(IxDF, The Decision Lab).",
    "최신 효과는 사이에 다른 일을 끼우면 사라진다: 글랜저·쿠니츠(Glanzer & Cunitz, 1966)는 30초 방해 과제 뒤 초두 효과는 남고 최신 효과는 사라짐을 보였다(IxDF).",
    "화면에 적용(Laws of UX): 가장 덜 중요한 것을 목록 가운데에, 핵심 행동은 내비게이션 같은 요소의 맨 왼쪽·맨 오른쪽에 두면 더 잘 기억된다. 사용자가 기억해야 할 양 자체를 줄이는 것도 방법이다(The Decision Lab — 필터로 보는 개수 줄이기).",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "피크엔드 법칙은 한 경험을 가장 강렬한 순간과 마지막 순간으로 평가한다는 것이고, 계열 위치 효과는 늘어놓은 항목 중 처음과 끝이 잘 기억된다는 것이다. 둘 다 '끝'이 중요하지만 하나는 경험의 평가, 하나는 목록의 기억이다(Laws of UX는 서로 관련 개념으로 묶는다)." },
    { slug: "bottom-tab-bar", diff: "하단 탭 바는 앱 아래에 늘 보이는 몇 개의 이동 버튼이고, 계열 위치 효과는 그런 줄의 양 끝 항목이 더 잘 기억된다는 원리다. Laws of UX는 핵심 행동을 내비게이션의 맨 왼쪽·오른쪽에 두라고 쓴다." },
  ],
  prompts: {
    ko: "온보딩 마지막 요약 화면에 계열 위치 효과를 적용해 줘. 꼭 기억해야 할 두 가지 — '사진 백업은 와이파이에서만'과 '설정 > 알림에서 끌 수 있어요' — 를 목록 맨 처음과 맨 끝에 두고, 덜 중요한 세 가지는 가운데에 둬. 항목은 다섯 개를 넘기지 마.",
    en: "Apply the serial position effect to the final onboarding summary: put the two things users must remember — 'Photo backup runs on Wi-Fi only' and 'You can turn this off in Settings > Notifications' — first and last in the list, with the three less important points in the middle. Keep it to five items or fewer.",
    wrong: [
      { text: "중요한 안내를 목록 가운데에 넣어 줘", why: "가운데 항목이 가장 잘 잊힌다 — 중요한 것은 처음이나 끝에 둔다(Laws of UX)." },
      { text: "경험의 마지막 순간을 좋게 끝내 줘", slug: "peak-end-rule", why: "경험의 평가를 다루는 피크엔드 법칙이 나온다. 목록 항목의 기억이라면 계열 위치 효과다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 기억의 원리다. 화면에서는 목록·내비게이션·요약에서 중요한 항목을 처음과 끝에 두는 순서로 나타난다."],
    aria: ["보이는 순서와 읽는 순서(DOM)를 같게 둔다 — 화면 낭독기 사용자에게도 같은 처음과 끝이 되게(WCAG 1.3.2)."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Laws of UX — Serial Position Effect", url: "https://lawsofux.com/serial-position-effect/" },
    { title: "Interaction Design Foundation — What is Serial Position Effect?", url: "https://ixdf.org/literature/topics/serial-position-effect" },
    { title: "The Decision Lab — Serial Position Effect", url: "https://thedecisionlab.com/biases/serial-position-effect" },
  ],
};

export default term;
