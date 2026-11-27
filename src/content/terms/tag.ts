import type { Term } from "../schema";

const term: Term = {
  slug: "tag",
  nameKo: "태그",
  nameEn: "Tag",
  category: "components",
  subcategory: "content",
  aliases: ["태그", "분류 태그", "키워드 태그", "카테고리 태그", "꼬리표", "이름표", "라벨 태그", "tag", "tags", "category tag", "keyword tag"],
  tagline: "글·상품에 붙여 분류를 알려 주는 작은 이름표",
  summary:
    "글·상품·파일에 붙여 '디자인'·'모바일'·'초보'처럼 어떤 분류에 속하는지 알려 주는 작은 이름표. 카본 디자인 시스템은 태그를 '설명하는 낱말로 항목에 이름을 붙이고 분류해 찾고 거르기 쉽게 하는 것'으로 정의하고, 읽기 전용·지울 수 있는·고를 수 있는·더 보기(operational) 네 가지로 나눈다 — 기본은 누를 수 없는 읽기 전용이다. 같은 생김새라도 눌러서 거르는 버튼이면 칩, 숫자·새 소식을 알리면 배지라고 부르는 편이 분명하다. 영국 정부(GOV.UK) 디자인 시스템은 태그를 '상태 표시'로만 쓰고 링크·버튼으로 만들지 말라고 하는 등, 회사마다 뜻이 조금씩 다르니 무엇을 하는 딱지인지 함께 말한다.",
  kinds: {
    parent: "태그 — 분류를 알리는 이름표 (카본 디자인 시스템)",
    children: [
      { name: "읽기 전용", note: "누를 수 없다. 글·상품의 분류 표시. 가장 흔한 쓰임." },
      { name: "지울 수 있는", note: "× 버튼으로 뺀다. 걸어 둔 거르기 조건·내가 만든 태그." },
      { name: "고를 수 있는", note: "켜고 끄며 거른다 — 머티리얼에서는 필터 칩이라 부른다." },
      { name: "더 보기", note: "'+3'을 누르면 숨은 태그를 보여 준다." },
    ],
  },
  usage: [
    "글·상품·파일에 붙은 분류·키워드를 보여 줄 때(읽기 전용).",
    "걸어 둔 거르기 조건을 모아 보여 주고 × 로 하나씩 뺄 때(지울 수 있는 태그).",
    "읽기 전용 태그는 링크·버튼처럼 꾸미지 않는다 — 누를 것처럼 보이면 사용자가 헛누른다.",
  ],
  confusables: [
    { slug: "chip", diff: "칩은 눌러서 거르고 넣고 빼는 버튼이다. 태그는 기본이 누를 수 없는 분류 이름표이고, 눌리는 태그는 칩과 거의 같다." },
    { slug: "badge", diff: "배지는 '3'·'NEW'처럼 숫자·새 소식을 알리고 확인하면 사라진다. 태그는 그 항목의 분류라 계속 붙어 있다." },
    { slug: "tag-input", diff: "태그 입력은 낱말을 쳐서 태그를 만들어 넣는 입력칸이다. 태그는 그렇게 만들어져 항목에 붙은 이름표 하나다." },
    { slug: "status-dot", diff: "상태 표시점은 '정상·장애'처럼 지금 상태를 색 점 + 글로 알린다. 태그는 바뀌지 않는 분류('디자인')를 알린다 — 다만 GOV.UK처럼 상태를 태그로 보이는 곳도 있다." },
    { slug: "read-only-state", diff: "이 항목의 '읽기 전용 태그'는 누를 수 없는 이름표 종류다. 읽기 전용 상태는 원래 고칠 수 있는 입력을 잠깐·권한상 못 고치게 한 상태다(카본)." },
  ],
  prompts: {
    ko: "글 목록 각 줄 제목 아래에 분류 태그를 붙여 줘. 읽기 전용 태그로 <span>, 옅은 회색 바탕·둥근 4px 모서리·13px 글, 누를 것처럼 보이지 않게 밑줄·손가락 커서 없이. 위쪽 '거른 조건'에는 지울 수 있는 태그를 두고 × 버튼 이름은 '디자인 태그 빼기'.",
    en: "Add read-only category tags under each post title in the list: plain <span>s with a light gray background, 4px radius and 13px text — no underline or pointer cursor so they don't look clickable. Above the list, show the active filters as dismissible tags whose × button is named 'Remove Design tag'.",
    wrong: [
      { text: "글마다 칩 붙여 줘", slug: "chip", why: "눌러서 거르는 버튼(aria-pressed)이 나와 Tab이 태그마다 멈춘다. 분류만 보이면 '읽기 전용 태그'." },
      { text: "글에 카테고리 배지 달아 줘", slug: "badge", why: "숫자·NEW 같은 눈에 띄는 딱지가 모서리에 붙을 수 있다. 분류 이름표면 '태그'." },
    ],
  },
  anatomy: {
    markup: ["읽기 전용: <span> 글자(+ 꾸밈 아이콘). 여러 개면 <ul aria-label=\"분류\">.", "지울 수 있는: 글자 + <button aria-label=\"디자인 태그 빼기\">×</button>."],
    aria: ["읽기 전용 태그에는 역할·tabindex를 주지 않는다(Tab이 멈추지 않게).", "태그를 빼면 바뀐 결과(글 수)를 role=\"status\"로 알리고, 초점은 다음 태그나 묶음 제목으로 옮긴다."],
    keyboard: ["읽기 전용은 키 조작이 없다. 지울 수 있는 태그는 × 버튼에 Tab, Enter·Space로 뺀다."],
  },
  sources: [
    { title: "Carbon Design System — Tag", url: "https://carbondesignsystem.com/components/tag/usage/" },
    { title: "GOV.UK Design System — Tag", url: "https://design-system.service.gov.uk/components/tag/" },
    { title: "Atlassian Design System — Tag", url: "https://atlassian.design/components/tag/" },
  ],
};

export default term;
