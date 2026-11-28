import type { Term } from "../schema";

const term: Term = {
  slug: "line-length",
  nameKo: "줄 길이",
  nameEn: "Line length / Measure",
  category: "style",
  subcategory: "typography",
  aliases: ["줄 길이", "한 줄 글자 수", "글줄 길이", "글 폭", "본문 폭", "메저", "line length", "measure", "max-width text", "characters per line", "ch"],
  tagline: "한 줄에 들어가는 글자 수",
  summary:
    "글 덩어리의 왼쪽과 오른쪽 끝 사이 거리 — 보통 한 줄에 들어가는 글자 수로 잰다. Butterick's Practical Typography는 '글 덩어리의 왼쪽과 오른쪽 가장자리 사이의 거리'라 하고, 줄이 길수록 한 줄 끝에서 다음 줄 처음까지 눈이 멀리 가야 해 읽던 자리를 따라가기 어렵다고 쓴다. web.dev는 브링허스트를 인용해 '45~75자가 만족스러운 줄 길이, 66자가 이상적'이라 하고, CSS에는 line-length 속성이 없으니 글 상자의 너비를 rem·ch로 제한하라고 한다. 권장 글자 수는 출처마다 다르다 — 아래 표.",
  table: {
    head: ["출처", "권장", "기준"],
    rows: [
      ["Butterick", "평균 45~90자 (알파벳 2~3벌)", "공백 포함"],
      ["web.dev (브링허스트 인용)", "45~75자, 66자가 이상적 · 여러 단이면 40~50자", "세리프 본문 글꼴의 한 단 페이지"],
      ["애틀래시안", "영어는 60~80자 (약 10~12 단어)", "공백 포함, 글꼴·크기·작은 기기에 따라 더 짧게"],
      ["USWDS 토큰", "44 · 60 · 64 · 68 · 72 · 88ex", "ex = 그 글꼴의 x 높이"],
    ],
  },
  usage: [
    "넓은 화면에서도 본문 상자에 최대 너비를 둔다 — web.dev: max-inline-size: 66ch.",
    "Butterick: 반응형 웹 배치의 큰 결점은 줄 길이를 소홀히 하는 것.",
    "애틀래시안은 60~80자를 '영어의 경우'로 밝히고, 한글 기준은 위 출처들에 없다. 한글은 글자 하나가 영문보다 넓어 같은 ch 값에서 글자 수가 다르게 나온다 — 화면에서 직접 확인한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "line-height", diff: "줄 길이는 가로(한 줄 글자 수), 행간은 세로(줄 사이)다. 줄이 짧으면 행간을 더 크게 해도 되고 긴 줄에 큰 행간은 다음 줄 찾기를 어렵게 한다(web.dev)." },
    { slug: "text-wrap-balance", diff: "글줄 균형은 정해진 폭 안에서 줄을 어디서 바꿀지 고르게 나누는 것이고, 줄 길이는 그 폭 자체다(Chrome 문서 예: 50ch 상자에 balance)." },
    { slug: "container", diff: "컨테이너는 페이지 내용 전체의 최대 폭이고, 줄 길이는 글 한 줄의 글자 수다. 본문 글은 컨테이너 안에서 다시 줄 길이를 좁히기도 한다." },
    { slug: "prose", diff: "프로즈는 줄 길이·제목 간격·목록 모양까지 긴 글 본문 전체에 한꺼번에 입히는 서식 묶음이고, 줄 길이는 그 안의 규칙 하나다(USWDS Prose: 75자)." },
  ],
  prompts: {
    ko: "기사 본문의 줄 길이를 max-inline-size: 66ch로 제한하고 가운데 정렬해 줘. 이미지·표는 그보다 넓어도 되지만 본문 문단은 넓은 모니터에서도 66ch를 넘지 않게. px는 쓰지 마.",
    en: "Limit the article body to max-inline-size: 66ch and center it. Images and tables may be wider, but paragraphs must not exceed 66ch even on wide monitors. Don't use px.",
    wrong: [
      { text: "본문 너비 700px", why: "web.dev: 고정 px는 사용자가 글자 크기를 바꿔도 줄 길이가 따라가지 않는다. rem이나 ch로 말한다." },
      { text: "글을 화면 가득 채워 줘", why: "줄이 길수록 한 줄 끝에서 다음 줄 처음까지 눈이 멀리 가야 해 읽던 자리를 놓치기 쉽다(Butterick). 넓은 모니터에서 화면 가득 채우면 금세 그렇게 된다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: ["article { max-inline-size: 66ch; } — ch 단위면 그 글자 크기에서 66번째 글자쯤에서 줄이 바뀐다(web.dev). CSS엔 줄 길이 속성이 따로 없다."],
    aria: ["글자를 키우면 줄 길이도 비례해 바뀌도록 상대 단위를 쓴다(web.dev). 고정 너비 상자는 확대 때 글이 넘칠 수 있다(이 사전의 설명)."],
    keyboard: ["배치 값이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Butterick's Practical Typography — Line length", url: "https://practicaltypography.com/line-length.html" },
    { title: "web.dev — Learn Responsive Design: Typography (Line length)", url: "https://web.dev/learn/design/typography" },
    { title: "Atlassian Design — Applying typography (Line length)", url: "https://atlassian.design/foundations/typography/applying-typography" },
    { title: "USWDS — Measure (line length) tokens", url: "https://designsystem.digital.gov/design-tokens/typesetting/measure/" },
  ],
};

export default term;
