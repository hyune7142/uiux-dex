import type { Term } from "../schema";

const term: Term = {
  slug: "tabs",
  nameKo: "탭",
  nameEn: "Tabs",
  category: "components",
  subcategory: "navigation",
  aliases: ["탭 메뉴", "탭 바", "탭스", "tab", "tabs", "tab bar", "tablist", "탭 전환"],
  tagline: "이름표를 골라 같은 자리의 내용 패널을 바꿔 보는 것",
  summary: "같은 자리에 겹쳐 둔 여러 내용 패널 중 하나를 이름표(탭)로 골라 보여 주는 것. 한 번에 한 패널만 보이고, 페이지는 바뀌지 않는다.",
  usage: [
    "상품 상세의 '설명 | 리뷰 | 문의'처럼 같은 대상의 내용을 나눠 볼 때.",
    "패널끼리 비교할 필요가 없을 때. 한꺼번에 봐야 하면 한 페이지에 펼친다.",
    "탭 이름은 짧게, 개수는 보통 2~6개. 다른 페이지로 이동하는 링크 모음이면 탭이 아니라 내비게이션이다.",
  ],
  confusables: [
    { slug: "segmented-control", diff: "탭은 서로 다른 내용 패널을 바꾸고, 세그먼트는 같은 내용의 값(정렬·단위)을 바꾼다." },
    { slug: "carousel", diff: "탭은 이름표로 원하는 패널을 바로 고르고, 캐러셀은 순서대로 넘겨 본다." },
    { slug: "accordion", diff: "아코디언은 제목을 눌러 내용을 아래로 펼치고 여러 개를 함께 열 수도 있다. 탭은 같은 자리에서 하나만 보인다." },
    { slug: "bottom-tab-bar", diff: "하단 탭바는 화면 아래 고정된 앱의 주요 메뉴(페이지 이동)이고, 탭은 한 화면 안의 내용 패널을 바꾼다." },
    { slug: "breadcrumb", diff: "브레드크럼은 사이트 구조의 위 단계로 거슬러 올라가는 경로이고, 탭은 같은 높이의 내용 패널을 옆으로 바꾼다." },
  ],
  prompts: {
    ko: "상품 상세에 '설명 | 리뷰 | 문의' 탭을 만들어 줘. WAI-ARIA 탭 패턴으로 role=\"tablist\"·\"tab\"·\"tabpanel\", 선택된 탭은 aria-selected=\"true\", 좌우 화살표로 탭을 옮기면 바로 패널이 바뀌게(자동 활성화). Tab 키는 탭 목록에서 패널로 한 번에 넘어가게 해 줘.",
    en: "Add 'Description | Reviews | Q&A' tabs to the product page using the WAI-ARIA tabs pattern: role=\"tablist\", \"tab\" and \"tabpanel\", aria-selected=\"true\" on the active tab, left/right arrows move between tabs and switch the panel immediately (automatic activation), and Tab moves from the tab list into the panel.",
    wrong: [
      { text: "정렬 탭 만들어 줘", slug: "segmented-control", why: "값만 바꾸는 거라면 세그먼트 컨트롤이 맞다. 탭은 내용 패널을 바꾼다." },
      { text: "상세 내용을 탭처럼 넘겨 보게", slug: "carousel", why: "옆으로 넘기는 캐러셀이 나올 수 있다. 이름표로 고르면 탭이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["role=\"tablist\" 안에 role=\"tab\" 버튼들, 각 탭은 aria-controls로 자기 role=\"tabpanel\"을 가리킨다.", "패널은 aria-labelledby로 탭 이름을 받는다. 보이지 않는 패널은 hidden."],
    aria: ["선택된 탭만 aria-selected=\"true\", 나머지는 false.", "선택된 탭만 tabindex=0, 나머지는 -1(로빙 탭 인덱스)."],
    keyboard: ["Tab: 탭 목록에 들어가면 선택된 탭에 초점, 다시 Tab이면 패널로.", "←/→: 이전·다음 탭(끝에서 처음으로 돈다), Home/End: 처음·마지막 탭."],
  },
  sources: [
    { title: "WAI-ARIA APG — Tabs Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" },
    { title: "Material Design 3 — Tabs", url: "https://m3.material.io/components/tabs/overview" },
  ],
};

export default term;
