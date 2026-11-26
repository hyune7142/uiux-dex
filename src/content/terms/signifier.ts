import type { Term } from "../schema";

const term: Term = {
  slug: "signifier",
  nameKo: "시그니파이어",
  nameEn: "Signifier",
  category: "ux-principles",
  subcategory: "interaction",
  aliases: ["시그니파이어", "signifier", "signifiers", "clickability signifier"],
  tagline: "무엇을 어디서 할 수 있는지 알리는 단서",
  summary:
    "어떤 행동이 가능한지(어포던스), 어디서 어떻게 하는지를 알리는 지각할 수 있는 단서 — 표시·소리·글·화살표·아이콘 같은 신호(IxDF). 도널드 노먼(Don Norman)이 『The Design of Everyday Things』 2013년판에서 디자인 분야에 들여왔다. 어포던스라는 말이 잘못 쓰이는 일이 많아, 신호(시그니파이어)와 실제 행동 가능성(어포던스)을 나누려 한 것이다(IxDF). 화면에서는 무엇을 누를 수 있는지 알리는 단서 — 파란 밑줄 글자, 테두리·입체감 있는 버튼 — 가 대표적이다(NN/g).",
  usage: [
    "NN/g 시선 추적 실험(71명, 사이트 9곳): 단서가 약한(정적인 글처럼 꾸민 링크, 고스트 버튼) 화면에서 찾을 것을 찾는 데 평균 22% 더 오래 걸렸고 시선 고정이 25% 더 많았다. 더 '몰입'한 것이 아니라 찾기 어려웠거나 확신이 없었다는 뜻이다.",
    "누를 수 있는 것은 누를 수 있어 보이게(NN/g): 링크는 본문 글과 확실히 다르게(파랑이 가장 안전), 누를 수 없는 글에는 파랑·밑줄을 쓰지 않는다. 버튼은 입체 효과를 빼더라도 둥근 사각형 모양은 남기고, 제목에 바탕색을 칠해 버튼처럼 보이게 하지 않는다. 아이콘은 알아보기 쉬운 표준 아이콘이 아니면 글 라벨을 붙인다.",
    "시그니파이어와 어포던스는 따로 있을 수 있다(IxDF): 어포던스에 단서가 없을 수도, 단서가 엉뚱하게 이끌 수도 있다 — 당겨야 열리는 문에 미는 모양의 납작한 손잡이.",
    "단서가 없으면 사용자는 컨트롤을 어떻게 쓰는지 몰라 착오를 낸다(NN/g) — 실수와 착오 항목 참고.",
  ],
  confusables: [
    { slug: "affordance", diff: "어포던스는 가능한 행동 자체이고, 시그니파이어는 그것을 알리는 단서다. IxDF: '어포던스는 가능한 상호작용, 시그니파이어는 어포던스를 알리는 설계 속성 — 둘 다 필요하다.'" },
    { slug: "link", diff: "링크는 다른 곳으로 가는 UI이고, 파란 글자·밑줄은 링크라는 것을 알리는 시그니파이어다. NN/g는 링크는 본문과 확실히 다르게, 누를 수 없는 글에는 링크 모양을 쓰지 말라고 한다." },
    { slug: "button", diff: "버튼은 동작을 실행하는 UI이고, 둥근 사각형 모양·테두리·입체감은 누를 수 있다고 알리는 시그니파이어다. 고스트 버튼처럼 단서를 약하게 하면 찾는 데 더 오래 걸린다(NN/g)." },
    { slug: "discoverability", diff: "발견 가능성은 기능이 얼마나 쉽게 눈에 띄는지의 품질이고, 시그니파이어는 그것을 이루는 단서 하나하나다. NN/g는 누를 수 있다는 단서를 모바일 내비게이션 발견 가능성에 영향을 주는 요인으로 든다." },
    { slug: "flat-design", diff: "플랫 디자인은 광택·입체 효과를 뺀 시각 스타일이다. NN/g는 그 가장 큰 사용성 문제로 누를 수 있는 요소의 시그니파이어가 사라지는 것을 들고, 은은한 그림자를 되살린 플랫 2.0을 대안으로 든다." },
  ],
  prompts: {
    ko: "카드 목록에서 누를 수 있는 것이 안 보인다는 의견이 있어. 카드 제목은 링크 색과 밑줄(마우스를 올리면 굵게)로, '예약하기'는 테두리 있는 채운 버튼으로 바꾸고, 누를 수 없는 소제목에서는 파란색을 빼 줘. 아이콘만 있는 버튼에는 글 라벨을 붙여 줘.",
    en: "Users say they can't tell what's clickable in the card list. Style card titles as links (link color, underline, bolder on hover), make 'Book' a filled button with a border, remove blue from non-clickable subheadings, and add text labels to icon-only buttons.",
    wrong: [
      { text: "깔끔하게 버튼을 다 고스트 버튼으로 바꿔 줘", why: "NN/g 실험에서 단서가 약한 화면(고스트 버튼 등)은 찾는 데 평균 22% 더 오래 걸렸다. 주요 버튼은 단서를 강하게 둔다." },
      { text: "버튼이 눌리게 어포던스를 더 줘", slug: "affordance", why: "이미 눌리는 버튼이라면 필요한 것은 누를 수 있다고 알리는 단서, 곧 시그니파이어다." },
    ],
  },
  anatomy: {
    markup: ["누를 수 있는 것은 <a href>·<button>으로 만들어 브라우저 기본 단서(링크 밑줄, 손 모양 포인터, 초점 윤곽)도 함께 얻는다."],
    aria: ["눈에 보이는 단서(아이콘 모양)는 화면 낭독기에 들리지 않으니, 아이콘 버튼에는 접근 가능한 이름(aria-label이나 숨은 글)을 단다."],
    keyboard: ["키보드 초점 윤곽도 지금 무엇을 누를 수 있는지 알리는 단서다 — 지우지 않는다(초점 표시 항목 참고)."],
  },
  sources: [
    { title: "Interaction Design Foundation — Signifiers", url: "https://ixdf.org/literature/topics/signifiers" },
    { title: "Nielsen Norman Group — Flat UI Elements Attract Less Attention and Cause Uncertainty", url: "https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/" },
    { title: "Nielsen Norman Group — Beyond Blue Links: Making Clickable Elements Recognizable", url: "https://www.nngroup.com/articles/clickable-elements/" },
    { title: "Nielsen Norman Group — Preventing User Errors: Avoiding Conscious Mistakes", url: "https://www.nngroup.com/articles/user-mistakes/" },
  ],
};

export default term;
