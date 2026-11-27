import type { Term } from "../schema";

const term: Term = {
  slug: "disclosure",
  nameKo: "디스클로저",
  nameEn: "Disclosure",
  category: "components",
  subcategory: "content",
  aliases: ["디스클로저", "펼쳐 보기", "접기 펼치기", "더 보기 펼침", "disclosure", "collapsible", "details", "details summary", "<details>", "펼침 상태", "expanded state", "aria-expanded"],
  tagline: "버튼 하나로 그 아래 내용 하나를 펼치고 접는 것",
  summary:
    "버튼 하나가 내용 하나를 보이고 숨긴다. APG는 '내용을 접거나(숨김) 펼칠(보임) 수 있게 하는 위젯'이라 정의하고, 래딕스는 Collapsible('패널을 펼치고 접는 상호작용 부품', APG 디스클로저 패턴을 따름)로, GOV.UK는 Details('누르면 더 자세한 도움말을 보이는 짧은 링크')로 부른다. 이런 제목 여러 개를 세로로 쌓아 묶으면 아코디언이다 — APG는 아코디언을 '세로로 쌓인 상호작용 제목들의 묶음'이라 정의하고, GOV.UK는 내용이 한 구역뿐이면 탭·아코디언 대신 Details를 쓰라고 한다.",
  usage: [
    "일부 사람만 필요한 정보를 접어 두어 페이지를 훑기 쉽게 할 때(GOV.UK).",
    "대부분이 봐야 하는 정보는 숨기지 않는다(GOV.UK).",
    "펼칠 내용이 하나면 디스클로저, 같은 모양의 제목 여러 개를 묶으면 아코디언.",
    "버튼 글은 짧고, 누를 필요가 있는지 바로 알 수 있게 쓴다(GOV.UK).",
    "펼침 상태(expanded): WAI-ARIA 1.2 aria-expanded는 이 요소가 가진·조종하는 묶음이 펼쳐졌는지 접혔는지 나타낸다 — 버튼에 붙여 지금 열림을 알린다.",
  ],
  confusables: [
    { slug: "accordion", diff: "아코디언은 상호작용 제목 여러 개를 세로로 쌓은 묶음이다(APG). 디스클로저는 버튼 하나와 내용 하나다. GOV.UK는 내용이 한 구역뿐이면 아코디언 대신 Details를 쓰라고 한다." },
    { slug: "hamburger-menu", diff: "햄버거 메뉴는 줄 세 개 버튼으로 사이트 메뉴를 펼치는 것으로, 펼치는 방식에 디스클로저 패턴을 쓸 수 있다. 디스클로저는 아무 내용이나 펼치는 일반 부품이다." },
    { slug: "popover", diff: "팝오버는 버튼 옆에 떠서 다른 내용 위에 겹친다. 디스클로저는 그 자리 아래로 펼쳐져 뒤 내용을 아래로 민다." },
    { slug: "progressive-disclosure", diff: "점진적 공개는 무엇을 앞에 두고 무엇을 뒤로 미룰지 정하는 설계 방식이다. 디스클로저는 그 뒤쪽 내용을 펼치는 데 쓸 수 있는 버튼 하나·내용 하나의 부품이다." },
    { slug: "faq-section", diff: "자주 묻는 질문 구역은 질문·답을 모은 구역이다. 질문 하나하나를 디스클로저로 펼치게 만들 수 있다 — 이 사전의 설명." },
    { slug: "expand-collapse-animation", diff: "펼침·접힘 애니메이션은 내용이 열리고 닫힐 때 높이가 바뀌는 움직임이다. 디스클로저는 그 부품이다." },
  ],
  prompts: {
    ko: "신청서의 '생년월일을 왜 묻나요?' 아래에 디스클로저를 넣어 줘. 처음엔 접힌 채, 누르면 바로 아래 설명 한 단락이 펼쳐지고 다시 누르면 접히게. <details><summary>로 만들거나, <button aria-expanded aria-controls>와 hidden으로.",
    en: "Add a disclosure under 'Why do we ask for your date of birth?' on the application form: collapsed at first, pressing it expands one paragraph right below and pressing again collapses it. Use <details><summary>, or a <button aria-expanded aria-controls> with hidden.",
    wrong: [
      { text: "설명을 아코디언으로 접어 줘", slug: "accordion", why: "제목 여러 개를 묶는 아코디언 틀이 나올 수 있다. 펼칠 내용이 하나면 '디스클로저'나 '<details>'라고 말한다." },
      { text: "설명을 팝업으로 보여 줘", slug: "popup", why: "내용 위를 덮는 창이 나온다. 그 자리 아래로 펼치려면 '디스클로저'." },
    ],
  },
  anatomy: {
    markup: [
      "가장 간단히 <details> + <summary>(GOV.UK Details 예시 코드).",
      "직접 만들면 <button> + 내용 요소, 접힌 내용은 hidden.",
    ],
    aria: [
      "펼치고 접는 요소는 role=button, 내용이 보이면 aria-expanded=\"true\"(APG).",
      "aria-controls로 내용을 가리킬 수 있다(선택, APG).",
    ],
    keyboard: ["Enter·Space: 펼치고 접는다(APG·래딕스)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Disclosure (Show/Hide) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/" },
    { title: "Radix Primitives — Collapsible", url: "https://www.radix-ui.com/primitives/docs/components/collapsible" },
    { title: "GOV.UK Design System — Details", url: "https://design-system.service.gov.uk/components/details/" },
    { title: "WAI-ARIA APG — Accordion Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/" },
    { title: "W3C — WAI-ARIA 1.2: aria-expanded", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-expanded" },
  ],
};

export default term;
