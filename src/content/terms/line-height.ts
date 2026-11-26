import type { Term } from "../schema";

const term: Term = {
  slug: "line-height",
  nameKo: "행간",
  nameEn: "Line height / Leading",
  category: "style",
  subcategory: "typography",
  aliases: ["행간", "줄 간격", "줄 높이", "라인 하이트", "리딩", "line height", "line-height", "leading", "line spacing"],
  tagline: "줄과 줄 사이의 세로 간격",
  summary:
    "글줄과 글줄 사이의 세로 간격. Butterick's Practical Typography는 '글줄 사이의 세로 거리'라 하고 전통 용어는 리딩(leading) — 인쇄소가 줄 사이에 납(lead) 띠를 끼워 넣던 데서 왔다고 쓴다. 머티리얼 3는 '각 글줄 사이의 공간으로, 글자 크기와 바로 이어져 있다'고 한다. CSS의 line-height는 줄 상자의 높이를 정하며 '흔히 글줄 사이 거리를 정하는 데 쓴다'(MDN). 알맞은 값은 출처마다 다르게 적는다 — 아래 표.",
  table: {
    head: ["출처", "권장 값", "덧붙인 말"],
    rows: [
      ["Butterick", "글자 크기의 120~145%", "110%는 너무 빽빽, 170%는 너무 느슨한 예"],
      ["머티리얼 3", "큰 글자(title·headline·display) 1.2배, 작은 본문(body·label) 약 1.5배", "너무 좁으면 흐름이 끊기고, 너무 넓으면 줄이 따로 논다"],
      ["MDN (접근성)", "본문은 최소 1.5", "저시력·난독증이 있는 사람을 돕는다(WCAG 2.2 참고)"],
      ["USWDS 토큰", "1 · 1.15 · 1.35 · 1.5 · 1.62 · 1.75", "1은 버튼·내비게이션, 1.62는 대부분의 긴 읽기 글"],
      ["web.dev 예", "66ch 글 1.65, 45ch 인용 2", "짧은 줄은 행간을 더 크게 해도 된다"],
    ],
  },
  usage: [
    "글자 크기가 클수록 행간 배수는 작게, 긴 본문은 크게 한다(머티리얼 3의 1.2 / 1.5).",
    "web.dev: 짧은 줄은 행간을 크게 해도 되지만, 긴 줄에 행간을 너무 크게 주면 줄 끝에서 다음 줄 처음으로 눈을 옮기기 어렵다.",
    "애플 HIG: 넓은 단·긴 글은 넓은 행간(loose leading)이 읽던 자리를 지키게 돕고, 높이가 좁은 목록 줄은 좁은 행간(tight leading)을 쓸 수 있지만 세 줄 이상이면 좁은 행간을 피한다.",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "행간은 줄과 줄 사이(세로)이고 자간은 글자와 글자 사이(가로)다. IxDF는 둘을 'Letter and Line Spacing'으로 나란히 묶어 '각각 커닝과 리딩이라고도 부른다'고 쓴다." },
    { slug: "line-length", diff: "줄 길이는 한 줄이 얼마나 긴지(가로)이고 행간은 줄 사이의 높이(세로)다. web.dev는 둘을 함께 정한다 — 66ch에 1.65, 45ch에 2." },
    { slug: "text-style", diff: "텍스트 스타일은 크기·굵기·행간을 묶은 이름이고, 행간은 그 안의 값 하나다." },
    { slug: "baseline-grid", diff: "베이스라인·수직 리듬은 행간과 여백을 같은 단위의 배수로 맞춰 화면 전체 글줄을 한 격자에 세우는 것이고, 행간은 그 한 값이다(GOV.UK: 행간이 5px의 배수)." },
    { slug: "drop-cap", diff: "드롭 캡은 몇 줄을 차지하는지로 크기를 정하는 첫 글자 장식이다 — 행간이 바뀌면 같은 3줄 드롭 캡도 커진다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "블로그 본문을 읽기 좋게 해 줘: 본문 line-height 1.6(단위 없이), 제목은 1.2, 목록 항목 안 두 줄짜리 설명은 1.4. px로 적지 말고 숫자만 써서 글자 크기를 바꿔도 비율이 유지되게 해 줘.",
    en: "Make the blog body comfortable to read: unitless line-height 1.6 for body text, 1.2 for headings, 1.4 for two-line descriptions in list items. Use plain numbers, not px, so the ratio holds when font size changes.",
    wrong: [
      { text: "줄 간격 24px로 해 줘", why: "MDN·web.dev는 단위 없는 숫자를 권한다 — px는 글자 크기가 바뀌어도 그대로라 자식 요소에서 어긋난다(MDN: 상속 문제)." },
      { text: "글자 간격 넓혀 줘", slug: "letter-spacing", why: "'글자 간격'은 자간(가로)으로 알아듣는다. 줄 사이를 원하면 '행간(line-height)'." },
    ],
  },
  anatomy: {
    markup: ["line-height: 1.5 — 단위 없는 수는 요소 자신의 글자 크기에 곱해져 '대부분 가장 좋은 방법'이다(MDN). em 값은 예상 밖 결과를 낼 수 있다(MDN)."],
    aria: ["MDN: 본문 행간은 최소 1.5로 — 저시력·난독증이 있는 사람을 돕고, 단위 없는 값이면 확대해도 비례해 커진다."],
    keyboard: ["글자 간격이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — line-height", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/line-height" },
    { title: "Butterick's Practical Typography — Line spacing", url: "https://practicaltypography.com/line-spacing.html" },
    { title: "Material Design 3 — Applying type (Line height)", url: "https://m3.material.io/styles/typography/applying-type" },
    { title: "USWDS — Line height tokens", url: "https://designsystem.digital.gov/design-tokens/typesetting/line-height/" },
    { title: "web.dev — Learn Responsive Design: Typography", url: "https://web.dev/learn/design/typography" },
    { title: "Apple HIG — Typography (leading)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "IxDF — Typography", url: "https://ixdf.org/literature/topics/typography" },
  ],
};

export default term;
