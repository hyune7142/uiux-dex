import type { Term } from "../schema";

const term: Term = {
  slug: "common-region",
  nameKo: "공통 영역",
  nameEn: "Law of common region",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["공통 영역", "공통 영역의 법칙", "공통 영역 원리", "공동 영역", "law of common region", "principle of common region", "common region", "경계 안은 한 묶음"],
  tagline: "같은 테두리·바탕 안에 있으면 한 묶음이다",
  summary:
    "뚜렷한 경계가 있는 같은 영역 안의 요소들이 한 묶음으로 보이는 원리. Laws of UX는 '분명한 경계가 있는 영역을 함께 차지한 요소는 묶여 지각되는 경향', NN/g는 '경계 안의 항목은 한 묶음으로 지각되고 공통된 성질이나 기능을 나눈다고 여겨진다'고 정의한다. 처음 게슈탈트 목록에는 없던 원리로, 팔머(Stephen E. Palmer, 1992)가 새 지각 묶음 원리로 발표했다(NN/g).",
  usage: [
    "테두리를 두르거나 바탕색을 깔아 만든다(Laws of UX). 머리·바닥·왼쪽 메뉴를 바탕색으로 본문과 가르고, 사진과 그 설명을 한 상자에, 탭·아코디언의 이름과 내용을 같은 경계 안에 둔다(NN/g).",
    "강한 단서라 근접성·유사성을 이길 수 있어서, 간격을 바꿀 수 없을 때 쓴다. 긴 이름이 들어갈 자리를 비워 둔 탓에 작성자·별점이 위아래 어느 레시피 것인지 헷갈리던 격자를, 레시피마다 카드로 감싸 고친 예가 있다(NN/g).",
    "많이 쓰면 탈이다: 여백만으로 충분한 곳의 테두리는 어수선함만 더하고, 화면 폭 전체를 가르는 띠는 끝처럼 보여 스크롤을 멈추게 할 수 있다(NN/g — 거짓 바닥).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 공통 영역은 그중 '같은 경계 안'으로 묶는 하나다." },
    { slug: "proximity", diff: "근접성은 거리만으로 묶고, 공통 영역은 테두리·바탕 같은 경계로 묶는다. 경계는 가까움을 이길 수 있다(NN/g)." },
    { slug: "uniform-connectedness", diff: "Laws of UX·IxDF는 색·선·테(frame)로 잇는 것을 모두 연결성에 넣어 공통 영역과 겹친다. 이 사전은 NN/g처럼 선으로 잇는 것은 연결성, 경계 안에 넣는 것은 공통 영역으로 나눠 설명한다." },
    { slug: "card", diff: "카드는 한 대상의 정보를 테두리·바탕 안에 모은 UI 부품이고, 공통 영역은 그 경계 안이 한 묶음으로 읽히는 이유다(NN/g — 카드 레이아웃으로 묶음 문제를 고친 예)." },
  ],
  prompts: {
    ko: "레시피 목록 격자에 공통 영역을 적용해 줘. 레시피마다 사진·이름·작성자·별점을 1px 테두리의 둥근 카드 하나에 넣고 카드 사이는 16px 띄워 줘. 필터 묶음처럼 여백만으로 충분한 곳에는 테두리를 두르지 마.",
    en: "Apply the law of common region to the recipe grid: put each recipe's photo, title, author and rating inside one rounded card with a 1px border, with 16px between cards. Don't add borders where whitespace alone already groups things, such as the filter sets.",
    wrong: [
      { text: "구역마다 화면 폭 꽉 찬 색 띠를 깔아 줘", why: "화면 폭 전체를 가르는 띠는 끝처럼 보여 스크롤을 멈추게 할 수 있다(NN/g)." },
      { text: "카드 그리드로 바꿔 줘", slug: "card-grid", why: "카드를 늘어놓는 배치 방법이 나온다. 묶음이 문제라면 '한 레시피의 정보를 한 경계 안에'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 border, background, border-radius로 만든 경계로 나타난다.",
      "경계 안의 내용은 article·section·fieldset 같은 묶음 구조로 둔다.",
    ],
    aria: [
      "보이는 경계는 화면 낭독기에 전해지지 않는다 — 묶음에 이름(제목, legend)을 붙인다(WCAG 1.3.1).",
      "경계가 묶음을 알아보는 데 꼭 필요하면 바탕과 대비 3:1 이상(WCAG 1.4.11 비텍스트 대비).",
    ],
    keyboard: ["키 조작은 없다. 카드 전체를 누르게 할 때는 카드 안 링크 하나에 초점을 주고 넓은 누르기 영역은 그 링크에서 늘린다(이 사전의 설명)."],
  },
  sources: [
    { title: "Laws of UX — Law of Common Region", url: "https://lawsofux.com/law-of-common-region/" },
    { title: "Nielsen Norman Group — The Principle of Common Region: Containers Create Groupings", url: "https://www.nngroup.com/articles/common-region/" },
    { title: "Palmer (1992) — Common region: A new principle of perceptual grouping, Cognitive Psychology 24(3)", url: "https://doi.org/10.1016/0010-0285(92)90014-S" },
    { title: "W3C — Understanding SC 1.4.11: Non-text Contrast", url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html" },
  ],
};

export default term;
