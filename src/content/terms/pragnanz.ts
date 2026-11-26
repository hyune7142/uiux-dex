import type { Term } from "../schema";

const term: Term = {
  slug: "pragnanz",
  nameKo: "단순성(프래그넌츠)",
  nameEn: "Law of Prägnanz",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["프래그넌츠", "프레그난츠", "프래그넌츠 법칙", "단순성", "단순성의 법칙", "단순성 원리", "좋은 형태의 법칙", "law of Prägnanz", "law of pragnanz", "Praegnanz", "law of simplicity", "principle of simplicity", "law of good Gestalt", "good figure"],
  tagline: "애매하거나 복잡한 모양은 가장 단순하게 본다",
  summary:
    "애매하거나 복잡한 그림을 사람이 가능한 가장 단순한 형태로 지각하고 해석한다는 원리. Laws of UX는 그 이유를 '가장 적은 인지적 노력이 드는 해석이기 때문'이라고 쓴다. 독일어 Prägnanz는 '좋은 형태'로 옮기며, '단순성의 법칙'·'좋은 게슈탈트의 법칙'이라고도 부른다(IxDF). 원전 시점은 출처마다 다르다 — 아래 표처럼 Laws of UX는 1910년의 착상을, IxDF는 1923년 논문을 든다.",
  table: {
    head: ["출처", "원전으로 든 것"],
    rows: [
      ["Laws of UX", "1910년 — 베르트하이머가 건널목에서 차례로 켜졌다 꺼지는 불빛이 불빛 하나가 움직이는 것처럼 보이는 것을 보고 얻은 착상"],
      ["IxDF", "1923년 — 베르트하이머가 게슈탈트 이론 논문에서 프래그넌츠를 지각의 기본 원리로 다룸"],
      ["The Decision Lab (게슈탈트 원리 전체)", "1912년 베르트하이머의 움직임 지각 논문으로 학파가 시작, 1923년 논문에서 개별 원리를 정리"],
    ],
  },
  usage: [
    "올림픽 오륜기를 C자·렌즈 모양 조각들이 아니라 서로 걸린 고리 다섯으로 본다 — 원이 더 처리하기 쉬운 단순한 모양이기 때문이다(IxDF). 사람은 단순한 도형을 복잡한 도형보다 더 잘 처리하고 기억한다(Laws of UX).",
    "화면 요소가 사각형·원 같은 단순한 도형을 쓰는 이유이기도 하다. 단순한 모양, 적은 글, 직관적인 아이콘을 쓰고 군더더기를 줄인다(IxDF).",
    "이 사전의 설명: 프래그넌츠는 '미니멀하게 꾸며라'는 스타일 규칙이 아니라 사람이 보는 방식에 대한 설명이다. 단순하게 그린 아이콘도 사용자가 알아보는지 시험하고 이름표를 붙인다(NN/g, 폐쇄성 글).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 프래그넌츠는 그 바탕에 있는 '가장 단순하게 보기' 경향이다(Laws of UX는 묶음 원리들이 이 현상을 설명하려 나왔다고 쓴다)." },
    { slug: "symmetry", diff: "IxDF 대칭 글은 게슈탈트에서 대칭과 질서를 프래그넌츠라고 부르기도 한다고 쓴다. 이 사전은 대칭으로 놓인 것을 묶는 것은 대칭성, 복잡한 것을 가장 단순한 해석으로 보는 경향은 프래그넌츠로 나눈다." },
    { slug: "closure", diff: "폐쇄성은 빈틈을 메워 완성된 모양을 보는 것이고, 프래그넌츠는 겹치거나 복잡한 것을 가장 단순한 해석으로 보는 것이다." },
  ],
  prompts: {
    ko: "앱 아이콘 세트를 프래그넌츠(단순성) 원리로 다시 그려 줘. 원·사각형 같은 단순한 도형 한두 개로, 선 굵기와 모서리 둥글기를 모두 같게, 장식 선은 빼 줘. 아이콘마다 글자 이름표를 붙여 줘.",
    en: "Redraw the app icon set following the law of Prägnanz: build each icon from one or two simple shapes such as circles and rectangles, keep stroke width and corner radius identical across the set, drop decorative strokes, and give every icon a text label.",
    wrong: [
      { text: "아이콘을 최대한 세밀하고 사실적으로 그려 줘", why: "복잡한 도형은 단순한 도형보다 처리하고 기억하기 어렵다(Laws of UX)." },
      { text: "화면을 미니멀하게 해 줘", why: "막연하다. 무엇을 덜고 무엇을 단순한 모양으로 바꿀지 말해야 한다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 지각 원리다. 화면에서는 단순한 도형(사각형·원), 적은 색과 선, 정돈된 배치로 나타난다."],
    aria: ["단순하게 그린 아이콘도 이름이 있어야 한다 — 아이콘만 있는 버튼은 aria-label이나 보이는 글자로 이름을 준다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Principle of Closure in Visual Design", url: "https://www.nngroup.com/articles/principle-closure/" },
    { title: "Laws of UX — Law of Prägnanz", url: "https://lawsofux.com/law-of-pr%C3%A4gnanz/" },
    { title: "Interaction Design Foundation — What is the Law of Prägnanz?", url: "https://ixdf.org/literature/topics/law-of-praegnanz" },
    { title: "Interaction Design Foundation — What are the Gestalt Principles?", url: "https://ixdf.org/literature/topics/gestalt-principles" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
  ],
};

export default term;
