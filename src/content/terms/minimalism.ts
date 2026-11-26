import type { Term } from "../schema";

const term: Term = {
  slug: "minimalism",
  nameKo: "미니멀리즘",
  nameEn: "Minimalism",
  category: "style",
  subcategory: "visual-style",
  aliases: ["미니멀리즘", "미니멀 디자인", "미니멀", "덜어 내기", "minimalism", "minimalist design", "minimal design"],
  tagline: "꼭 필요한 것만 남기고 덜어 낸 화면",
  summary:
    "디자인이 제 역할을 하는 데 꼭 필요한 요소만 남기고 나머지를 덜어 내는 스타일. Smashing Magazine은 '디자인이 기능하는 데 필요한 가장 기본적인 요소로 쪼개는 것', '디자인의 목적을 해치지 않고는 더 뺄 것이 없을 때까지 덜어 내는 것'이라 한다. NN/g는 미니멀한 웹사이트 112곳을 분석해 그 특징을 플랫 디자인, 제한된 색 구성, 적은 UI 요소, 여백(negative space) 활용, 극적인 타이포그래피로 정리했다. Smashing Magazine은 '여백은 모든 미니멀 디자인의 뼈대(backbone)'라고 단정하고, NN/g는 여백이 그렇게 불려 왔다고 인용한 뒤 실제로 정의하는 특징인지 따져 본다(112곳 중 84%).",
  table: {
    head: ["NN/g가 꼽은 특징", "112곳 중 쓴 곳 (NN/g)", "원문에서 확인한 것"],
    rows: [
      ["플랫한 무늬·질감", "96%", "둘이 자주 함께 나와 같은 말처럼 오해되지만 같지 않다 — 플랫이면서 미니멀하지 않을 수 있다"],
      ["제한된(단색) 색 구성", "95%", "49%(55곳)는 단색 팔레트, 46%(52곳)는 단색에 강조색 1~2개"],
      ["기능·요소 줄이기", "87%", "핵심 기능·메시지를 받치지 않는 요소(메뉴 항목·링크 등)를 뺀다"],
      ["여백 최대화", "84%", "여백은 미니멀 인터페이스의 '뼈대(backbone)'로 불린다"],
      ["극적인 타이포그래피", "75%", "요소가 적을 때 굵거나 큰 글자가 뜻과 위계를 전한다"],
    ],
  },
  usage: [
    "NN/g: 미니멀 디자인은 단색이거나, 강한 색 하나를 강조색으로 써서 사이트의 가장 중요한 요소만 '드물게' 강조한다 — 강조된 요소는 대개 누를 수 있다.",
    "Smashing Magazine은 요소가 적을수록 테두리 하나, 색, 여백 같은 모든 세부가 중요해진다고 한다.",
    "NN/g는 큰 배경 이미지·영상(57%), 그리드(43%), 원형 요소(16%), 숨은 전체 내비게이션(13%)은 미니멀과 자주 함께 나오지만 정의하는 특징은 아니라고 한다(75% 미만). 숨은 내비게이션은 지나친 미니멀리즘의 결과일 수 있다고 쓴다.",
  ],
  confusables: [
    { slug: "flat-design", diff: "NN/g: 플랫 디자인은 질감·아이콘·그래픽이 평평한지이고, 미니멀 디자인은 내용·기능·배치 전체의 전략이다." },
    { slug: "usability-heuristics", diff: "닐슨 휴리스틱 8번 '심미적이고 간결한 디자인(Aesthetic and minimalist design)'은 관련 없는 정보를 빼라는 사용성 원칙이고, 미니멀리즘은 덜어 내기를 겉모습 전체로 밀고 간 시각 스타일이다 — 둘의 관계는 이 사전의 설명(NN/g의 두 글은 따로 다룬다)." },
    { slug: "brutalism", diff: "브루탈리즘도 꾸밈을 덜어 내지만 일부러 날것·투박하게 보이려 한다(NN/g). 미니멀리즘은 여백과 정돈으로 덜어 낸다." },
    { slug: "whitespace", diff: "여백은 빈 공간이라는 재료이고, 미니멀리즘은 그것을 뼈대로 쓰는 시각 스타일이다(Smashing Magazine, NN/g 84%)." },
  ],
  prompts: {
    ko: "요금제 페이지를 미니멀하게 바꿔 줘. 흑백 회색 바탕에 강조색은 '시작하기' 버튼 하나만, 요금 카드 세 장은 그림자 없이 넓은 여백으로 띄우고, 제목은 크게 본문은 줄여 줘. 비교에 필요한 요금·포함 항목은 숨기지 말고.",
    en: "Make the pricing page minimalist: a grayscale palette with the accent color only on the 'Get started' button, three pricing cards separated by generous white space instead of shadows, a large headline and short body copy. Don't hide prices or included features people need to compare.",
    wrong: [
      { text: "미니멀하게 메뉴는 다 햄버거 안에 숨겨 줘", slug: "hamburger-menu", why: "NN/g는 숨은 전체 내비게이션을 미니멀리즘의 특징이 아니라 지나친 미니멀리즘이 낳을 수 있는 결과로 본다(조사한 곳의 13%). 넓은 화면에서는 주요 메뉴를 보이게 두는 편이 낫다(이 사전의 설명)." },
      { text: "플랫하게 = 미니멀", slug: "flat-design", why: "NN/g는 둘이 같지 않다고 한다." },
    ],
  },
  anatomy: {
    markup: ["요소를 줄이고 간격(여백)으로 묶음과 순서를 보이게 한다(Smashing Magazine: 여백이 뼈대 — NN/g 84%)."],
    aria: ["단색 팔레트에서도 글자와 바탕은 대비 기준을 지키고, 강조를 색 하나로만 하지 않는다(이 사전의 설명)."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 메뉴를 접어 두었다면 키보드로 열 수 있어야 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — The Characteristics of Minimalism in Web Design", url: "https://www.nngroup.com/articles/characteristics-minimalism/" },
    { title: "Smashing Magazine — Principles Of Minimalist Web Design, With Examples", url: "https://www.smashingmagazine.com/2010/05/principles-of-minimalist-web-design-with-examples/" },
  ],
};

export default term;
