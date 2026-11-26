import type { Term } from "../schema";

const term: Term = {
  slug: "skeuomorphism",
  nameKo: "스큐어모피즘",
  nameEn: "Skeuomorphism",
  category: "style",
  subcategory: "visual-style",
  aliases: ["스큐어모피즘", "스큐어모픽", "실물 흉내", "skeuomorphism", "skeuomorphic", "skeuomorphic design"],
  tagline: "실제 사물을 흉내 내 쓰는 법을 알려 준다",
  summary:
    "화면 속 요소를 실제 사물처럼 보이게(또는 다루게) 만들어 익숙함으로 쓰는 법을 알려 주는 디자인. NN/g는 '새 인터페이스에 익숙함을 주려고 현실 세계의 요소를 디지털 인터페이스에 넣는 디자인 방식'이라 하고, IxDF는 '생김새나 다루는 방법이 현실의 짝을 흉내 내는 인터페이스 요소'라며 파일을 버리는 휴지통 아이콘을 예로 든다. IxDF는 이것을 어포던스와 연결한다 — 디지털 화면에서 어포던스를 나타내는 방법이라는 것. NN/g는 2000년대 초 실제 질감·그림자·그라디언트를 지나치게 쓴 시각 유행으로도 이 말을 쓴다.",
  usage: [
    "낯선 조작을 익숙한 물건에 기대 알려 줄 때 — 휴지통·폴더·문서 아이콘(NN/g), 바퀴·철망이 있는 장바구니, 바늘이 있는 스마트워치 시계판(IxDF).",
    "NN/g는 사용자가 이북 리더에 익숙해지자 아마존이 킨들 파이어의 3D 나무 책장을 뺀 예를 든다 — 쓰는 법을 알게 되면 흉내가 필요 없어질 수 있다.",
    "지나치면 화면이 어수선해지고 질감·그림자 때문에 느려진다(NN/g). 플로피 디스크(저장)처럼 흉내 낸 물건이 사라져 뜻이 없어지기도 한다(IxDF).",
    "NN/g는 리얼리즘(realism)과 구분한다 — 리얼리즘은 순수하게 꾸미려고 질감을 흉내 내고, 스큐어모피즘은 쓰는 법을 알려 주는 비유를 받친다.",
  ],
  confusables: [
    { slug: "flat-design", diff: "플랫 디자인은 입체·질감 흉내를 뺀 평평한 스타일로, 스큐어모피즘에 대한 반작용으로 퍼졌다(NN/g·IxDF)." },
    { slug: "neumorphism", diff: "뉴모피즘은 'New skeuomorphism'에서 온 이름이지만 사물을 흉내 내지 않고, 배경색 판에 부드러운 그림자만 준 미니멀한 스타일이다(IxDF)." },
    { slug: "affordance", diff: "어포던스는 물건과 사람 사이에서 가능한 행동이다. 스큐어모피즘은 그것을 화면에서 실물 모양으로 드러내는 방법이다(IxDF: 지각된 어포던스를 준다)." },
  ],
  prompts: {
    ko: "메모 앱의 '휴지통'만 스큐어모피즘으로 해 줘. 아이콘은 뚜껑 있는 휴지통 모양, 메모를 끌어다 놓으면 뚜껑이 열리는 그림, 버린 메모 수는 휴지통 옆 글자로. 나머지 화면은 평평하게 두고 아이콘에는 '휴지통' 이름표를 붙여 줘.",
    en: "Make only the notes app's 'Trash' skeuomorphic: a lidded bin icon whose lid opens when a note is dragged onto it, with the count of discarded notes as text beside it. Keep the rest of the screen flat and label the icon 'Trash'.",
    wrong: [
      { text: "앱 전체에 가죽·나무 질감 깔아 줘", why: "뜻 없이 질감만 흉내 내면 NN/g가 말하는 리얼리즘(꾸밈)에 가깝다. 스큐어모피즘은 쓰는 법을 알려 주는 비유가 있을 때다." },
      { text: "뉴모피즘으로 실제 버튼처럼", slug: "neumorphism", why: "뉴모피즘은 실물 흉내가 아니라 배경색 판의 부드러운 그림자 스타일이다." },
    ],
  },
  anatomy: {
    markup: ["흉내 낸 그림은 장식이고, 기능은 실제 요소(<button>, 끌어다 놓기와 그 대안 버튼)로 만든다(이 사전의 설명)."],
    aria: ["그림만 보고 뜻을 알게 하지 말고 이름표(접근 가능한 이름)를 함께 준다 — 흉내 낸 물건을 모르는 사람도 있다(이 사전의 설명, IxDF의 플로피 디스크 예)."],
    keyboard: ["끌어다 놓기로 흉내 낸 동작에는 키보드로도 같은 일을 하는 버튼을 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Skeuomorphism", url: "https://www.nngroup.com/articles/skeuomorphism/" },
    { title: "IxDF — What is Skeuomorphism?", url: "https://ixdf.org/literature/topics/skeuomorphism" },
    { title: "NN/g — Flat Design (Skeuomorphism and Realism)", url: "https://www.nngroup.com/articles/flat-design/" },
  ],
};

export default term;
