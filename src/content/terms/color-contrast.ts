import type { Term } from "../schema";

const term: Term = {
  slug: "color-contrast",
  nameKo: "명도 대비",
  nameEn: "Color contrast",
  category: "ux-principles",
  subcategory: "accessibility",
  aliases: ["명도 대비", "색 대비", "대비 비율", "color contrast", "contrast ratio", "contrast minimum", "non-text contrast"],
  tagline: "글자와 바탕의 밝기 차이를 비율로 잰다",
  summary:
    "글자(와 아이콘·테두리)와 그 바탕의 밝기 차이. WCAG는 두 색의 상대 휘도로 대비 비율 (L1 + 0.05) / (L2 + 0.05)을 계산하고(L1은 밝은 색, L2는 어두운 색) — 1:1부터 21:1까지 — 최소 기준을 정한다. 1.4.3(AA): 글자 4.5:1 이상, 큰 글자 3:1 이상. 1.4.11(AA): UI 구성 요소와 그래픽의 꼭 필요한 부분은 이웃한 색과 3:1 이상(W3C). 시력이 다소 낮거나 대비를 잘 못 느끼는 사람도 보조 기술 없이 읽게 하려는 것이다(W3C).",
  table: {
    head: ["성공 기준", "무엇", "최소 비율", "예외 (원문대로)"],
    rows: [
      ["1.4.3 대비(최소), AA", "글자와 글자 그림", "4.5:1", "큰 글자(18pt, 굵으면 14pt — CSS로 약 24px, 굵으면 약 18.5px 이상)는 3:1. 쓸 수 없는 UI의 글자, 순수 장식, 누구에게도 안 보이는 글자, 다른 시각 내용이 많은 사진 속 글자, 로고·브랜드 이름은 요구 없음"],
      ["1.4.11 비텍스트 대비, AA", "UI 구성 요소를 알아보는 데 필요한 시각 정보(테두리·상태 표시 등)와 이해에 필요한 그래픽 부분", "이웃한 색과 3:1", "쓸 수 없는 컴포넌트, 브라우저가 정하고 작성자가 바꾸지 않은 모양, 그 표현이 꼭 필요한 그래픽"],
      ["1.4.6 대비(강화), AAA (MDN)", "글자", "7:1 (큰 글자 4.5:1)", "—"],
    ],
  },
  usage: [
    "계산(WCAG 2.2 정의): 8비트 R·G·B를 255로 나눈 값 c가 0.04045 이하면 c/12.92, 아니면 ((c+0.055)/1.055)^2.4로 바꾸고, 상대 휘도 L = 0.2126R + 0.7152G + 0.0722B. 판정할 때 비율을 반올림하지 않는다 — 4.499:1은 4.5:1을 못 넘는다(W3C).",
    "글자 색을 정했으면 바탕 색도 정한다 — 하나만 정하면 사용자의 기본 색을 알 수 없어 실패로 본다(W3C). 바탕을 정하지 않으면 흰색으로 보고 잰다.",
    "MDN은 디자인 제약 안에서 대비를 되도록 높이라고 한다 — 가능하면 AAA(1.4.6), 적어도 AA(1.4.3). 대비가 좋으면 모든 사용자에게 좋지만, 밝고 어두운 부분을 잘 구분하지 못하는 일부 색각 이상이 있는 사람에게 특히 도움이 된다.",
    "초점 윤곽도 그래픽 정보라 1.4.11의 3:1을 따른다(W3C 2.4.7 이해 문서).",
    "USWDS는 색 단계(그레이드, 0=흰색~100=검정)를 색 무리 사이에서 같은 밝기로 맞춰, 두 색의 그레이드 차('매직 넘버')가 40 이상이면 큰 글자 AA, 50 이상이면 AA, 70 이상이면 AAA 대비가 된다고 한다 — 팔레트에서 짝을 고르는 지름길.",
  ],
  confusables: [
    { slug: "use-of-color", diff: "명도 대비는 글자·요소와 바탕의 밝기 차이가 충분한지이고, 색에만 의존하지 않기는 정보를 색(색조) 차이로만 전하지 말라는 기준이다. W3C는 색이 밝기 차이까지 커서 대비 3:1 이상이면 색 말고 다른 시각 구분이 있는 것으로 본다고 쓴다. 단, 특정 색을 알아봐야 뜻이 통하는 경우(초록=맞음/빨강=틀림 테두리)는 대비와 상관없이 다른 표시가 필요하다(W3C)." },
    { slug: "pour", diff: "POUR는 네 원칙 전체이고, 명도 대비는 그중 인지 가능 원칙 아래 성공 기준(1.4.3·1.4.11)이다." },
    { slug: "color-harmony", diff: "배색의 '보색은 대비가 높다'(NN/g)는 색조가 반대라 눈에 띈다는 뜻이고, 명도 대비는 글자와 바탕의 밝기 차이를 비율로 잰 접근성 기준이다. 보색이어도 밝기가 비슷하면 명도 대비는 낮을 수 있다(이 사전의 설명)." },
    { slug: "opacity", diff: "불투명도를 낮추면 글자와 바탕이 섞여 대비가 떨어진다. MDN은 불투명도를 바꾼 글자는 그 결과 색으로 대비를 다시 재라고 한다." },
    { slug: "high-contrast-mode", diff: "명도 대비는 모든 사용자에게 지킬 최소 비율이고, 고대비 모드는 더 높은 대비가 필요한 사용자가 기기 설정으로 켜는 모드다(애플 HIG 대비 높이기, MDN prefers-contrast·forced-colors)." },
    { slug: "legibility", diff: "판독성은 글자 크기·대비·서체·바탕을 아울러 글자를 알아보기 쉬운 정도이고, 명도 대비는 그중 밝기 차이를 재는 기준이다 — NN/g 판독성 지침의 하나가 높은 대비다." },
    { slug: "visual-contrast", diff: "대비(시각 디자인 원리)는 크기·색 등 어떤 차이로든 다른 것을 다르게 보이게 하는 원리이고, 명도 대비는 글자와 바탕의 밝기 비율이라는 접근성 기준이다 — 이름만 같다(NN/g)." },
  ],
  prompts: {
    ko: "이 화면의 색을 WCAG 2.2 AA에 맞춰 줘. 본문·보조 글은 바탕과 4.5:1 이상, 24px 이상 제목은 3:1 이상, 입력 칸 테두리와 아이콘·초점 윤곽은 이웃한 색과 3:1 이상으로 고치고, 바뀐 색마다 대비 비율을 소수 둘째 자리까지(반올림 없이) 적어 줘.",
    en: "Bring this screen's colors to WCAG 2.2 AA: body and secondary text at least 4.5:1 against the background, headings 24px and up at least 3:1, and input borders, icons and focus rings at least 3:1 against adjacent colors. List each new contrast ratio to two decimals without rounding.",
    wrong: [
      { text: "회색 글자는 4.48:1이니까 반올림하면 4.5라 통과야", why: "W3C는 판정할 때 비율을 반올림하지 말라고 한다 — 4.499:1도 4.5:1을 못 넘는다." },
      { text: "비활성 버튼 글자도 4.5:1로 맞춰야 해", why: "1.4.3은 쓸 수 없는(inactive) UI 구성 요소의 글자에는 대비 요구가 없다고 예외로 둔다. 다만 알아보기 쉽게 하는 것은 따로 판단한다." },
    ],
  },
  anatomy: {
    markup: ["색은 디자인 토큰으로 정하고 토큰 쌍마다 대비 비율을 확인해 둔다(이 사전의 DESIGN.md 방식). 글자 색과 바탕 색을 함께 지정한다."],
    aria: ["대비는 ARIA로 보완되지 않는다 — 눈으로 보는 사용자를 위한 기준이다."],
    keyboard: ["초점 윤곽은 이웃한 색과 3:1 이상 되는 색으로 그린다."],
  },
  sources: [
    { title: "W3C — Understanding SC 1.4.3: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
    { title: "W3C — Understanding SC 1.4.11: Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" },
    { title: "W3C — WCAG 2.2 (definitions: contrast ratio, relative luminance, large scale)", url: "https://www.w3.org/TR/WCAG22/" },
    { title: "MDN — Color contrast", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast" },
    { title: "USWDS — Using color (magic number)", url: "https://designsystem.digital.gov/design-tokens/color/overview/" },
  ],
};

export default term;
