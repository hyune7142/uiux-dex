import type { Term } from "../schema";

const term: Term = {
  slug: "affordance",
  nameKo: "어포던스",
  nameEn: "Affordance",
  category: "ux-principles",
  subcategory: "interaction",
  aliases: ["어포던스", "affordance", "affordances", "perceived affordance"],
  tagline: "사물과 사용자 사이에서 가능한 행동",
  summary:
    "사물과 사용자 사이의 관계에서 생기는 행동 가능성. 사물에 붙은 속성이 아니라 관계로 정해진다 — 손잡이에 손이 닿으면 문은 '열기'를 허용하지만, 손이 닿지 않는 걸음마 아이(toddler)에게는 그렇지 않다(IxDF). 같은 머그잔도 어른에게는 마실 수 있게 하지만 아기에게는 아니다(The Decision Lab). 심리학자 제임스 깁슨(James Gibson)이 만든 말이고, 도널드 노먼(Don Norman)이 1988년 『The Design of Everyday Things』로 디자인 분야에 들여오며 '사용자가 가능하다고 지각하는 행동'으로 뜻을 조금 바꿨다(IxDF·The Decision Lab).",
  table: {
    head: ["출처", "깁슨이 말을 만든 때로 든 것"],
    rows: [
      ["IxDF", "1977년 — 사용자의 신체 능력에 따른, 사물과의 모든 행동 가능성"],
      ["The Decision Lab", "20세기 중반 — 참고 문헌은 깁슨(1979) 『The Ecological Approach to Visual Perception』. 뿌리는 1930년대 쿠르트 레빈(Kurt Lewin)의 'Aufforderungscharakter'(유인가)까지 거슬러 간다"],
    ],
  },
  usage: [
    "어포던스와 시그니파이어(IxDF·NN/g): 어포던스는 가능한 상호작용이고, 시그니파이어는 그것을 알리는 지각할 수 있는 단서다 — 버튼은 누를 수 있고(어포던스), 바깥 그림자로 튀어나와 보이는 모양이 누를 수 있다고 알린다(시그니파이어). 노먼은 어포던스라는 말이 잘못 쓰이자 2013년판에서 시그니파이어를 따로 내세웠다(IxDF).",
    "IxDF가 정리한 갈래: 윌리엄 게이버(William Gaver, 1991)의 지각되는(perceptible)·숨은(hidden)·거짓(false) 어포던스 — 거짓 어포던스의 예는 링크가 아닌 밑줄 글자. 렉스 하트슨(Rex Hartson)은 물리·인지·감각·기능 어포던스를 더했다(IxDF 2001년, The Decision Lab 참고 문헌 2003년).",
    "어포던스는 있는 것만으로는 부족하고 알려야 한다(The Decision Lab) — 드롭다운 메뉴는 써 보고 나서야 쓰는 법을 안다. 알리는 단서가 없으면 사용자가 컨트롤을 쓰는 법을 몰라 착오를 낸다(NN/g).",
    "노먼과 깁슨의 정의가 달라 어포던스가 지각되어야 존재하는지 같은 논쟁이 지금도 있다(The Decision Lab).",
  ],
  confusables: [
    { slug: "signifier", diff: "어포던스는 사물과 사용자 사이에서 가능한 행동이고, 시그니파이어는 그 행동이 가능하다는 것을 알리는 지각할 수 있는 단서다. 둘은 따로 있을 수 있다 — 길에 칠한 횡단보도 줄무늬는 시그니파이어일 뿐 다른 곳으로 걷는 것을 막지 않는다(IxDF)." },
    { slug: "skeuomorphism", diff: "스큐어모피즘은 실제 사물을 흉내 내 화면에서 어포던스를 드러내는 디자인 방식이다(IxDF: 지각된 어포던스를 준다)." },
    { slug: "anticipation", diff: "예비 동작은 곧 일어날 움직임을 미리 보이는 애니메이션 원칙으로, 스매싱 매거진은 제스처 UI의 어포던스(어느 방향·빠르기로 움직일 수 있는지)를 주는 데 쓸 수 있다고 한다." },
  ],
  prompts: {
    ko: "목록의 각 줄이 왼쪽으로 밀면 삭제되는데 사용자가 그걸 몰라. 숨은 어포던스를 드러내게, 줄 오른쪽에 '삭제' 아이콘 버튼(이름 있음)을 두고 처음 볼 때 줄이 살짝 밀렸다 돌아오는 힌트를 한 번만 보여 줘. 움직임 줄이기 설정이면 힌트는 빼 줘.",
    en: "Rows in this list can be swiped left to delete, but users don't know it. Reveal the hidden affordance: add a labeled 'Delete' icon button at the right of each row, and show a one-time hint where the row nudges left and back. Skip the hint when reduced motion is on.",
    wrong: [
      { text: "버튼에 어포던스를 넣어 줘(그림자·색)", slug: "signifier", why: "그림자·색은 누를 수 있다고 알리는 단서, 곧 시그니파이어다. 누를 수 있다는 것 자체가 어포던스다(NN/g·IxDF)." },
      { text: "링크가 아닌 강조 글자에 밑줄을 쳐 줘", why: "IxDF가 거짓 어포던스의 예로 드는 바로 그 경우다. 강조는 굵게 등 다른 방법으로." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 개념이다. 누를 수 있는 것은 <button>·<a href>처럼 실제로 그 동작을 하는 요소로 만든다 — 겉모습만 버튼인 <div>는 키보드·화면 낭독기 사용자에게는 어포던스가 없다(이 사전의 설명)."],
    aria: ["밀기·길게 누르기처럼 숨은 동작은 같은 일을 하는 이름 있는 버튼이나 메뉴로도 제공한다."],
    keyboard: ["마우스로 할 수 있는 동작은 키보드로도 할 수 있어야 한다(W3C 접근성 원칙 — 조작 가능)."],
  },
  sources: [
    { title: "Interaction Design Foundation — Affordances", url: "https://ixdf.org/literature/topics/affordances" },
    { title: "The Decision Lab — Affordance", url: "https://thedecisionlab.com/reference-guide/psychology/affordance" },
    { title: "Nielsen Norman Group — Preventing User Errors: Avoiding Conscious Mistakes (Communicate Affordances)", url: "https://www.nngroup.com/articles/user-mistakes/" },
    { title: "W3C WAI — Accessibility Principles (Functionality is available from a keyboard)", url: "https://www.w3.org/WAI/fundamentals/accessibility-principles/" },
  ],
};

export default term;
