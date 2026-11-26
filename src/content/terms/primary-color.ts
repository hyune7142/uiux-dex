import type { Term } from "../schema";

const term: Term = {
  slug: "primary-color",
  nameKo: "주색·보조색",
  nameEn: "Primary / Secondary color",
  category: "style",
  subcategory: "color",
  aliases: ["주색", "보조색", "주 색상", "보조 색상", "3차 색", "프라이머리 컬러", "세컨더리 컬러", "primary color", "secondary color", "tertiary color", "primary", "secondary"],
  tagline: "가장 강조할 곳에 주색, 덜 급한 곳에 보조색",
  summary:
    "강조 정도에 따라 나눈 색 역할. 머티리얼 3는 '주(primary) 역할은 가장 강조가 필요한 중요한 동작과 요소에 쓴다(새 메시지 FAB 등)', '보조(secondary) 역할은 바로 주의를 끌 필요도 강조도 필요 없는 요소에 쓴다(내비게이션 아이콘의 선택 상태, 닫는 버튼 등)', '3차(tertiary) 역할은 특별한 강조가 필요하지만 바로 주의를 끌 필요는 없는 작은 요소에 쓴다(배지·알림 등)'고 한다. USWDS는 테마 색을 base·primary·secondary·accent-warm·accent-cool로 나누고, 주색·보조색·강조색이 대략 60/30/10 비율이 된다고 본다(중립 base 색은 이 비율 밖). 카본은 '핵심 파랑 무리가 IBM 모든 제품의 주 동작 색'이라고 쓴다.",
  kinds: {
    parent: "강조 정도별 색 (머티리얼 3)",
    children: [
      { name: "주색 (primary)", note: "가장 강조할 중요한 동작·요소 — FAB, 주 버튼" },
      { name: "보조색 (secondary)", note: "강조가 덜 필요한 요소 — 선택된 내비게이션 아이콘, 닫는 버튼" },
      { name: "3차 색 (tertiary)", note: "특별히 강조하되 급하지 않은 작은 요소 — 배지·알림" },
    ],
  },
  usage: [
    "주 버튼·FAB처럼 화면의 핵심 동작 하나에 주색을 쓰고, 나머지는 보조색이나 중립색으로 낮춘다(머티리얼 3: 중요도와 필요한 강조에 따라 배정).",
    "머티리얼 3: '보기 좋으라고 색 역할을 바꾸는 것은 조심하라'.",
    "USWDS의 비율: 중립이 아닌 색 중 약 60% 주색 무리, 30% 보조색 무리, 10% 강조색 무리 — 자세한 비율 규칙은 60-30-10 법칙 항목.",
  ],
  confusables: [
    { slug: "color-role", diff: "색 역할은 배경·글자·테두리·오류까지 모든 색을 쓰임으로 부르는 체계이고, 주색·보조색은 그중 '강조 정도'로 나눈 몇 가지다." },
    { slug: "brand-color", diff: "브랜드 색은 제품을 알아보게 하는 특정 색이고, 주색은 가장 강조할 동작에 쓰는 역할이다. 브랜드 색이 주색 자리에 들어가는 일이 많지만 같은 말은 아니다." },
    { slug: "60-30-10-rule", diff: "60-30-10 법칙은 색을 화면 면적에 나누는 비율이다. 이때 NN/g는 60%(주된 색)와 30%가 보통 비교적 중립적인 색이어야 한다고 해(IxDF는 60%를 'primary color'라고만 쓴다), 머티리얼 3의 '주색(가장 강조할 동작)'과 이름은 같아도 가리키는 것이 다르다." },
    { slug: "button", diff: "주 버튼·보조 버튼은 버튼의 무게(채움·외곽선)를 나눈 것이고, 주색·보조색은 색 역할이다. 주 버튼에 주색을 쓰는 일이 많을 뿐이다 — 머티리얼 3는 보조색 역할의 예로 '닫는 버튼'을 든다." },
  ],
  prompts: {
    ko: "주색은 화면에서 가장 중요한 동작 하나(‘결제하기’ 버튼)에만 쓰고, 필터 칩의 선택 상태는 보조색, 새 알림 배지는 3차 색으로 칠해 줘. 각 색 위의 글자는 on-primary처럼 짝 색으로 4.5:1 이상 맞춰 줘.",
    en: "Use the primary color only for the single most important action (the 'Pay' button), the secondary color for selected filter chips, and the tertiary color for the new-notification badge. Pair each with an on-color text at 4.5:1 or more.",
    wrong: [
      { text: "모든 버튼을 주색으로 칠해 줘", why: "다 강조하면 아무것도 강조되지 않는다. 머티리얼 3는 주색을 '가장 강조가 필요한' 곳에 쓰라고 한다." },
      { text: "주 버튼 만들어 줘", slug: "button", why: "버튼 모양(채움 버튼)이 나오고 색 체계는 정해지지 않는다. 색을 정하려면 '주색·보조색 역할'로 말한다." },
    ],
  },
  anatomy: {
    markup: ["머티리얼 3 이름 규칙: primary / on-primary / primary-container / on-primary-container — 'on'은 그 바탕 위 글자·아이콘, 'container'는 버튼 같은 앞쪽 요소의 채움(글자에는 쓰지 않음)."],
    aria: ["머티리얼 3는 역할 짝이 최소 3:1 대비를 갖도록 만들었다고 한다. 본문 크기 글자는 4.5:1이 필요하다(WCAG — 명도 대비 항목)."],
    keyboard: ["색이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Color roles (Accent color roles)", url: "https://m3.material.io/styles/color/roles" },
    { title: "USWDS — Theme color tokens", url: "https://designsystem.digital.gov/design-tokens/color/theme-tokens/" },
    { title: "Carbon Design System — Color overview", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
  ],
};

export default term;
