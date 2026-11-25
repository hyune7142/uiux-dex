import type { Term } from "../schema";

const term: Term = {
  slug: "f-pattern",
  nameKo: "F 패턴",
  nameEn: "F-shaped pattern",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["F패턴", "에프 패턴", "f pattern", "f-pattern", "F자 시선", "F자 읽기", "F-shaped reading", "왼쪽으로 몰리는 시선"],
  tagline: "글이 많은 화면을 위 두 줄 + 왼쪽 세로로 훑는 시선",
  summary:
    "글이 많고 서식이 없는 화면에서 사람들이 맨 위를 가로로 길게, 조금 아래를 더 짧게 가로로 읽은 뒤, 나머지는 왼쪽 끝만 세로로 훑어 내려가 시선 자국이 F자가 되는 현상. 닐슨 노먼 그룹이 2006년 시선 추적 연구로 처음 밝혔고, 2017년(커라 퍼니스) 다시 조사해 데스크톱·휴대폰 모두에서 여전하다고 확인했다(오른쪽에서 왼쪽으로 쓰는 언어는 거울 모양). 닐슨 노먼 그룹은 F 패턴을 '사용자와 사업 모두에 나쁜' 결과로 본다 — 오른쪽과 아래의 중요한 내용을 건너뛰기 때문이다.",
  usage: [
    "F 패턴은 따라 그리는 배치가 아니라 피해야 할 읽기 습관이다. 막으려면 중요한 내용을 처음 두 문단에 두고, 소제목·글머리표·굵은 첫 단어로 왼쪽 끝만 훑어도 뜻이 잡히게 쓴다.",
    "제목·목록 항목은 핵심 단어로 시작한다(왼쪽 첫 두세 단어만 읽히므로). 같은 연구는 소제목만 훑는 '층 케이크(layer-cake)' 패턴, 특정 단어만 찾는 '점찍기(spotted)' 패턴도 함께 보고했다.",
    "글이 적고 그림·버튼이 큰 첫 화면의 배치 순서는 Z 패턴이라는 실무 경험칙으로 다룬다.",
  ],
  confusables: [
    { slug: "z-pattern", diff: "Z 패턴은 글이 적은 한 화면에서 네 지점에 로고·메뉴·제목·버튼을 놓는 배치 방법이다. F 패턴은 글이 많은 화면에서 실제로 측정된, 왼쪽에 몰리는 읽기 습관이다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 설계자가 크기·대비·묶음으로 읽는 순서를 정하는 것이고, F 패턴은 위계가 약한 글 많은 화면을 사람들이 훑는 시선 경로다. IxDF는 F·Z 경로에 핵심을 두라고 쓴다." },
  ],
  prompts: {
    ko: "도움말 글이 F 패턴으로 대충 읽히지 않게 고쳐 줘. 결론을 첫 문단에 두고, 문단마다 핵심 단어로 시작하는 굵은 소제목을 달고, 긴 설명은 글머리표 목록으로 나누고, 목록 항목은 중요한 단어를 맨 앞에 둬.",
    en: "Rewrite the help article so readers don't just skim it in an F-shaped pattern: put the conclusion in the first paragraph, give each section a bold subheading that starts with its key word, break long explanations into bulleted lists, and front-load the important word in each list item.",
    wrong: [
      { text: "Z 패턴으로 글을 배치해 줘", slug: "z-pattern", why: "글이 적은 첫 화면용 네 지점 배치가 나온다. 긴 글의 훑어 읽기 문제는 F 패턴 대책(앞쪽에 핵심·소제목·글머리표)으로 말한다." },
      { text: "F 패턴 레이아웃으로 만들어 줘", why: "F 패턴은 만드는 배치가 아니라 피해야 할 읽기 결과다. '왼쪽만 훑어도 읽히게 소제목·글머리표로 나눠 줘'처럼 원하는 결과를 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "구현 요소가 아니라 글쓰기·배치 지침이다: <h2>/<h3> 소제목, <ul> 글머리표, <strong> 첫 단어, 짧은 문단.",
      "제목 계층을 건너뛰지 않는다(h2 다음 h3).",
    ],
    aria: [
      "소제목을 실제 제목 요소로 쓰면 화면 낭독기 사용자도 제목 목록으로 훑을 수 있다(눈으로 훑는 것과 같은 효과).",
      "굵기·색만으로 핵심을 알리지 않는다 — 글 자체를 핵심 단어로 시작한다.",
    ],
    keyboard: ["키 조작은 없다. 화면 낭독기의 제목 이동 단축키로 훑을 수 있게 제목 요소를 쓴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — F-Shaped Pattern of Reading: Misunderstood, But Still Relevant (2017)", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/" },
    { title: "Nielsen Norman Group — F-Shaped Pattern For Reading Web Content (2006 원 연구)", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/" },
    { title: "Nielsen Norman Group — Text Scanning Patterns: Eyetracking Evidence", url: "https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/" },
  ],
};

export default term;
