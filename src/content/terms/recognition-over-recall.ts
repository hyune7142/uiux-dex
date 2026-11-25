import type { Term } from "../schema";

const term: Term = {
  slug: "recognition-over-recall",
  nameKo: "회상보다 재인",
  nameEn: "Recognition rather than recall",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["회상보다 재인", "재인과 회상", "재인 대 회상", "recognition rather than recall", "recognition over recall", "recognition vs recall", "recognition and recall"],
  tagline: "떠올리게 하지 말고 보고 고르게 한다",
  summary:
    "사용자가 무언가를 처음부터 떠올리게(회상) 하지 말고, 보이는 것 가운데 알아보게(재인) 하라는 설계 원칙. 닐슨(Jakob Nielsen)의 10가지 사용성 휴리스틱 가운데 하나로, IxDF는 여섯째 원칙이라고 쓴다. NN/g는 재인을 사건·정보를 '익숙하다'고 알아보는 능력, 회상을 기억에서 관련 내용을 꺼내 오는 것으로 나누고, 둘의 차이는 기억을 꺼내는 데 도움이 되는 단서의 수라고 쓴다 — 재인은 단서가 많아 쉽다.",
  usage: [
    "길에서 만난 사람이 낯익은지는 쉽게 알지만 이름을 떠올리기는 어렵다. '허먼 멜빌이 모비 딕을 썼나?'는 재인, '모비 딕을 누가 썼나?'는 회상이다 — 객관식이 주관식보다 쉬운 이유다(NN/g).",
    "재인 쪽 UI: 메뉴(명령을 보고 고름 — 가장 전형적인 재인 인터페이스), 검색 제안(검색어 만들기를 회상에서 재인으로 일부 바꿈), 최근 본 상품·검색 기록·찜 목록, 익숙한 아이콘(NN/g, IxDF). 회상 쪽 UI: 로그인(아이디·비밀번호), 명령어 입력 창, 제스처(NN/g).",
    "앱 첫 실행의 긴 튜토리얼은 외워 두었다가 나중에 떠올리라는 요구라 잘 통하지 않는다 — 필요한 순간의 맥락 도움말이 낫다(NN/g).",
    "재인을 돕는 방법: 정보와 기능을 보이게, 쉽게 닿게 한다(NN/g). 이미 본 것은 방문한 링크 구분·브레드크럼으로 알아보게 한다(Laws of UX — 작업 기억).",
  ],
  confusables: [
    { slug: "working-memory", diff: "작업 기억은 일하는 동안 정보를 붙들어 두는 한정된 자원이고, 회상보다 재인은 그 자원을 덜 쓰게 '보고 고르게' 하는 설계 원칙이다(Laws of UX)." },
    { slug: "combobox", diff: "콤보박스는 입력하면 제안 목록이 뜨는 입력 UI이고, 회상보다 재인은 그런 제안이 왜 좋은지의 원리다 — 검색 제안은 검색어 만들기를 회상에서 재인으로 일부 바꾼다(NN/g)." },
    { slug: "search-field", diff: "검색창은 검색어를 넣는 입력 UI이고, 검색어를 처음부터 만들게 하는 것은 회상이다. 최근 검색·검색 기록을 보여 주면 재인으로 바뀐다(NN/g, IxDF)." },
    { slug: "usability-heuristics", diff: "닐슨의 10가지 사용성 휴리스틱은 이 원칙을 6번째로 담은 10가지 묶음이다(NN/g·IxDF)." },
  ],
  prompts: {
    ko: "검색 화면에 회상보다 재인을 적용해 줘. 검색창에 초점이 가면 최근 검색어 5개를 목록으로 보여 주고(하나씩 지우기 가능), 입력하는 동안에는 자동 완성 제안을 콤보박스 목록으로 띄워 줘. 필터는 기억해서 쳐 넣게 하지 말고 자주 쓰는 값을 칩으로 보여 줘.",
    en: "Apply recognition rather than recall to the search screen: when the search field gets focus, list the last five searches (each removable), show autocomplete suggestions in a combobox listbox while typing, and show common filter values as chips instead of making users type them from memory.",
    wrong: [
      { text: "필터는 사용자가 조건을 직접 입력하게 해 줘", why: "무엇을 칠 수 있는지 떠올려야 하는 회상이다. 고를 수 있는 값을 보여 준다." },
      { text: "처음 켤 때 사용법을 10장짜리 튜토리얼로 다 알려 줘", slug: "onboarding", why: "외워 두었다가 나중에 떠올리라는 요구다. NN/g는 필요한 순간의 맥락 도움말을 권한다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 설계 원칙이다. 화면에서는 메뉴, 제안 목록, 최근 항목, 미리 채운 값, 보이는 선택지로 나타난다."],
    aria: [
      "제안 목록은 콤보박스 패턴(role=combobox + listbox, aria-activedescendant)으로 만들어 화면 낭독기도 알아보고 고르게 한다.",
      "WCAG 3.3.8(접근 가능한 인증, 최소): 로그인에서 기억·옮겨 적기 같은 인지 기능 시험만 요구하지 않는다 — 붙여 넣기·비밀번호 관리자를 막지 않는다.",
    ],
    keyboard: ["제안 목록은 ↑↓로 고르고 Enter로 넣고 Esc로 닫는다(콤보박스 패턴)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Memory Recognition and Recall in User Interfaces", url: "https://www.nngroup.com/articles/recognition-and-recall/" },
    { title: "Interaction Design Foundation — Recognition vs Recall", url: "https://ixdf.org/literature/topics/recognition-vs-recall" },
    { title: "Laws of UX — Working Memory", url: "https://lawsofux.com/working-memory/" },
    { title: "W3C — Understanding SC 3.3.8: Accessible Authentication (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html" },
  ],
};

export default term;
