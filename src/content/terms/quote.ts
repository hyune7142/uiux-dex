import type { Term } from "../schema";

const term: Term = {
  slug: "quote",
  nameKo: "인용문",
  nameEn: "Quote / Blockquote",
  category: "components",
  subcategory: "content",
  aliases: ["인용문", "인용", "인용 블록", "블록 인용", "고객 후기 인용", "quote", "blockquote", "<blockquote>", "block quote", "pull quote", "<q>"],
  tagline: "남의 말·글을 따로 떼어 출처와 함께 보이는 글 덩어리",
  summary:
    "다른 사람이나 다른 출처의 말을 본문과 떼어 보이고, 누구의 말인지 함께 적는다. HTML <blockquote>는 '감싼 글이 긴 인용임'을 나타내고 보통 들여쓰기로 보이며, cite 속성에 출처 주소를 줄 수 있다(MDN). 명세상 인용의 출처 표시는 <blockquote> 바깥에 둔다(MDN). 줄 안의 짧은 인용은 <q>를 쓴다. 레드햇 디자인 시스템은 Blockquote를 '아이콘과 출처를 붙여 인용을 돋보이게 하는 꾸민 인용'이라 하고, 고객 추천사·전문가 의견·주목할 말에 쓰라고 한다.",
  usage: [
    "고객 추천사, 전문가 의견, 주목할 말을 돋보이게 할 때(레드햇).",
    "인용한 글은 꼭, 말한 사람은 되도록 적는다(레드햇).",
    "인용 안에 버튼·링크 같은 조작 요소를 넣지 않는다(레드햇).",
    "가운데 정렬은 짧은 인용에만 — 긴 글을 가운데 정렬하면 읽기 어렵다(레드햇).",
  ],
  confusables: [
    { slug: "callout", diff: "콜아웃은 이 문서가 스스로 강조하는 안내·주의 상자다. 인용문은 다른 사람·출처의 말을 옮겨 오고 출처를 붙인다." },
    { slug: "highlight", diff: "하이라이트(<mark>)는 글 안 몇 낱말에 형광펜을 칠한다. 인용문은 말 덩어리 전체를 떼어 출처와 함께 보인다. 인용 안의 <mark>는 원문에는 없던 강조다(MDN)." },
    { slug: "testimonials", diff: "고객 후기 구역은 인용 형태로 고객의 말을 이름·직함과 함께 모아 제품을 믿을 근거로 보이는 구역이다(프라이머)." },
  ],
  prompts: {
    ko: "소개 페이지에 고객 추천사 인용문을 넣어 줘. <figure> 안에 <blockquote cite=\"출처 주소\">로 인용, 출처(이름·직함)는 blockquote 바깥 <figcaption>에. 왼쪽 굵은 선과 큰 따옴표 아이콘(aria-hidden), 긴 글은 왼쪽 정렬.",
    en: "Add a customer testimonial quote to the about page: the quote in <blockquote cite=\"source URL\"> inside a <figure>, the attribution (name, role) in a <figcaption> outside the blockquote. A thick left rule and a large quotation-mark icon (aria-hidden), long text left-aligned.",
    wrong: [
      { text: "후기를 강조 박스에 넣어 줘", slug: "callout", why: "안내·주의용 콜아웃 상자가 나와 출처 자리가 없다. 다른 사람의 말이면 '인용문(blockquote)'." },
      { text: "후기 문장을 형광펜 표시해 줘", slug: "highlight", why: "몇 낱말에 <mark>가 칠해진다. 말 덩어리를 떼어 보이려면 '인용문'." },
    ],
  },
  anatomy: {
    markup: [
      "<figure><blockquote cite=\"주소\">…</blockquote><figcaption>출처</figcaption></figure> — 출처 표시는 blockquote 바깥(MDN, MDN 예제는 figcaption을 blockquote 앞에 둔다).",
      "작품 제목은 <cite>로 감싼다(MDN <cite>는 '창작물의 제목'). cite 속성은 출처 문서의 주소다(MDN).",
      "줄 안의 짧은 인용은 <q>(MDN).",
    ],
    aria: [
      "<blockquote>의 기본 역할은 blockquote다(MDN).",
      "레드햇 Blockquote는 <figure>·<blockquote>·<figcaption>을 써서 화면 낭독기가 인용과 출처를 전하게 한다.",
    ],
    keyboard: ["조작 요소가 아니라 Tab이 멈추지 않는다."],
  },
  sources: [
    { title: "MDN — <blockquote>: The Block Quotation element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote" },
    { title: "Red Hat Design System — Blockquote", url: "https://ux.redhat.com/elements/blockquote/" },
    { title: "Red Hat Design System — Blockquote guidelines", url: "https://ux.redhat.com/elements/blockquote/guidelines/" },
    { title: "MDN — <figure> (Quotations example)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure" },
    { title: "MDN — <cite>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/cite" },
    { title: "component.gallery — Quote", url: "https://component.gallery/components/quote/" },
  ],
};

export default term;
