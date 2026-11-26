import type { Term } from "../schema";

const term: Term = {
  slug: "star-rating",
  nameKo: "별점",
  nameEn: "Star rating",
  category: "components",
  subcategory: "input",
  aliases: ["별점 입력", "평점", "별 평가", "레이팅", "별점 표시", "star rating", "rating", "rating input", "stars", "review stars", "5점 척도"],
  tagline: "별 다섯 개 중 몇 개를 칠해 점수를 매기는 입력",
  summary:
    "별 다섯 개 중 몇 번째까지 칠하느냐로 1~5점을 매기는 입력, 또는 평균 점수를 별로 보여 주는 표시. 매기는 별점은 다섯 보기 중 하나를 고르는 것이라 속은 라디오 버튼 묶음이다 — WAI-ARIA APG도 별점을 라디오 그룹 예제로 만든다. 보여 주기만 하는 평균 별점(★4.3)은 누를 수 없으니 '5점 만점에 4.3점'이라는 이름을 붙인 그림 하나로 다룬다.",
  usage: [
    "후기·만족도처럼 한 번에 대략의 평가를 받을 때. 숫자 옆에 '좋아요'처럼 뜻을 적으면 사람마다 다른 해석이 줄어든다.",
    "평균 별점 옆에는 평가 수를 함께(4.3 · 128명). 몇 명이 매겼는지 없으면 믿기 어렵다.",
    "빈 별과 칠한 별은 모양(☆/★)으로도 구분한다 — 색만으로 다르면 안 되고(WCAG 1.4.1), 테두리 대비는 3:1 이상(WCAG 1.4.11).",
  ],
  confusables: [
    { slug: "radio-button", diff: "둘 다 여러 보기 중 하나를 고른다. 별점은 보기가 1~5점 순서대로 이어져 '여기까지 칠함'으로 보이는 라디오 묶음이고, 라디오 버튼은 보기 이름을 글로 늘어놓는다." },
    { slug: "slider", diff: "슬라이더는 손잡이를 끌어 넓은 범위의 값(0~100)을 고른다. 별점은 다섯 칸 중 하나를 눌러 고르는 정수 점수다." },
    { slug: "fake-social-proof", diff: "가짜 사회적 증거는 꾸민 후기·활동 메시지로 인기 있어 보이게 하는 다크 패턴이다. NN/g는 낮은 평을 찾기 어렵게 숨기는 것도 속임으로 본다(부킹닷컴 예)." },
  ],
  prompts: {
    ko: "후기 쓰기에 별점 입력을 만들어 줘. 네이티브 라디오 다섯 개를 <fieldset>과 <legend>로 묶고, 각 라벨은 화면 낭독기에 '4점 좋아요'처럼 읽히게. 고른 별까지 ★로 칠하고 나머지는 ☆, 화살표 키로 바꾸면 바로 선택. 위에는 평균 '★4.3 (128명)'을 role=\"img\" aria-label=\"평균 별점 5점 만점에 4.3점\"으로 보여 줘.",
    en: "Build a star rating input for writing a review: five native radios grouped with <fieldset> and <legend>, each label read as e.g. '4 stars, Good'. Fill stars up to the chosen one (★) and leave the rest hollow (☆); arrow keys change the selection immediately. Above it, show the average '★4.3 (128)' as role=\"img\" with aria-label=\"Average rating 4.3 out of 5\".",
    wrong: [
      { text: "점수 고르는 라디오 버튼", slug: "radio-button", why: "글로 된 보기 다섯 줄이 나온다. 별 모양으로 칠해지게 하려면 '별점'이라고 말한다(속은 라디오여도 된다)." },
      { text: "평점 슬라이더 넣어 줘", slug: "slider", why: "끌어서 고르는 막대가 나와 0.5점 같은 세밀한 값이 섞인다. 다섯 칸 중 고르면 '별점'." },
    ],
  },
  anatomy: {
    markup: [
      "매기기: <fieldset><legend>만족도</legend> + <input type=\"radio\" name=\"rating\" value=\"1\"> ~ 5개, 라벨 안에 별 그림과 '1점' 같은 글.",
      "보여 주기: <span role=\"img\" aria-label=\"5점 만점에 4.3점\">★★★★☆</span> — 별 글자는 화면 낭독기가 하나하나 읽지 않게.",
    ],
    aria: [
      "라디오는 같은 name 하나로 묶고 legend로 질문을 준다. 별 그림은 aria-hidden, 점수 글을 라벨로.",
      "아직 안 골랐을 때는 아무것도 선택되지 않은 상태로 둔다(기본 5점 금지 — 결과가 치우친다).",
    ],
    keyboard: ["Tab: 묶음으로 들어가기(고른 별 또는 첫 별)", "←→·↑↓: 점수를 옮기며 바로 선택", "Space: 초점 간 별 고르기"],
  },
  sources: [
    { title: "WAI-ARIA APG — Rating Radio Group Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/examples/radio-rating/" },
    { title: "WAI-ARIA APG — Radio Group Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/" },
    { title: "WCAG 2.2 — Understanding 1.4.11 Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" },
  ],
};

export default term;
