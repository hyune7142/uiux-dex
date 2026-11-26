import type { Term } from "../schema";

const term: Term = {
  slug: "visual-contrast",
  nameKo: "대비 (시각 디자인 원리)",
  nameEn: "Contrast (visual-design principle)",
  category: "style",
  subcategory: "spacing",
  aliases: ["시각 대비", "디자인 대비", "대비 원리", "대조", "다르게 보이게", "visual contrast", "principle of contrast", "contrast principle", "juxtaposition"],
  tagline: "다른 것은 확실히 다르게 보여 구분한다",
  summary:
    "서로 다른 것을 눈에 띄게 다르게 보여, 그것들이 다르다는 것을 알리는 시각 디자인 원리. NN/g는 '시각적으로 서로 다른 요소를 나란히 놓아 이 요소들이 다르다는 사실(다른 범주·다른 기능·다르게 동작)을 전하는 것'이라 하고, 크기나 색처럼 눈에 띄는 차이를 주는 것이라고 한다 — 예로 iOS가 삭제에 빨강을 쓰는 것을 든다. IxDF도 시각 디자인 원리로 '대비 — 색 등의 차이로 요소를 두드러지게 한다'를 든다. 접근성 기준인 '명도 대비'(글자와 바탕의 밝기 비율)와 영문 이름(contrast)은 같지만 다른 개념이다 — NN/g는 덜 중요한 글자를 흐리려고 글자 대비를 낮추는 것은 판독성을 떨어뜨려 위험하다고 경고한다.",
  table: {
    head: ["구분", "대비 (시각 디자인 원리)", "명도 대비 (접근성)"],
    rows: [
      ["묻는 것", "다른 것이 다르게 보이나", "글자·요소가 바탕과 밝기 차이가 충분한가"],
      ["재료", "크기나 색 같은 눈에 띄는 차이(NN/g) — 모양·굵기도 쓸 수 있다는 것은 이 사전의 설명", "상대 휘도의 비율(WCAG)"],
      ["기준", "디자인 판단", "4.5:1, 3:1 같은 수치"],
    ],
  },
  usage: [
    "다르게 동작하는 것을 다르게 보인다 — NN/g: iOS 미리 알림의 빨간 삭제.",
    "대비로 강조하되 나머지 글자의 명도 대비를 낮춰 흐리게 하지는 않는다 — NN/g: 그렇게 하면 판독성이 떨어지고 접근할 수 없게 될 수 있으니 색 대비 검사기로 확인한다.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "명도 대비는 글자와 바탕의 밝기 차이를 비율로 재는 접근성 기준(WCAG)이고, 대비(시각 디자인 원리)는 크기·색 등 어떤 차이로든 다른 것을 다르게 보이게 하는 원리다 — NN/g는 UX에서 '대비'라 하면 흔히 글자와 바탕의 대비가 떠오른다고 짚는다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 무엇을 먼저·나중에 볼지의 순서이고, 대비는 그 순서를 만드는 재료 중 하나다 — NN/g는 둘을 다른 원리로 나란히 든다." },
    { slug: "balance", diff: "대비는 차이로 눈에 띄게 하고, 균형은 그 무게를 화면에 고르게 나눈다." },
  ],
  prompts: {
    ko: "삭제 버튼만 다른 버튼과 확실히 다르게 보이게 대비를 줘: 빨간 테두리·빨간 글자와 휴지통 아이콘. 다른 버튼 글자는 흐리게 하지 말고 그대로(명도 대비 4.5:1 유지).",
    en: "Make the Delete button clearly different from other buttons: red outline, red label and a trash icon. Don't fade the other buttons' text — keep their 4.5:1 contrast.",
    wrong: [
      { text: "대비 높여 줘", slug: "color-contrast", why: "글자와 바탕의 밝기 비율(명도 대비)로 알아듣기 쉽다. 요소끼리 다르게 보이게 하려면 '무엇을 무엇과 다르게(크기·색·모양)'를 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS 속성이 따로 없다 — 크기·색·굵기·모양을 다르게 준다(이 사전의 설명)."],
    aria: ["색 차이만으로 다르게 보이게 하지 않는다(색에만 의존하지 않기) — NN/g 예의 빨간 삭제도 글자·아이콘이 함께다(이 사전의 설명)."],
    keyboard: ["시각 원리라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "NN/g — 5 Principles of Visual Design in UX (Contrast)", url: "https://www.nngroup.com/articles/principles-visual-design/" },
    { title: "IxDF — Visual Design", url: "https://ixdf.org/literature/topics/visual-design" },
  ],
};

export default term;
