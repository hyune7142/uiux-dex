import type { Term } from "../schema";

const term: Term = {
  slug: "jakobs-law",
  nameKo: "제이콥의 법칙",
  nameEn: "Jakob's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["제이콥의 법칙", "야콥의 법칙", "제이컵의 법칙", "Jakob's law", "jakobs law", "Jakob's law of internet user experience", "익숙한 관례 따르기", "다른 사이트처럼 동작하기"],
  tagline: "사람들은 다른 사이트에서 익힌 대로 내 사이트도 쓴다",
  summary:
    "사용자는 대부분의 시간을 '다른' 사이트에서 보내므로, 내 사이트도 이미 익숙한 사이트들과 같은 방식으로 동작하길 기대한다는 원리. 제이콥 닐슨(Jakob Nielsen, 2000)이 이름 붙였다. 실험으로 잰 법칙이라기보다 사용성 연구에서 되풀이 관찰된 경험칙이다.",
  usage: [
    "로고를 누르면 첫 화면, 장바구니는 오른쪽 위, 검색은 돋보기, 밑줄 친 파란 글은 링크처럼 사람들이 이미 아는 관례(멘탈 모델)를 따르면 따로 배우지 않고 바로 쓴다(Nielsen Norman Group).",
    "새 디자인으로 바꿀 때는 익숙한 쪽을 한동안 함께 두거나 바뀐 점을 알려 준다 — 사람들은 낯선 방식보다 익숙한 방식을 더 쉽다고 느낀다.",
    "'남들과 똑같이 만들라'는 뜻은 아니다. 관례가 있는 곳(탐색·검색·결제·양식)은 지키고, 차별점은 내용과 기능에서 만든다.",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "심미적 사용성 효과는 보기 좋으면 쓰기 쉽다고 '느끼는' 것이고, 제이콥의 법칙은 익숙한 관례를 따르면 실제로 배우지 않고 바로 쓴다는 것이다." },
    { slug: "hamburger-menu", diff: "햄버거 메뉴는 줄 세 개 아이콘이 '메뉴'로 통하는 대표적인 관례 UI이고, 제이콥의 법칙은 그런 관례를 따라야 하는 이유를 설명하는 원리다." },
    { slug: "mental-model", diff: "멘탈 모델은 시스템이 어떻게 움직일지에 대한 사용자의 머릿속 그림이고, 제이콥의 법칙은 그 그림이 대부분 다른 사이트에서 만들어져 내 사이트도 같게 움직이길 기대한다는 법칙이다(NN/g, Laws of UX)." },
    { slug: "usability-heuristics", diff: "닐슨의 휴리스틱 4번 '일관성과 표준'은 관례를 따르라는 원칙이고, NN/g는 그 설명에서 제이콥의 법칙을 근거로 든다." },
  ],
  prompts: {
    ko: "쇼핑몰 헤더를 제이콥의 법칙대로 만들어 줘. 왼쪽에 로고(누르면 첫 화면), 가운데 검색창, 오른쪽에 로그인·장바구니 아이콘 순서로. 아이콘에는 글자 이름도 같이 달고, 새로운 배치나 아이콘은 쓰지 마.",
    en: "Build the shop header following Jakob's law: logo on the left (links to home), search in the middle, login and cart icons on the right. Give icons visible text labels and avoid novel placements or icons.",
    wrong: [
      { text: "예쁘게만 만들면 쓰기 쉬워 보이겠지", slug: "aesthetic-usability-effect", why: "보기 좋음은 쓰기 쉽다는 '느낌'을 줄 뿐 낯선 배치를 익숙하게 만들지 않는다." },
      { text: "남들과 다르게 메뉴를 원형으로 배치해 줘", why: "관례를 깨는 배치는 사용자가 새로 배워야 해서 처음에는 거의 늘 느려진다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 관례적인 배치(헤더의 로고·검색·장바구니), 표준 요소(<a>는 링크, <button>은 동작, <input type=\"checkbox\">), 익숙한 아이콘으로 나타난다.",
      "브라우저 기본 동작(뒤로 가기, 새 탭으로 열기, 글자 선택)을 막지 않는다 — 사람들이 가장 많이 익힌 관례다.",
    ],
    aria: [
      "표준 HTML 요소와 WAI-ARIA 패턴을 따르면 화면 낭독기 사용자에게도 익숙한 방식으로 읽힌다 — 보조 기술 사용자에게도 관례가 곧 사용법이다.",
      "WCAG 3.2.3·3.2.4: 여러 페이지에 되풀이되는 탐색·요소는 같은 순서, 같은 이름으로 둔다.",
    ],
    keyboard: ["키 조작은 없다. 대신 키보드 관례(Tab 이동, Enter·Space 누름, Esc 닫기, 화살표로 목록 이동)를 그대로 지킨다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Jakob's Law of Internet User Experience (video)", url: "https://www.nngroup.com/videos/jakobs-law-internet-ux/" },
    { title: "Nielsen Norman Group — End of Web Design (Jakob Nielsen, 2000)", url: "https://www.nngroup.com/articles/end-of-web-design/" },
    { title: "Laws of UX — Jakob's Law", url: "https://lawsofux.com/jakobs-law/" },
  ],
};

export default term;
