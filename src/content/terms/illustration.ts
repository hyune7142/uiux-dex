import type { Term } from "../schema";

const term: Term = {
  slug: "illustration",
  nameKo: "일러스트레이션",
  nameEn: "Illustration",
  category: "style",
  subcategory: "iconography",
  aliases: ["일러스트레이션", "일러스트", "삽화", "스팟 일러스트", "빈 화면 그림", "illustration", "illustrations", "spot illustration", "empty state illustration"],
  tagline: "복잡한 생각을 단순한 그림으로 보여 준다",
  summary:
    "복잡한 내용을 단순하게 보여 주는 그림. 애틀래시안은 '일러스트레이션은 복잡한 생각을 단순하게 전하도록 돕는다'고 하고, 사용자의 맥락과 감정 상태를 담아 작업 안내·복잡한 흐름 설명·빈 상태와 오류 상태의 맥락을 주는 데 쓰라고 한다 — 한 개념을 나타내는 스팟(Spot) 일러스트는 빈 상태·오류·큰 성과를 축하할 때. GOV.UK는 '복잡한 것을 단순화한 그림을 보이는 데 일러스트를 쓰라'며 여권 스캔 같은 물리적 동작이나 문서에서 참조 번호를 찾는 예를 들고, 단색 면을 쓰고 물체의 특징이나 겹침을 보일 때가 아니면 그림자·그라디언트를 피하며, 사람을 그릴 때는 한 종류의 사람만 보이지 않게 조심하라고 한다.",
  kinds: {
    parent: "애틀래시안 일러스트 종류",
    children: [
      { name: "스팟 (Spot)", note: "한 개념 — 빈 상태, 오류 상태, 큰 성과 축하" },
      { name: "저충실도 UI (Low-fidelity UI)", note: "온보딩, 기능 소개 투어, 복잡한 흐름 설명" },
      { name: "앰비언트 패턴 (Ambient pattern)", note: "배경에 질감과 브랜드 개성을 더하는 무늬 — 특정 개념 그림이 필요 없는 메시지·홍보 영역" },
    ],
  },
  usage: [
    "빈 상태·오류 화면에서 무슨 일인지 감정까지 전한다(애틀래시안 스팟).",
    "물리적 동작이나 문서 속 위치처럼 글로 설명하기 어려운 것을 보여 준다(GOV.UK).",
    "GOV.UK: 여러 일러스트는 색·선 두께·모서리 반경을 맞춘다. 되도록 적은 요소로.",
  ],
  confusables: [
    { slug: "empty-state", diff: "빈 상태는 보여 줄 내용이 없을 때의 화면이고, 일러스트레이션은 그 화면 등에 쓰는 그림이다 — 애틀래시안은 스팟 일러스트를 빈 상태에 쓰라고 한다." },
    { slug: "outlined-filled-icons", diff: "아이콘은 동작·대상을 나타내는 작은 기호이고, 일러스트레이션은 생각이나 상황을 설명하는 더 큰 그림이다(이 사전의 설명)." },
    { slug: "icon", diff: "아이콘은 한 가지 뜻을 전하는 작고 단순한 기호이고, 일러스트는 분위기·이야기를 전하는 큰 그림이다." },
  ],
  prompts: {
    ko: "검색 결과가 없을 때 빈 상태에 스팟 일러스트(돋보기를 든 사람, 단색 면, 그림자·그라디언트 없음)를 넣고, 그 아래에 '다른 검색어로 찾아보세요'와 검색어 지우기 버튼을 둬 줘. 그림은 장식이니 alt=\"\"로.",
    en: "Add a spot illustration (a person holding a magnifier, flat colors, no shadows or gradients) to the no-results empty state, followed by 'Try a different search' and a clear-search button. The image is decorative, so alt=\"\".",
    wrong: [
      { text: "화면마다 큰 일러스트 넣어서 예쁘게", why: "애틀래시안: 의미 있게 맥락을 담아 쓸 것 — 꾸밈만 하는 그림은 화면을 무겁게 한다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: ["<img src=\"…\" alt=\"\"> 장식이면 빈 alt, 정보를 담으면 그 정보를 alt나 주변 글로(이 사전의 설명)."],
    aria: ["GOV.UK: 일러스트에 사람을 그리는 것은 피하라. 꼭 그려야 하면 특정 나이·성별·민족만 보이지 않게 — 사용자를 배제할 수 있다."],
    keyboard: ["그림이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Atlassian Design — Illustrations", url: "https://atlassian.design/foundations/illustrations" },
    { title: "GOV.UK Design System — Images (Illustrations)", url: "https://design-system.service.gov.uk/styles/images/" },
  ],
};

export default term;
