import type { Term } from "../schema";

const term: Term = {
  slug: "secondary-action",
  nameKo: "보조 동작",
  nameEn: "Secondary action",
  category: "motion",
  subcategory: "principles",
  aliases: ["보조동작", "세컨더리 액션", "곁들이는 움직임", "secondary action", "secondary motion", "supporting motion"],
  tagline: "주 동작을 받쳐 주되 눈을 빼앗지 않는 덧붙인 움직임",
  summary:
    "주된 움직임에 곁들여 그것을 받쳐 주거나 강조하는 움직임(디즈니 12원칙의 8번). IxDF: 보조 동작은 장면의 주 동작을 받쳐 주거나 강조하는 데 쓰며, UI에서는 사용자의 감정을 이끌어 내는 데 쓸 수 있다 — 오래 걸리는 긴 폼을 제출하면 제출 버튼에 축하 애니메이션(예: 색종이)을 곁들인다. 스매싱 매거진(Rachel Hinman): 다람쥐가 뛸 때 다리가 주 동작, 꼬리의 출렁임이 보조 동작이다. 보조 동작은 주 동작에서 주의를 빼앗지 않고 그것을 강조해야 한다.",
  usage: [
    "스매싱 매거진의 예: 아이폰 메일에서 링크를 누르면 브라우저 창이 앞으로 휙 나오고(주 동작) 메일 앱이 뒤로 물러난다(보조 동작). 둘은 동시에 일어나지만 보조 동작이 주 동작을 받쳐 준다.",
    "보조 동작은 주 동작보다 작고 짧게, 같은 때 또는 조금 뒤에 둔다. 빼도 뜻이 그대로 전해져야 한다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "microinteraction", diff: "마이크로인터랙션은 하나의 계기와 거기 맞춘 작은 피드백 한 쌍(닐슨 노먼 그룹)이고, 보조 동작은 어떤 주 동작에 곁들인 움직임이다. 버튼의 체크 표시가 마이크로인터랙션의 피드백이라면, 그 둘레로 퍼지는 반짝임이 보조 동작이다 — 이 사전의 설명." },
    { slug: "staging", diff: "스테이징은 무엇이 주인공인지 분명히 하는 원칙이고, 보조 동작은 주인공을 받쳐 주는 움직임이다. 보조 동작이 더 눈에 띄면 스테이징이 무너진다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "회원가입 폼을 끝까지 내면 '가입하기' 버튼이 체크 표시로 바뀌고(주 동작), 그 둘레로 작은 점 여섯 개가 400ms 동안 퍼졌다 사라지게 해 줘(보조 동작 — 체크보다 작고 짧게). 완료 문구는 따로 화면 낭독기에 알리고, 움직임 줄이기면 점은 빼 줘.",
    en: "When the sign-up form is submitted, turn the 'Sign up' button into a check mark (primary action) and burst six small dots around it that fade out over 400ms (secondary action — smaller and shorter than the check). Announce the success text separately for screen readers, and drop the dots under reduced motion.",
    wrong: [
      { text: "가입 완료 때 화면 가득 색종이 터뜨려 줘", why: "주 동작(완료 표시)보다 커서 오히려 주의를 빼앗는다. 스매싱 매거진은 보조 동작이 주 동작을 강조해야지 주의를 빼앗으면 안 된다고 한다." },
      { text: "버튼 누르면 반응 애니메이션", slug: "microinteraction", why: "누름에 대한 피드백 하나(마이크로인터랙션)만 만들어질 수 있다. 그 피드백에 곁들일 움직임이면 '보조 동작'이라고 따로 말한다." },
    ],
  },
  anatomy: {
    markup: ["주 동작과 같은 버튼 안에 aria-hidden 꾸밈 요소(점·반짝임)를 두고 opacity·transform으로 짧게 퍼뜨린다 — 이 사전의 설명."],
    aria: ["보조 동작은 꾸밈이라 aria-hidden으로 낭독에서 빼고, 결과(예: '가입했어요')는 글로 알린다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 보조 동작이 끝나기를 기다리지 않고 다음 조작을 할 수 있게 한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
  ],
};

export default term;
