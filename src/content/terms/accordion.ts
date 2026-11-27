import type { Term } from "../schema";

const term: Term = {
  slug: "accordion",
  nameKo: "아코디언",
  nameEn: "Accordion",
  category: "components",
  subcategory: "content",
  aliases: ["아코디언 메뉴", "접었다 펴기", "펼침 목록", "FAQ 접기", "accordion", "expandable list"],
  tagline: "제목을 눌러 그 아래 내용을 펼치고 접는 목록",
  summary: "제목들이 세로로 쌓여 있고, 제목을 누르면 그 바로 아래에 내용이 펼쳐진다. 긴 내용을 접어 두고 필요한 부분만 열어 본다.",
  usage: [
    "FAQ, 설정 묶음처럼 제목만 훑고 필요한 것만 열어 보는 내용.",
    "휴대폰처럼 좁은 화면에서 긴 페이지를 짧게 만들 때.",
    "여러 개를 함께 열어 비교해야 하면 모두 펼쳐 두는 편이 낫다.",
  ],
  confusables: [
    { slug: "tabs", diff: "아코디언은 제목 바로 아래로 펼치고 여러 개를 함께 열 수 있다. 탭은 같은 자리에서 한 번에 하나만 보인다." },
    { slug: "tree-view", diff: "트리 뷰는 같은 모양 항목이 여러 층으로 접혀 있고, 트리 전체에 Tab 한 번 멈춘 뒤 화살표로 다닌다. 아코디언은 제목 버튼마다 Tab이 멈추고 아래 내용(글·폼)을 펼친다." },
    { slug: "disclosure", diff: "디스클로저는 버튼 하나가 내용 하나를 펼치고 접는다. 아코디언은 그런 상호작용 제목 여러 개를 세로로 쌓은 묶음이다(APG). GOV.UK는 내용이 한 구역뿐이면 아코디언 대신 Details(디스클로저)를 쓰라고 한다." },
    { slug: "progressive-disclosure", diff: "점진적 공개는 자주 쓰는 것만 앞에 두고 덜 쓰는 것을 뒤로 미루는 원칙이다. 아코디언은 여러 구역을 같은 무게로 접어 두는 부품으로, 그 원칙을 구현하는 한 방법이다." },
    { slug: "faq-section", diff: "자주 묻는 질문 구역은 실제로 자주 묻는 질문과 답을 모은 내용의 구역이다. 그 질문들을 아코디언으로 접어 보이기도 한다." },
    { slug: "expand-collapse-animation", diff: "펼침·접힘 애니메이션은 구역이 열리고 닫힐 때 높이가 부드럽게 바뀌는 움직임이다. 아코디언은 그 부품이다." },
  ],
  prompts: {
    ko: "FAQ를 아코디언으로 만들어 줘. 질문을 누르면 그 아래에 답이 펼쳐지고 다시 누르면 접히게, 여러 개를 함께 열 수 있게. 각 질문은 제목 요소 안의 <button>으로 aria-expanded와 aria-controls를 달아 줘.",
    en: "Build the FAQ as an accordion: pressing a question expands its answer right below and pressing again collapses it; several can be open at once. Each question is a <button> inside a heading, with aria-expanded and aria-controls.",
    wrong: [
      { text: "FAQ를 탭으로 나눠 줘", slug: "tabs", why: "질문마다 탭이 생겨 한 번에 하나만 보이고 훑어보기가 어렵다." },
      { text: "질문 누르면 답 보여 줘", why: "답이 팝업이나 새 페이지로 열릴 수 있다. '그 아래로 펼쳐지는 아코디언'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["제목(<h3> 등) 안에 <button>을 두고, 버튼이 패널을 aria-controls로 가리킨다. 접힌 패널은 hidden.", "간단한 경우 <details>·<summary>로도 만들 수 있다."],
    aria: ["버튼의 aria-expanded로 열림 상태를 알린다.", "패널에는 role=\"region\"과 aria-labelledby(버튼)를 줄 수 있다(개수가 적을 때)."],
    keyboard: ["Enter·Space로 열고 닫기, Tab으로 다음 제목(열린 패널 안의 요소 포함)으로 이동."],
  },
  sources: [
    { title: "WAI-ARIA APG — Accordion Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/" },
    { title: "MDN — <details>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details" },
    { title: "Nielsen Norman Group — Accordions on Desktop", url: "https://www.nngroup.com/articles/accordions-complex-content/" },
  ],
};

export default term;
