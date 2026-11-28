import type { Term } from "../schema";

const term: Term = {
  slug: "faq-section",
  nameKo: "자주 묻는 질문 구역",
  nameEn: "FAQ section / Frequently asked questions",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["자주 묻는 질문", "자주 하는 질문", "FAQ", "에프에이큐", "질문과 답", "Q&A", "frequently asked questions", "faq page", "faq section", "FAQs"],
  tagline: "사용자가 실제로 자주 묻는 질문과 답을 모아 둔 구역",
  summary:
    "사용자가 서비스에 대해 실제로 자주 묻는 질문과 그 답을 한곳에 모아 둔 구역(또는 페이지). ui-patterns.com(Frequently Asked Questions)은 사용자들이 같은 걱정·질문을 갖는 서비스에 쓰고, 따로 정기적으로 관리하는 구역으로 두며, 질문을 짧고 훑어보기 쉽게, 검색할 수 있게, 사용자의 말로 정리하라고 한다. 길어지면 분류로 묶고, 질문 검색을 두고, 가장 자주 묻는 것을 먼저 두며, 답을 못 찾은 사람이 새 질문을 보낼 길을 두라고 한다. 대부분은 검색 엔진으로 답 화면에 바로 오므로 답 화면마다 맥락을 담으라고도 한다. 닐슨 노먼 그룹(Susan Farrell, 'FAQs Still Deliver Great Value')은 지어낸 질문을 오래전부터 경고해 온 나쁜 습관으로 꼽고(사용자에게 귀 기울이면 질문을 안다), 큰 FAQ는 주제별로 묶어 훑어보게 하라고 하며, 짧거나 중간 길이에는 질문 목록 뒤에 질문·답을 두는 전통 구성이 여전히 가장 좋은 바탕이고, 더 길면 질문 목록에서 답 화면으로 가는 구성이 낫다고 한다.",
  usage: [
    "실제 문의·검색 기록에서 질문을 고른다 — 지어낸 질문 금지(닐슨 노먼 그룹).",
    "주제별로 묶고 가장 자주 묻는 것을 먼저, 질문 검색과 '찾는 답이 없나요?' 같은 문의 길을 둔다(ui-patterns.com).",
    "짧은 FAQ는 질문 목록 → 질문·답, 아주 길면 질문마다 답 화면으로(닐슨 노먼 그룹).",
  ],
  confusables: [
    { slug: "accordion", diff: "아코디언은 제목을 눌러 내용을 펼치는 부품이다. FAQ는 질문·답이라는 내용의 구역이고, 질문을 아코디언으로 접어 보일 수도 있다 — 닐슨 노먼 그룹의 FAQ 보고서 소개에도 아코디언을 더 쓰기 좋게 만드는 방법이 들어 있다." },
    { slug: "disclosure", diff: "디스클로저는 버튼 하나가 내용 하나를 펼치는 부품이다. FAQ의 질문 하나하나를 디스클로저로 만들 수 있지만, FAQ라는 이름은 실제로 자주 묻는 질문을 모아 둔 구역이라는 내용을 가리킨다 — 이 사전의 설명." },
    { slug: "contact-section", diff: "연락처 구역은 답을 못 찾았을 때 사람에게 닿는 길을 주고, 자주 묻는 질문은 스스로 답을 찾게 한다." },
  ],
  prompts: {
    ko: "고객센터에 자주 묻는 질문 구역을 만들어 줘. 맨 위 질문 검색칸(입력하면 맞는 질문만 남기고 개수를 알림), 아래 '배송'·'반품'·'결제' 주제별 제목(h3), 주제 안 질문은 aria-expanded 버튼으로 접어 두고 가장 자주 묻는 질문을 먼저. 맨 아래 '찾는 답이 없나요? 문의하기'. 질문은 실제 문의 기록에서 고른 것만 써.",
    en: "Add an FAQ section to the help center: a question search box at the top (typing keeps only matching questions and announces the count), topic headings (h3) such as Shipping, Returns and Payment, questions inside each topic as collapsed aria-expanded buttons with the most frequent first, and 'Can't find your answer? Contact us' at the bottom. Use only questions taken from real support requests.",
    wrong: [
      { text: "아코디언 만들어 줘", slug: "accordion", why: "접히는 부품만 나오고 주제 묶음·질문 검색·문의 길은 빠진다. 자주 묻는 질문 모음이면 'FAQ 구역'이라고 말한다." },
      { text: "도움말 센터 만들어 줘", why: "글 목록·검색·분류가 있는 큰 도움말 사이트가 나올 수 있다. 자주 묻는 질문만 한 구역에 모으려면 'FAQ 구역'." },
    ],
  },
  anatomy: {
    markup: ["질문 검색 <input type=\"search\"> → 주제 제목 <h3> → 질문마다 <button aria-expanded aria-controls> + 답 영역(또는 <details>/<summary>) → '찾는 답이 없나요?' 문의 길 — 이 사전의 체험."],
    aria: [
      "이 사전의 체험: 검색으로 남은 질문 수를 role=\"status\"로 알리고, 0개면 문의 길을 안내한다.",
      "이 사전의 체험: 질문 버튼에 aria-expanded로 펼침 상태를 둔다.",
    ],
    keyboard: ["Tab으로 검색칸 → 질문 버튼(Enter·Space로 펼치고 접기) → 문의 버튼."],
  },
  sources: [
    { title: "UI-Patterns.com — Frequently Asked Questions (FAQ)", url: "https://ui-patterns.com/patterns/frequently-asked-questions-faq" },
    { title: "Nielsen Norman Group — FAQs Still Deliver Great Value", url: "https://www.nngroup.com/articles/faqs-deliver-value/" },
  ],
};

export default term;
