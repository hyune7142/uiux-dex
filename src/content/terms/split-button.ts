import type { Term } from "../schema";

const term: Term = {
  slug: "split-button",
  nameKo: "분할 버튼",
  nameEn: "Split button",
  category: "components",
  subcategory: "action",
  aliases: ["스플릿 버튼", "나뉜 버튼", "드롭다운 버튼", "화살표 붙은 버튼", "split button", "split dropdown button"],
  tagline: "기본 동작 버튼 + 다른 방법을 고르는 ▾",
  summary:
    "한 덩어리처럼 붙은 두 버튼. 왼쪽은 가장 자주 쓰는 기본 동작을 바로 실행하고, 오른쪽 ▾ 버튼은 비슷한 다른 방법(다른 이름으로 저장, 예약 보내기 등)을 메뉴로 펼친다. 왼쪽만 누르면 한 번에 끝나서 빠르고, 필요할 때만 다른 방법을 고른다. 머티리얼 디자인 3에 '분할 버튼'으로 있고, 접근성 구조는 '버튼 + 메뉴 버튼' 두 개다.",
  usage: [
    "'보내기 / 예약 보내기', '병합 / 스쿼시 병합'처럼 같은 일의 변형이 있고 하나를 훨씬 자주 쓸 때.",
    "▾ 메뉴에는 기본 동작과 같은 종류의 일만 넣는다. 관련 없는 동작은 따로 메뉴 버튼으로.",
    "기본 동작이 정해지지 않았으면(매번 골라야 하면) 그냥 메뉴 버튼이 맞다.",
  ],
  confusables: [
    { slug: "button-group", diff: "버튼 그룹은 동작 버튼 여럿이 같은 무게로 늘 보인다. 분할 버튼은 기본 동작 하나에 나머지를 여는 ▾를 붙인다." },
    { slug: "menu-button", diff: "메뉴 버튼은 누르면 메뉴만 펼친다. 분할 버튼은 왼쪽을 누르면 기본 동작이 바로 실행되고, 오른쪽 ▾만 메뉴를 연다." },
    { slug: "button", diff: "버튼은 동작 하나. 분할 버튼은 기본 동작 버튼에 다른 방법을 고르는 ▾ 버튼을 붙인 묶음이다." },
    { slug: "segmented-control", diff: "세그먼트 컨트롤도 붙은 버튼처럼 보이지만 칸 중 하나를 '고르는' 입력이다. 분할 버튼의 두 칸은 실행과 메뉴 열기라는 서로 다른 일을 한다." },
  ],
  prompts: {
    ko: "메일 쓰기 화면에 분할 버튼을 만들어 줘. 왼쪽 '보내기'는 바로 보내고, 오른쪽 ▾(aria-label=\"보내기 옵션\", aria-haspopup=\"menu\", aria-expanded)는 '예약 보내기·임시 저장' 메뉴를 펼친다. 메뉴는 WAI-ARIA 메뉴 버튼 패턴으로 ↑/↓·Enter·Esc가 되게, 두 버튼은 붙어 보이되 Tab은 따로 멈추게.",
    en: "Add a split button to the compose screen. The left 'Send' sends immediately; the right ▾ (aria-label=\"Send options\", aria-haspopup=\"menu\", aria-expanded) opens a 'Schedule send / Save draft' menu following the WAI-ARIA menu button pattern (↑/↓, Enter, Esc). The two look joined but are separate Tab stops.",
    wrong: [
      { text: "보내기 드롭다운 버튼", slug: "menu-button", why: "누르면 메뉴만 펼치는 메뉴 버튼이 나와 '보내기'에 두 번 눌러야 한다. 기본 동작이 바로 되면 '분할 버튼'." },
      { text: "보내기 세그먼트", slug: "segmented-control", why: "칸 중 하나를 고르는 입력이 나온다. 실행 + 다른 방법 메뉴면 '분할 버튼'." },
    ],
  },
  anatomy: {
    markup: ["<div role=\"group\" aria-label=\"보내기\"> 안에 <button>보내기</button> + <button aria-haspopup=\"menu\">▾</button> + role=\"menu\" 목록.", "둘은 모서리만 붙여 한 덩어리처럼 그린다. 사이에 얇은 선을 둔다."],
    aria: ["▾ 버튼에 이름(aria-label='보내기 옵션')과 aria-expanded.", "메뉴는 role=\"menu\" / \"menuitem\". 기본 동작 버튼은 보통 버튼."],
    keyboard: ["Tab: 기본 버튼 → ▾ 버튼 순서로 각각 멈춤.", "▾에서 Enter·Space·↓로 메뉴 열기, ↑/↓ 이동, Enter 실행, Esc로 닫고 ▾로 초점."],
  },
  sources: [
    { title: "Material Design 3 — Split button", url: "https://m3.material.io/components/split-button/overview" },
    { title: "WAI-ARIA APG — Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
  ],
};

export default term;
