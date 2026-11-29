import type { Term } from "../schema";

const term: Term = {
  slug: "animation-principles",
  nameKo: "애니메이션 12원칙",
  nameEn: "Twelve principles of animation",
  category: "motion",
  subcategory: "principles",
  aliases: ["디즈니 12원칙", "디즈니 애니메이션 원칙", "애니메이션 원칙", "12 principles of animation", "Disney's 12 principles", "principles of animation", "The Illusion of Life"],
  tagline: "디즈니 애니메이터가 정리한 움직임 원칙 12가지",
  summary:
    "디즈니 애니메이터 올리 존스턴(Ollie Johnston)과 프랭크 토머스(Frank Thomas)가 1981년 책 『The Illusion of Life: Disney Animation』에 정리한 움직임 원칙 12가지(IxDF). 원래 영화·텔레비전 만화를 위한 원칙이지만, 스매싱 매거진(Rachel Hinman)은 '화면 기반 경험에도 그대로 들어맞는다'며 원칙마다 모바일 UX의 예를 붙이고, 이 원칙들이 움직임을 말할 낱말(vocabulary)을 준다고 적는다. 모닝스타 디자인 시스템은 캐릭터 애니메이션 원칙을 모션 그래픽에 맞게 고쳐 쓴다고 밝힌다. 아래 표의 마지막 칸은 그 원칙을 다루는 이 사전의 항목 이름이다 — 이름으로 검색하면 나온다.",
  table: {
    head: ["원칙", "UI에서의 뜻(원문 요약)", "이 사전의 항목"],
    rows: [
      ["1 스쿼시 앤 스트레치", "눌리고 늘어나는 모양으로 무게·탄력을 보임. 부피는 그대로(IxDF)", "스쿼시 앤 스트레치"],
      ["2 예비 동작", "움직이기 전에 무슨 일이 일어날지 미리 알림 — 호버가 대표 예(IxDF)", "예비 동작"],
      ["3 스테이징", "중요한 것에 눈이 가게 하고 나머지 움직임은 줄임(IxDF)", "스테이징"],
      ["4 스트레이트 어헤드·포즈 투 포즈", "모바일 경험의 애니메이션·전환 대부분이 포즈 투 포즈 — 키프레임을 정하고 사이를 채움(스매싱)", "키프레임"],
      ["5 팔로우 스루·오버래핑 액션", "부분들이 다른 빠르기로 움직이고, 멈춘 뒤에도 조금 더 움직임(스매싱)", "팔로우 스루와 오버래핑 액션"],
      ["6 슬로우 인 슬로우 아웃", "천천히 출발해 천천히 멈춤 — 없으면 기계처럼 보임(IxDF)", "이즈 인 아웃"],
      ["7 아크", "직선 대신 살짝 휜 길로 움직임(IxDF)", "모션 경로"],
      ["8 보조 동작", "주 동작을 받쳐 주되 눈을 빼앗지 않는 덧붙인 움직임(스매싱)", "보조 동작"],
      ["9 타이밍", "빠르기가 무게·크기·성격을 전함(스매싱)", "지속 시간"],
      ["10 과장", "현실에 충실하되 더 거친 형태로 — 모바일에서는 어느 정도 절제해서(스매싱)", "과장"],
      ["11 입체감(솔리드 드로잉)", "UI에서는 시각 디자인 원리 — 원근이 맞지 않는 그림자는 어색함(IxDF)", "따로 항목 없음"],
      ["12 어필", "눈길을 끌고 제품의 성격을 보이게 함(IxDF)", "따로 항목 없음"],
    ],
  },
  usage: [
    "스매싱 매거진: 11 입체감과 12 어필은 캐릭터 애니메이션에 가장 특화돼 모바일 UX와는 조금 덜 관련된다. 이 사전이 둘을 따로 항목으로 세우지 않은 이유다.",
    "모닝스타는 원칙 여섯 가지(스쿼시 앤 스트레치·예비 동작·레이어드 애니메이션·이징·타이밍·물성)마다 권하는 예와 피할 예를 영상으로 둔다 — 예: 스쿼시 앤 스트레치는 \"Accentuate motion with squashing and stretching but avoid cartoonish deformations\", 타이밍 절에는 \"Exaggerate sparingly to enhance intent\"(과장은 의도를 살리는 만큼만 아껴서).",
    "AI에게 말할 때는 원칙 이름만 대기보다 '어떤 요소에, 얼마나'를 함께 말한다. 예: '카드 이미지가 먼저 들어오고 제목·설명이 80ms씩 늦게 따라오게(오버래핑 액션)' — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "productive-expressive-motion", diff: "생산적·표현적 모션은 움직임의 성격을 두 갈래로 고르는 디자인 시스템의 체계이고, 12원칙은 만화 애니메이션에서 온 움직임의 낱말 모음이다. 과장·스쿼시 앤 스트레치 같은 원칙은 주로 표현적 쪽에서 쓴다 — 이 사전의 설명." },
    { slug: "ease-in-out", diff: "이즈 인 아웃은 12원칙 중 6번 '슬로우 인 슬로우 아웃'과 같은 생각(천천히 출발해 천천히 멈춤)의 CSS 곡선이다. 12원칙은 그 밖에 모양·순서·주의까지 다룬다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "상품 카드가 목록에 들어올 때 애니메이션 원칙을 살려 줘: 들어오기 직전 살짝 뒤로 물러났다 오고(예비 동작), 이미지가 먼저 오고 제목·가격이 80ms씩 늦게 따라오며(오버래핑 액션), 곡선은 천천히 출발해 천천히 멈추게(슬로우 인·아웃). 전체 400ms 안, 움직임 줄이기면 페이드만.",
    en: "Apply animation principles to product cards entering the list: a tiny pull-back before moving in (anticipation), the image leads and the title and price trail by 80ms each (overlapping action), with slow-in slow-out easing. Keep it within 400ms total; under reduced motion, just fade.",
    wrong: [
      { text: "디즈니처럼 애니메이션 넣어 줘", why: "12원칙 중 어느 것을 어디에 쓸지 몰라 과장·튕김이 잔뜩 들어간 만화 같은 움직임이 나올 수 있다. 원칙 이름과 대상·정도를 함께 말한다 — 이 사전의 설명." },
      { text: "부드럽게 천천히 시작하고 멈추게", slug: "ease-in-out", why: "그건 원칙 하나(슬로우 인·아웃)다. 곡선 이름 'ease-in-out'으로 말하면 정확하다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 움직임을 설계할 때 쓰는 원칙 모음이다. 코드에서는 키프레임(@keyframes)·이징·지연(delay)·transform(scale·translate)의 조합으로 나타난다 — 이 사전의 설명."],
    aria: ["원칙을 살린 움직임도 꾸밈이다. 움직임 줄이기(prefers-reduced-motion)를 켠 사용자에게는 끄거나 페이드로 바꾸고, 움직임만으로 뜻을 전하지 않는다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 원칙을 하나씩 켜고 끄며 '다시 재생'으로 같은 공의 움직임을 비교한다."],
  },
  sources: [
    { title: "IxDF — UI Animation: How to Apply Disney's 12 Principles of Animation to UI Design", url: "https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design" },
    { title: "Smashing Magazine — Motion & Animation: A New Mobile UX Design Material (Rachel Hinman)", url: "https://www.smashingmagazine.com/2012/10/motion-and-animation-a-new-mobile-ux-design-material/" },
    { title: "Morningstar Design System — Motion", url: "https://design.morningstar.com/foundations/motion" },
  ],
};

export default term;
