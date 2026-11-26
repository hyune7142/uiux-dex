import type { Term } from "../schema";

const term: Term = {
  slug: "neumorphism",
  nameKo: "뉴모피즘",
  nameEn: "Neumorphism",
  category: "style",
  subcategory: "visual-style",
  aliases: ["뉴모피즘", "뉴모르피즘", "소프트 UI", "neumorphism", "neomorphism", "soft UI", "new skeuomorphism"],
  tagline: "배경과 같은 색 판이 튀어나오거나 눌린 듯",
  summary:
    "배경과 같은(또는 거의 같은) 색의 요소에 밝은 그림자와 어두운 그림자를 함께 줘서, 배경에서 부드럽게 튀어나오거나 눌려 들어간 것처럼 보이게 하는 시각 스타일. IxDF는 '스큐어모피즘과 미니멀리즘의 요소를 합쳐 부드럽고 거의 3D처럼 보이는 UI를 만드는 디자인 유행'이라 하고, 이름은 'New skeuomorphism'에서 왔으며 대비가 낮아 'soft UI'라고도 불린다고 한다. CSS-Tricks는 이름이 2019년 12월 UX Collective 글에서 붙었다고 하고, 핵심이 '밝은 그림자 하나와 어두운 그림자 하나'라고 설명한다. 두 출처 모두 대비가 낮아 접근성 문제가 있다고 비판한다.",
  kinds: {
    parent: "뉴모피즘",
    children: [
      { name: "튀어나온(볼록)", note: "바깥 그림자 두 개 — 배경 위로 올라온 듯(CSS-Tricks)" },
      { name: "눌린(오목)", note: "inset 그림자 — 배경 안으로 눌린 듯, 눌린 상태 표현에 쓴다(CSS-Tricks)" },
    ],
  },
  usage: [
    "CSS-Tricks는 상호작용 상태(호버·눌림·초점)나 검증 상태(오류·성공·비활성)가 없는 정적인 카드·컨테이너가 이 효과에 가장 알맞다고 한다.",
    "버튼·입력 칸·진행 막대에 쓰면 모두 비슷하게 보여 무엇을 누를 수 있는지 알기 어렵다(CSS-Tricks 'Everything looks like a button!').",
    "배경 색과 같아야 하는 제약 때문에 주 버튼을 다른 색으로 띄우기 어렵다(CSS-Tricks). IxDF는 큰 서비스보다 컨셉 디자인에서 주로 시도된다고 한다.",
    "그림자와 둥근 모서리 때문에 안팎 여백을 더 차지하고, 작은 요소에서는 효과가 요소를 삼켜 버린다(CSS-Tricks).",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "뉴모피즘은 뒤가 비치지 않는 배경색 판에 두 그림자로 입체를 만든다. 글래스모피즘은 반투명 판 뒤의 배경을 흐리게 비춰 깊이를 만든다." },
    { slug: "skeuomorphism", diff: "스큐어모피즘은 실제 사물(휴지통·책장)을 흉내 내 쓰는 법을 알려 준다. 뉴모피즘은 그 이름(New skeuomorphism)에서 왔지만 사물을 흉내 내지 않고, 미니멀한 판에 부드러운 그림자만 준다(IxDF)." },
    { slug: "shadow", diff: "그림자는 깊이를 나타내는 기본 수단이다. 뉴모피즘은 그림자를 한쪽 밝게·반대쪽 어둡게 두 개 겹쳐(또는 inset으로) 배경과 이어진 판처럼 보이게 하는 특정 스타일이다(CSS-Tricks)." },
  ],
  prompts: {
    ko: "음악 재생 카드 한 장만 뉴모피즘으로 만들어 줘. 카드 바탕은 페이지 배경과 같은 색, box-shadow는 오른쪽 아래 어두운 그림자 + 왼쪽 위 밝은 그림자 두 개, 모서리는 크게 둥글게. 재생 버튼은 뉴모피즘 대신 강조색 바탕으로 두고 글자 대비 4.5:1을 지켜 줘.",
    en: "Make just the music-player card neumorphic: the card fill matches the page background, box-shadow with a dark shadow to the bottom right and a light one to the top left, generous corner radius. Keep the play button as a solid accent-colored button instead, with 4.5:1 text contrast.",
    wrong: [
      { text: "버튼이랑 입력 칸 전부 뉴모피즘으로", why: "CSS-Tricks는 상태가 많은 요소에 쓰면 모두 버튼처럼 보이고 누를 곳을 알기 어렵다고 한다. 정적인 카드에만 쓴다." },
      { text: "카드에 그림자 하나 깔아서 뉴모피즘", slug: "shadow", why: "그림자 하나면 보통 떠 있는 카드다. 뉴모피즘은 밝은 그림자와 어두운 그림자 두 개, 그리고 배경과 같은 색 바탕이 핵심이다." },
    ],
  },
  anatomy: {
    markup: [
      "box-shadow를 쉼표로 둘 준다: 한쪽은 어두운 색, 반대쪽은 밝은 색(오프셋 부호를 반대로). 바탕색은 부모 배경과 같거나 비슷하게(CSS-Tricks).",
      "inset을 붙이면 눌려 들어간 모양, 은은한 그라디언트를 주면 볼록·오목한 면이 된다(CSS-Tricks).",
    ],
    aria: ["CSS-Tricks는 색 대비를 '아마 뉴모피즘의 가장 큰 단점'이라 하고, IxDF는 은은한 대비 때문에 사용성·접근성 문제로 비판받는다고 쓴다. 요소의 테두리·상태를 그림자만으로 구분하지 말고, 이웃한 색과 3:1 이상 되는 테두리나 글자를 함께 둔다(이 사전의 설명 — WCAG 1.4.11 기준)."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 초점 표시를 그림자 변화만으로 하면 잘 안 보이므로 뚜렷한 초점 윤곽을 따로 그린다(이 사전의 설명)."],
  },
  sources: [
    { title: "IxDF — What is Neumorphism?", url: "https://ixdf.org/literature/topics/neumorphism" },
    { title: "CSS-Tricks — Neumorphism and CSS", url: "https://css-tricks.com/neumorphism-and-css/" },
  ],
};

export default term;
