import type { Term } from "../schema";

const term: Term = {
  slug: "prose",
  nameKo: "프로즈(긴 글 본문 서식)",
  nameEn: "Prose",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["프로즈", "본문 서식", "긴 글 본문", "아티클 본문", "글 본문 스타일", "prose", "running text", "article body", "long-form text"],
  tagline: "긴 글 본문의 제목·문단·목록에 한꺼번에 입히는 읽기 서식",
  summary:
    "블로그·도움말·약관처럼 긴 글 본문 안의 기본 HTML(제목·문단·목록·인용·코드·그림)에 한꺼번에 읽기 좋은 서식을 입히는 구역. USWDS Prose: 이어지는 글 덩어리의 서식을 맞춘다 — 줄 길이 75자(68ex) 최대 폭, 제목·구역 사이 간격. 프라이머 Prose: 기본 HTML 요소(h1~h6, p, strong, em, a, ul, ol, li, img, blockquote, code, figure 등)를 프라이머 스타일로 그린다(기본 최대 폭이 있고 끌 수 있음).",
  usage: [
    "마크다운·CMS에서 온 글처럼 요소마다 클래스를 붙일 수 없는 본문.",
    "본문 줄 길이를 제한한다 — USWDS 75자(68ex).",
    "프라이머: Prose는 넣은 HTML을 소독하지 않으니 넣기 전에 소독한다.",
  ],
  confusables: [
    { slug: "line-length", diff: "줄 길이는 글 한 줄의 글자 수(규칙 하나)이고, 프로즈는 줄 길이·제목 간격·목록 모양까지 본문 전체에 한꺼번에 입히는 서식 묶음이다." },
    { slug: "text-style", diff: "텍스트 스타일은 제목·본문 같은 글자 역할 하나하나의 묶음이고, 프로즈는 긴 글 안의 기본 HTML 요소에 그 역할들을 자동으로 입히는 구역이다." },
  ],
  prompts: {
    ko: "도움말 글 본문을 프로즈 서식으로 감싸 줘: max-width 68ex, 문단 line-height 1.6, h2 위 여백 2em·아래 0.5em, 목록 들여쓰기, 인용은 왼쪽 선, 코드 블록은 배경색. 마크다운에서 온 HTML은 소독한 뒤 넣어 줘.",
    en: "Wrap the help article body in a prose style: max-width 68ex, paragraph line-height 1.6, h2 with 2em space above and 0.5em below, indented lists, blockquotes with a left rule, code blocks with a background. Sanitize the HTML from markdown before inserting.",
    wrong: [
      { text: "글자 크기 키워 줘", why: "본문 전체가 커질 뿐 줄 길이·제목 간격은 그대로다. 긴 글 읽기 서식 전체면 '프로즈'." },
      { text: "리치 텍스트 편집기 넣어 줘", slug: "rich-text-editor", why: "글을 쓰는 편집기가 나온다. 쓴 글을 읽기 좋게 보여 주는 서식이면 '프로즈'." },
    ],
  },
  anatomy: {
    markup: ["<article class=\"prose\"> 안에 클래스 없는 h2·p·ul·blockquote·pre. 서식은 .prose h2 같은 후손 선택자로(이 사전의 설명)."],
    aria: ["서식 묶음이라 ARIA가 필요 없다. 제목 단계(h1→h2→h3)를 건너뛰지 않는다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 없다."],
  },
  sources: [
    { title: "USWDS — Prose", url: "https://designsystem.digital.gov/components/prose/" },
    { title: "Primer Brand — Prose", url: "https://primer.style/brand/components/Prose/" },
  ],
};

export default term;
