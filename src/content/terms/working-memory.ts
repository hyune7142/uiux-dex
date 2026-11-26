import type { Term } from "../schema";

const term: Term = {
  slug: "working-memory",
  nameKo: "작업 기억",
  nameEn: "Working memory",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["작업 기억", "워킹 메모리", "working memory"],
  tagline: "일하는 동안 잠깐 붙들고 굴리는 머릿속 메모장",
  summary:
    "일을 하는 동안 필요한 정보를 잠시 붙들어 두고 다루는 인지 체계. Laws of UX는 '과제를 끝내는 데 필요한 정보를 일시적으로 붙들고 조작하는 인지 체계', The Decision Lab은 정보를 짧게 담아 두기만 하는 단기 기억과 다르다고 쓴다. NN/g는 지금 하는 일에 관련된 정보를 넣어 두는 버퍼·메모장, 칸이 몇 개 없는 달걀판에 빗댄다. 이름은 밀러·갈란터·프리브람(Miller, Galanter, Pribram)이 지었고(The Decision Lab은 1960년), 배들리·히치(Baddeley & Hitch, 1974)의 실험과 모델로 널리 자리 잡았다(NN/g, The Decision Lab).",
  table: {
    head: ["출처", "무엇의 용량", "수치"],
    rows: [
      ["Laws of UX — 작업 기억", "작업 기억", "4~7덩어리, 덩어리마다 20~30초 뒤 흐려진다"],
      ["밀러(1956) — 밀러의 법칙", "단기 기억", "7 ± 2"],
      ["The Decision Lab — 작업 기억", "작업 기억", "밀러의 수는 덩어리 묶기(청킹)로 부풀려졌고, 이후 연구가 4로 줄였다"],
      ["NN/g — 작업 기억과 외부 기억", "작업 기억", "정확한 크기는 사람마다 다르다(교육·IQ와는 함께 커지고 나이와는 반대로)"],
    ],
  },
  usage: [
    "수치는 출처마다 다르다(위 표). 이 사전은 어느 하나로 단정하지 않는다 — 공통점은 '몇 개 안 된다'는 것이다. NN/g는 밀러의 7을 작업 기억이 아니라 단기 기억의 대략적 용량으로 구분하고, 작업 기억은 지각·주의·기억을 한 과제 아래 잇는 과제 중심 개념이라고 설명한다. 반면 Laws of UX는 오늘날 대부분의 이론가가 작업 기억으로 단기 기억을 대신하거나 포함한다고 쓴다.",
    "사용자가 중간에 앞 단계 정보를 잊는 것은 덜렁대서가 아니라 화면이 머리에 담을 수 있는 것보다 많이 담게 해서다(NN/g). 기억의 짐은 사용자가 아니라 시스템이 진다: 필요한 정보는 화면에서 화면으로 넘겨 보여 주고, 이미 본 것은 방문한 링크 색·브레드크럼으로 알아보게 한다(Laws of UX).",
    "외부 기억(external memory)을 준다 — 과제 중 필요한 정보를 사용자가 직접 저장하고 꺼내 보는 도구나 UI 기능(NN/g). 비교표, 장바구니에 후보 담아 두기가 그렇다. 즐겨찾기·위시리스트(찜)처럼 정보를 저장해 두는 도구도 떠올리지 않고 알아보게(재인) 돕는다(NN/g, 재인과 회상 글). 작은 화면은 '종이'가 작아 앞 문단이 안 보이니 같은 이해에 더 오래 걸린다(NN/g).",
    "만드는 사람의 작업 기억은 사용자보다 클 수 있다 — 팀이 쉽다고 느끼는 흐름도 실제 사용자에게는 버거울 수 있다(NN/g).",
  ],
  confusables: [
    { slug: "millers-law", diff: "밀러의 법칙(7±2)은 짧게 담아 두는 단기 기억의 용량이고, 작업 기억은 일하는 동안 붙들면서 굴리기까지 하는 체계다. 용량도 출처마다 달라 Laws of UX는 작업 기억을 4~7덩어리·20~30초, The Decision Lab은 4라고 쓴다." },
    { slug: "cognitive-load", diff: "인지 부하는 화면이 머리에 지우는 짐이고, 작업 기억은 그 짐이 얹히는 그릇이다(NN/g)." },
    { slug: "comparison-table", diff: "비교표는 여러 상품을 나란히 놓는 UI이고, 작업 기억은 그 비교를 머리로 할 때 모자라는 자원이다. 비교표는 작업 기억을 대신하는 외부 기억이다(NN/g, Laws of UX)." },
    { slug: "recognition-over-recall", diff: "회상보다 재인은 '보고 고르게' 하라는 설계 원칙이고, 작업 기억은 그렇게 해서 아끼는 자원이다. Laws of UX는 작업 기억을 아끼는 방법으로 재인을 돕는 설계를 든다." },
  ],
  prompts: {
    ko: "보험 상품 고르기 화면에 작업 기억의 짐을 덜어 줘. 상품마다 '비교에 담기' 버튼을 달고, 담은 상품(최대 3개)은 월 보험료·보장 금액·자기 부담금을 한 표에 나란히 보여 줘. 앞 단계에서 입력한 나이·성별 조건은 표 위에 계속 보여 주고, 다른 화면에 다녀와도 담은 목록이 남아 있게 해.",
    en: "Lighten the working-memory load of the insurance comparison flow: add a 'Compare' button to each plan, show up to three selected plans side by side in one table (monthly premium, coverage, deductible), keep the age and sex entered earlier visible above the table, and keep the selection when the user navigates away and back.",
    wrong: [
      { text: "상품 상세를 한 번에 하나씩만 보여 줘", why: "상세를 오가며 비교하게 하면 앞 상품의 값을 머리에 담아 두어야 한다 — 작업 기억의 짐이 커진다." },
      { text: "메뉴를 7개 이하로 줄여 줘", slug: "millers-law", why: "보이는 메뉴는 기억할 필요가 없다. 작업 기억의 짐은 보이지 않는 정보를 붙들어 두게 할 때 생긴다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 인지 체계다. 화면에서는 외부 기억(비교표·담아 두기·이전 단계 요약), 방문한 링크 구분, 브레드크럼으로 나타난다.",
      "이전 단계의 값은 다음 화면에도 글로 보여 준다 — 사용자가 기억해 다시 넣지 않게.",
    ],
    aria: ["WCAG 3.3.7(중복 입력): 같은 과정에서 앞서 넣은 정보를 다시 넣게 하지 않는다.", "시간이 지나면 사라지는 정보에 기대지 않는다 — 꼭 필요하면 WCAG 2.2.1처럼 시간을 늘리거나 끌 수 있게 한다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Laws of UX — Working Memory", url: "https://lawsofux.com/working-memory/" },
    { title: "Nielsen Norman Group — Working Memory and External Memory", url: "https://www.nngroup.com/articles/working-memory-external-memory/" },
    { title: "The Decision Lab — Working Memory", url: "https://thedecisionlab.com/reference-guide/psychology/working-memory" },
    { title: "Nielsen Norman Group — Memory Recognition and Recall in User Interfaces", url: "https://www.nngroup.com/articles/recognition-and-recall/" },
    { title: "W3C — Understanding SC 3.3.7: Redundant Entry", url: "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html" },
    { title: "W3C — Understanding SC 2.2.1: Timing Adjustable", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html" },
  ],
};

export default term;
