import type { Term } from "../schema";

const term: Term = {
  slug: "list",
  nameKo: "목록",
  nameEn: "List (list item)",
  category: "components",
  subcategory: "content",
  aliases: ["리스트", "목록 줄", "리스트 아이템", "목록 항목", "한 줄 목록", "두 줄 목록", "글머리표 목록", "번호 목록", "list", "list item", "list view", "ul", "ol", "resource list", "contained list"],
  tagline: "같은 모양의 줄을 위아래로 늘어놓은 항목 묶음",
  summary:
    "연락처·설정·메일처럼 같은 종류의 항목을 줄 하나씩 위아래로 늘어놓은 것. 줄(목록 항목)은 보통 앞 그림(아이콘·아바타) · 제목 · 보조 글 · 뒤 정보(시간·개수·스위치)로 짜이고, 보조 글이 몇 줄이냐에 따라 한 줄·두 줄·세 줄 목록이라 부른다. 카본 디자인 시스템은 목록을 '관련된 내용을 세로로 묶은 것'으로, 순서가 중요하면 번호 목록, 아니면 글머리표 목록을 쓰라고 한다. HTML의 <ul>·<ol>로 만들면 화면 낭독기가 '목록, 4개 항목'처럼 개수를 알려 준다.",
  kinds: {
    parent: "목록 — 같은 모양 줄의 세로 묶음",
    children: [
      { name: "한 줄", note: "제목만. 설정 메뉴·국가 목록." },
      { name: "두 줄", note: "제목 + 보조 글 한 줄. 연락처(이름 + 번호)." },
      { name: "세 줄", note: "제목 + 보조 글 두 줄. 메일(보낸 사람 + 제목 + 미리보기)." },
    ],
  },
  usage: [
    "글 위주 항목을 빨리 훑고 하나를 고를 때(연락처·설정·검색 결과).",
    "항목마다 같은 속성(가격·날짜·상태)을 열로 맞춰 비교해야 하면 목록보다 데이터 표.",
    "줄 전체를 누르게 하면 줄 안에 다른 버튼은 하나만, 오른쪽 끝에 둔다.",
  ],
  confusables: [
    { slug: "card", diff: "카드는 사진·여백이 있는 판 한 장에 한 대상을 담는다. 목록은 줄 하나씩 촘촘히 쌓아 많은 항목을 빨리 훑게 한다." },
    { slug: "data-table", diff: "데이터 표는 같은 속성을 같은 열에 맞춰 숫자를 비교한다. 목록은 열 없이 줄마다 제목·보조 글을 보여 준다." },
    { slug: "listbox", diff: "리스트박스는 보기 중 값을 '고르는' 입력(role=\"listbox\")이다. 목록은 보여 주는 내용이고, 줄을 누르면 이동·실행이 일어난다." },
    { slug: "sortable-list", diff: "정렬 가능한 목록은 끌거나 버튼으로 줄 순서를 바꾸는 목록이다. 그냥 목록은 순서가 정해져 있다." },
    { slug: "description-list", diff: "설명 목록(<dl>)은 '이름: 값' 짝을 늘어놓는다. 목록(<ul>·<ol>)은 같은 종류의 항목을 늘어놓는다." },
    { slug: "tree-view", diff: "트리 뷰는 줄 안에 하위 줄이 접혀 있어 폴더처럼 펼쳐 내려간다. 목록은 한 층뿐이다." },
    { slug: "timeline", diff: "타임라인은 시간 순서가 핵심인 목록으로, 세로선과 점으로 사건을 잇는다. 목록은 순서가 없어도 된다." },
    { slug: "divider", diff: "구분선은 목록 줄 사이·묶음 사이에 긋는 얇은 선 하나다. 목록은 그 줄들의 묶음 전체다." },
    { slug: "media-object", diff: "미디어 객체는 목록 줄 하나의 안쪽 배치(그림 + 글)다 — 이 사전의 설명." },
    { slug: "virtual-list", diff: "가상 목록은 아주 긴 목록에서 보이는 줄만 그리는 방법이고, 목록은 보이는 부품이다. 겉보기는 같다." },
    { slug: "sticky-section-header", diff: "목록 구역 고정 머리는 묶음으로 나뉜 목록의 묶음 제목을 위에 붙여 두는 배치이고, 목록은 줄을 늘어놓는 부품이다." },
  ],
  prompts: {
    ko: "연락처 화면을 두 줄 목록으로 만들어 줘. 줄마다 왼쪽 40px 원형 아바타, 굵은 이름, 아래 회색 전화번호, 오른쪽 끝 › 표시. <ul aria-label=\"연락처\">와 <li>로 만들고 줄 전체를 이름 링크 하나로 누르게, 줄 높이는 72px.",
    en: "Build the contacts screen as a two-line list: each row has a 40px round avatar on the left, a bold name with the phone number in gray below, and a › on the right. Use <ul aria-label=\"Contacts\"> with <li>, make the whole row clickable through a single name link, row height 72px.",
    wrong: [
      { text: "연락처를 리스트박스로 보여 줘", slug: "listbox", why: "값을 고르는 입력(role=\"listbox\")이 나와 화면 낭독기가 '선택' 상태를 읽는다. 눌러서 들어가는 줄이면 '목록'." },
      { text: "연락처를 표로 정리해 줘", slug: "data-table", why: "이름·번호·이메일 열이 있는 표가 나와 폰에서 옆으로 넘쳐 난다. 줄마다 이름 + 보조 글이면 '두 줄 목록'." },
    ],
  },
  anatomy: {
    markup: ["<ul>(순서 없음) 또는 <ol>(순서 있음) 안에 <li>. 줄 안: 앞 그림 · 제목 · 보조 글 · 뒤 정보.", "CSS로 글머리표를 지우면(list-style:none) 사파리가 목록으로 안 읽을 수 있어 role=\"list\"를 함께 준다."],
    aria: ["목록 이름이 필요하면 aria-label 또는 바로 위 제목과 aria-labelledby.", "줄 자체는 역할 없이 두고, 안의 링크·버튼이 이름을 가진다."],
    keyboard: ["Tab으로 줄 안의 링크·버튼을 차례로 지난다. 목록 자체에는 키 조작이 없다."],
  },
  sources: [
    { title: "Material Design 3 — Lists", url: "https://m3.material.io/components/lists/overview" },
    { title: "Carbon Design System — List", url: "https://carbondesignsystem.com/components/list/usage/" },
    { title: "MDN — <ul>: The Unordered List element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul" },
    { title: "MDN — ARIA: list role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/list_role" },
  ],
};

export default term;
