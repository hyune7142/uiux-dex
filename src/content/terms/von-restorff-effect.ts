import type { Term } from "../schema";

const term: Term = {
  slug: "von-restorff-effect",
  nameKo: "폰 레스토프 효과",
  nameEn: "Von Restorff effect",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["폰 레스토프 효과", "본 레스토프 효과", "레스토프 효과", "고립 효과", "격리 효과", "isolation effect", "Von Restorff effect", "von restorff", "하나만 다르면 기억에 남는다", "눈에 띄는 하나"],
  tagline: "비슷한 것들 사이에서 하나만 다르면 그것이 기억에 남는다",
  summary:
    "비슷한 항목들 사이에 하나만 성질이 다른 항목이 있으면 그 항목이 더 잘 기억되는 현상. '고립 효과'라고도 한다. 독일 심리학자 헤트비히 폰 레스토프(Hedwig von Restorff, 1933)가 숫자 목록 속 글자 하나, 글자 목록 속 숫자 하나처럼 섞인 항목이 더 잘 회상됨을 보였다.",
  usage: [
    "원전에서 다른 항목이 목록 앞쪽에 있어도(아직 '다르다'는 걸 모를 때도) 잘 기억됐다 — 단순히 눈길을 끌어서가 아니라 주변과의 대비 자체가 기억을 돕는다는 뜻이다(Hunt, 1995).",
    "화면에서는 주요 버튼 하나만 강조색으로, 요금표의 추천 요금제 하나만 다르게, 중요한 경고 하나만 다른 모양으로 둔다(Laws of UX).",
    "모두를 강조하면 아무것도 강조되지 않는다 — 강조는 한 화면에 하나. 색만으로 다르게 하지 말고 모양·글자·아이콘을 함께 바꿔 색을 구분하기 어려운 사람에게도 보이게 한다(WCAG 1.4.1). 움직임으로 튀게 할 때는 움직임 줄이기 설정을 따른다.",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "피크엔드 법칙은 한 경험의 절정과 끝 '순간'이 평가를 좌우하는 것이고, 폰 레스토프 효과는 여러 '항목' 중 하나만 다른 것이 기억에 남는 것이다." },
    { slug: "aesthetic-usability-effect", diff: "심미적 사용성 효과는 화면 전체가 보기 좋으면 쓰기 쉽다고 느끼는 것이고, 폰 레스토프 효과는 그 안에서 하나만 다르게 해 눈과 기억에 남기는 것이다." },
    { slug: "badge", diff: "배지는 아이콘 귀퉁이에 붙는 작은 숫자·상태 표시 UI이고, 폰 레스토프 효과는 배지처럼 '하나만 다른 것'이 눈과 기억에 남는 이유를 설명하는 원리다." },
    { slug: "similarity", diff: "유사성은 닮은 것끼리 한 무리로 보이는 것이고, 폰 레스토프 효과는 그 무리 속에서 하나만 다른 것이 눈과 기억에 남는 것이다." },
    { slug: "banner-blindness", diff: "배너 맹시는 '다름'이 광고처럼 보이면 오히려 건너뛴다는 현상이고, 폰 레스토프 효과는 하나만 다른 것이 기억에 남는다는 것이다. 다르게 꾸미면 역효과가 날 수 있다(NN/g)." },
    { slug: "preattentive-attributes", diff: "전주의 시각 속성은 찾아보기 전에 지각되는 색·모양·길이·위치 같은 성질이고, 폰 레스토프 효과는 하나만 다른 것이 기억에 더 잘 남는다는 것이다. 이 사전의 설명: 전주의 속성으로 다르게 하면 그 하나가 먼저 눈에 띈다." },
    { slug: "selective-attention", diff: "선택적 주의는 목표와 관련된 것만 골라 보는 과정이고, 폰 레스토프 효과는 하나만 다른 것이 기억에 남는 현상이다. Laws of UX는 둘을 가까운 개념으로 묶는다." },
    { slug: "visual-interference", diff: "시각적 방해는 한쪽에 주의를 모아 수수료·조건 같은 다른 쪽에서 눈을 돌리는 다크 패턴이다(FTC Misdirection). 하나만 다르면 눈에 띈다는 원리를 악용한 형태라는 것은 이 사전의 설명." },
  ],
  prompts: {
    ko: "요금표에 폰 레스토프 효과를 적용해 줘. 세 요금제 중 '프로' 하나만 강조색 테두리와 '추천' 딱지를 달고 살짝 크게, 나머지 둘은 같은 모양으로 둬. 강조는 색만 쓰지 말고 딱지 글자로도 알려 줘.",
    en: "Apply the von Restorff effect to the pricing table: make only the 'Pro' plan stand out with an accent border, a 'Recommended' tag and a slightly larger card; keep the other two identical. Don't rely on color alone — the tag text must convey it too.",
    wrong: [
      { text: "모든 버튼을 눈에 띄게 강조해 줘", why: "모두 다르면 아무것도 다르지 않다. 강조는 하나만 둬야 효과가 난다." },
      { text: "추천 요금제에 알림 숫자 붙여 줘", slug: "badge", why: "아이콘 귀퉁이의 숫자 배지가 나온다. 하나만 다르게 보이게 하려면 모양·색·딱지를 함께 바꾼다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각·기억 원리다. 화면에서는 하나만 다른 색(bg-accent), 크기(scale, font-size), 테두리, 딱지, 아이콘으로 나타난다.",
      "강조된 하나와 나머지는 같은 구조(<li>·<article>)로 두고 겉모양만 바꾼다.",
    ],
    aria: [
      "시각적 강조는 화면 낭독기에 전달되지 않는다 — '추천' 같은 글자를 이름에 넣거나 aria-describedby로 알린다.",
      "강조색과 바탕의 대비 3:1 이상(WCAG 1.4.11), 색만으로 구분하지 않기(WCAG 1.4.1).",
    ],
    keyboard: ["키 조작은 없다. 강조한 항목이 주요 행동이면 Tab 순서에서도 자연스러운 위치에 두고, 초점 테두리가 강조 모양에 묻히지 않게 한다."],
  },
  sources: [
    { title: "Laws of UX — Von Restorff Effect", url: "https://lawsofux.com/von-restorff-effect/" },
    { title: "Hunt (1995) — The subtlety of distinctiveness: What von Restorff really did, Psychonomic Bulletin & Review 2", url: "https://doi.org/10.3758/BF03214414" },
    { title: "W3C — Understanding SC 1.4.1: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
  ],
};

export default term;
