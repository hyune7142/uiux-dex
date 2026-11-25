import type { Term } from "../schema";

const term: Term = {
  slug: "coachmark",
  nameKo: "코치마크",
  nameEn: "Coach mark",
  category: "components",
  subcategory: "overlay",
  aliases: ["코치 마크", "코치마크", "coach mark", "coachmark", "coach marks", "사용법 안내", "기능 안내 말풍선", "온보딩 투어", "제품 투어", "product tour", "스포트라이트 안내", "처음 사용 안내", "instructional overlay", "spotlight"],
  tagline: "화면 위에 겹쳐 '여기를 눌러요'를 짚어 주는 사용법 안내",
  summary:
    "처음 쓰는 사람에게 화면 위에 반투명 막을 덮고 실제 버튼 하나를 밝혀 '여기서 ~해요'를 짚어 주는 사용법 안내. 여러 장을 차례로 넘기면 '제품 투어'라고도 한다. 닐슨 노먼 그룹은 사람들이 금방 닫고 잘 읽지 않으므로 짧게, 꼭 필요한 낯선 기능 하나에만 쓰라고 권한다.",
  usage: [
    "몸짓(쓸어 넘기기)처럼 화면만 봐서는 알 수 없는 기능을 처음 한 번 알릴 때.",
    "한 번에 하나, 한두 문장. 5장 넘는 투어는 기억에 남지 않는다 — 건너뛰기를 늘 둔다.",
    "평소 보이는 이름이 없어 안내가 필요하다면 먼저 화면(이름·라벨)을 고친다. 코치마크는 다시 보기 어렵다.",
  ],
  confusables: [
    { slug: "tooltip", diff: "툴팁은 사용자가 올리거나 초점을 줄 때마다 뜨는 이름 한 줄이다. 코치마크는 처음에 앱이 먼저 띄워 기능을 짚어 주고, 닫으면 다시 뜨지 않는다." },
    { slug: "popover", diff: "팝오버는 사용자가 눌러 여는 작은 창이다. 코치마크는 앱이 먼저 띄우고, 나머지 화면을 어둡게 해 한 곳에 눈을 모은다." },
    { slug: "onboarding", diff: "온보딩은 실제 화면에 들어가기 전 여러 장으로 된 따로 된 안내 흐름이다. 코치마크는 실제 화면 위에서 버튼 하나를 가리킨다." },
  ],
  prompts: {
    ko: "처음 들어온 사람에게 코치마크 3장을 보여 줘. 검색·필터·저장 버튼을 차례로 밝히고 나머지는 어둡게, 말풍선에 '1/3' 번호·한 문장 설명·'건너뛰기'·'다음' 버튼. 말풍선은 role=\"dialog\"에 aria-labelledby로 제목 연결, 열리면 '다음'에 초점, Esc는 건너뛰기와 같게, 끝나면 시작 버튼으로 초점을 돌려주고 다시 띄우지 않게 기억해 줘.",
    en: "Show first-time users a 3-step coach mark: highlight the Search, Filter and Save buttons one by one and dim the rest. Each bubble has a '1/3' counter, one sentence, and 'Skip' and 'Next' buttons. Make the bubble role=\"dialog\" labelled by its title, focus 'Next' on open, treat Esc as Skip, return focus to the trigger at the end, and remember not to show it again.",
    wrong: [
      { text: "버튼마다 툴팁으로 설명 달아 줘", slug: "tooltip", why: "마우스를 올려야만 뜨는 이름표가 나와 처음 온 사람이 기능을 알아채지 못한다." },
      { text: "처음 들어오면 안내 팝업 띄워 줘", slug: "popup", why: "화면 가운데 설명 창이 떠 무엇을 가리키는지 알 수 없다. 버튼을 직접 짚으려면 코치마크." },
    ],
  },
  anatomy: {
    markup: [
      "어둡게 덮는 막 + 밝힌 대상 둘레의 빈 구멍(outline·box-shadow) + 대상 옆 말풍선.",
      "말풍선 안: 번호(1/3), 제목·설명, '건너뛰기'·'다음' 버튼.",
    ],
    aria: [
      "말풍선은 role=\"dialog\" + aria-labelledby. 대상은 aria-describedby로 설명과 이어 줄 수 있다.",
      "막을 덮는 동안 뒤 화면은 누를 수 없으므로 초점도 말풍선 안에 둔다.",
    ],
    keyboard: ["열리면 '다음'에 초점, Tab은 말풍선 안에서 돈다. Esc는 건너뛰기와 같고, 끝나면 시작한 곳으로 초점을 돌려준다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Instructional Overlays and Coach Marks for Mobile Apps", url: "https://www.nngroup.com/articles/mobile-instructional-overlay/" },
    { title: "Nielsen Norman Group — Onboarding Tutorials vs. Contextual Help", url: "https://www.nngroup.com/articles/onboarding-tutorials/" },
    { title: "Apple HIG — Onboarding", url: "https://developer.apple.com/design/human-interface-guidelines/onboarding" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "Atlassian Design System — Spotlight (Usage)", url: "https://atlassian.design/components/spotlight/usage" },
  ],
};

export default term;
