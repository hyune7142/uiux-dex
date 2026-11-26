import type { Term } from "../schema";

const term: Term = {
  slug: "brutalism",
  nameKo: "브루탈리즘",
  nameEn: "Brutalism",
  category: "style",
  subcategory: "visual-style",
  aliases: ["브루탈리즘", "브루탈리스트", "웹 브루탈리즘", "네오 브루탈리즘", "뉴 브루탈리즘", "brutalism", "brutalist web design", "neobrutalism", "neubrutalism"],
  tagline: "일부러 날것·투박하게 보이는 화면",
  summary:
    "꾸밈을 걷어 내고 일부러 날것·투박하게 보이게 만드는 시각 스타일. NN/g는 '디지털 디자인의 브루탈리즘은 일부러 날것이거나, 되는대로이거나, 꾸밈없어 보이려는 스타일'이라 하고, 1990년대 초 웹사이트(Craigslist, Drudge Report)를 떠올리게 하며 파란 링크와 단색 고정폭 글자만 있는 거의 맨 HTML로 드러나기도 한다고 쓴다. Smashing Magazine은 이름이 '날것·거친 콘크리트'라는 프랑스어 béton brut에서 온 건축 양식에서 왔다고 설명하면서, 웹 브루탈리즘은 빠르게 퍼져 무엇인지에 대한 합의가 분명하지 않다고 한다 — 어떤 이에게는 실용, 어떤 이에게는 대담함.",
  kinds: {
    parent: "브루탈리즘",
    children: [
      { name: "날것 그대로 (l'Internet brut)", note: "HTML·CSS가 재료 — 밝은 바탕, 검은 글자, 파란 링크. 예: Craigslist·Wikipedia(Smashing Magazine)" },
      { name: "일부러 깨기 (l'Internet fou)", note: "관례를 일부러 깨는 쪽. NN/g는 일부러 못생기고 헷갈리게 만드는 '안티디자인'을 따로 부르고 대부분의 제품에선 피하라고 한다" },
      { name: "네오 브루탈리즘", note: "NN/g: 전통 브루탈리즘에서 나와 높은 대비·덩어리 배치·강한 색·두꺼운 테두리·'다듬지 않은' 요소. 두꺼운 테두리·선이 그라디언트나 그림자에 기대지 않고 구조를 만들고, 그림자를 쓸 때는 부드럽고 겹친 그림자 대신 흐림 없는 단색 오프셋 그림자(예: 4px 떨어진 검정 그림자)를 쓴다" },
    ],
  },
  usage: [
    "NN/g는 브루탈리즘은 시각 디자인에서 효과적으로 쓸 수 있지만 안티디자인은 대부분의 제품에서 피하라고 한다. NN/g 자신도 2000년대에 기능을 앞세운 단출한 UI를 오래 썼다고 밝힌다.",
    "네오 브루탈리즘은 버튼·읽기 쉬운 글자·넉넉한 여백으로 사용성을 지키라고 한다 — 두꺼운 테두리와 빽빽한 도형은 24~32px 여백으로 숨 쉴 자리를 주는 예(NN/g).",
    "크기 차이(예: 제목을 본문의 두 배)와 색 세기로 위계를 남긴다(NN/g 네오 브루탈리즘).",
  ],
  confusables: [
    { slug: "minimalism", diff: "미니멀리즘은 여백과 정돈으로 덜어 내고, 브루탈리즘은 덜어 낸 것을 일부러 날것·투박하게 드러낸다(NN/g)." },
    { slug: "flat-design", diff: "플랫 디자인은 광택·입체 효과 없는 깔끔한 평면이다(NN/g). 네오 브루탈리즘은 두꺼운 테두리·강한 대비에 흐림 없는 단색 그림자까지 쓰는 투박함을 노린다(NN/g neobrutalism) — 둘을 견주는 것은 이 사전의 설명." },
    { slug: "border", diff: "테두리는 경계를 그리는 기본 요소다. 네오 브루탈리즘은 두꺼운 테두리·선을 그라디언트나 그림자에 기대지 않고 구조를 만드는 주된 표현으로 쓴다. 그림자를 더할 때도 흐림 없는 단색 오프셋 그림자다(NN/g)." },
  ],
  prompts: {
    ko: "행사 안내 랜딩을 네오 브루탈리즘으로 만들어 줘. 흰 바탕에 노랑·분홍 같은 강한 색 면, 모든 카드와 버튼에 3px 검정 테두리와 흐림 없는 검정 오프셋 그림자(4px 4px 0), 그라디언트 없음, 굵고 큰 제목. 카드 사이 여백은 24px 이상, 글자 대비는 4.5:1을 지켜 줘.",
    en: "Build the event landing page in a neobrutalist style: white background with bold color blocks like yellow and pink, a 3px black border and a hard black offset shadow (4px 4px 0, no blur) on every card and button, no gradients, a big bold headline. Keep at least 24px between cards and 4.5:1 text contrast.",
    wrong: [
      { text: "브루탈하게, 일부러 헷갈리게 만들어 줘", why: "NN/g는 일부러 못생기고 헷갈리게 만드는 것을 '안티디자인'으로 따로 부르고 대부분의 제품에서 피하라고 한다." },
      { text: "미니멀하게 해 줘", slug: "minimalism", why: "정돈된 여백 위주로 나온다. 두꺼운 테두리·강한 색의 투박함을 원하면 '네오 브루탈리즘'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["네오 브루탈리즘 흔한 구현: 두꺼운 border, 흐림 0인 box-shadow 오프셋, 단색 면, 기본에 가까운 글꼴(이 사전의 설명 — NN/g의 특징을 CSS로 옮긴 것)."],
    aria: ["강한 색 면 위의 글자도 대비 기준을 지킨다. NN/g는 이 스타일에서도 접근성 원칙에 기대고 사용자와 시험하라고 한다."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 두꺼운 테두리와 초점 윤곽이 헷갈리지 않게 초점은 다른 색·두께로 보인다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Brutalism and Antidesign", url: "https://www.nngroup.com/articles/brutalism-antidesign/" },
    { title: "NN/g — Neobrutalism: Definition and Best Practices", url: "https://www.nngroup.com/articles/neobrutalism/" },
    { title: "Smashing Magazine — The Split Personality Of Brutalist Web Development", url: "https://www.smashingmagazine.com/2020/01/split-personality-brutalist-web-development/" },
  ],
};

export default term;
