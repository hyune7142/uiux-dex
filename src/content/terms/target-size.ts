import type { Term } from "../schema";

const term: Term = {
  slug: "target-size",
  nameKo: "최소 터치 영역",
  nameEn: "Target size",
  category: "ux-principles",
  subcategory: "accessibility",
  aliases: ["최소 터치 영역", "터치 영역", "target size", "touch target size", "tap target", "minimum control size"],
  tagline: "누르는 곳은 손가락·포인터에 맞게 크게",
  summary:
    "누르는(클릭하는) 영역이 너무 작거나 서로 붙어 있으면 옆 것을 잘못 누르기 쉽다 — 손 떨림·경직 등 손 쓰기가 어려운 사람에게 특히 그렇다(W3C). 그래서 출처마다 최소 크기를 정해 둔다(아래 표). 단위가 서로 달라 그대로 비교되지 않는다: W3C는 CSS 픽셀, 애플은 포인트(pt), 안드로이드는 dp, NN/g는 실제 화면 위의 물리 크기(cm)다.",
  table: {
    head: ["출처", "기준", "조건·예외 (원문대로)"],
    rows: [
      ["WCAG 2.2 — 2.5.8 Target Size (Minimum), AA", "포인터 입력 대상 24×24 CSS px 이상", "예외 5가지: 간격(24px보다 작은 대상은 각 대상의 경계 상자 가운데에 지름 24 CSS px 원을 놓았을 때 그 원이 다른 대상이나 다른 작은 대상의 원과 겹치지 않으면 됨), 같은 기능의 다른 컨트롤이 같은 페이지에 있음, 문장 속 링크처럼 글줄 높이에 묶인 대상, 브라우저가 정하고 작성자가 바꾸지 않은 컨트롤, 그 모양이 꼭 필요하거나 법으로 정해진 경우"],
      ["WCAG 2.2 — 2.5.5 Target Size (Enhanced), AAA", "포인터 입력 대상 44×44 CSS px 이상", "예외: 같은 페이지에 44×44 이상인 같은 링크·컨트롤이 있음, 문장·글 덩어리 속, 브라우저가 정한 컨트롤, 그 모양이 꼭 필요한 경우 (간격 예외는 없음)"],
      ["애플 HIG — Accessibility", "iOS·iPadOS 기본 컨트롤 크기 44×44pt, 최소 28×28pt", "컨트롤 사이 간격도 크기만큼 중요 — 테두리 있는 요소 둘레에 약 12pt, 테두리 없는 요소는 보이는 가장자리 둘레에 약 24pt 여백"],
      ["안드로이드 — Make apps more accessible", "터치 대상 48dp×48dp 이상 (클수록 좋음)", "마우스·트랙패드처럼 정밀한 입력이면 더 작아도 됨"],
      ["NN/g — Touch Targets on Touchscreens", "1cm×1cm (0.4in×0.4in) 이상 — 실제 화면 위 물리 크기", "Parhi·Karlson·Bederson(2006) 연구 근거. 크기가 먼저, 그다음 간격. 걸으면서 쓰는 앱·주요 버튼·아이·노인은 더 크게"],
    ],
  },
  usage: [
    "WCAG 2.5.8의 24px는 터치만이 아니라 마우스·트랙패드·스타일러스까지 모든 포인터 입력을 다루기 때문에 터치용 권장값보다 작게 정했다 — 실제 많이 쓰는 사이트들의 평균 대상 크기를 보고 고른 값이다(W3C). 최소 크기를 못 맞추면 간격으로 통과할 수 있지만, 중요한 링크·컨트롤은 더 엄격한 2.5.5를 목표로 하라고 권한다.",
    "24×24 CSS px라는 것은 대상 안에 가로세로 축에 맞춘 24×24 정사각형을 그릴 수 있다는 뜻이다(W3C).",
    "작은 대상은 누르는 데 오래 걸린다 — 피츠의 법칙(대상까지 가는 시간은 거리와 크기에 달림). 너무 붙어 있으면 옆 것을 누르는 실수가 는다(NN/g).",
    "보기-누르기 비대칭(NN/g): 보기에는 충분히 크지만 누르기에는 너무 작은 것 — 아이폰식 캐러셀 점 표시가 흔한 예.",
    "이 기준은 포인터 입력용이다. 키보드로는 크기와 상관없이 Tab으로 가서 누를 수 있다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "fitts-law", diff: "피츠의 법칙은 대상이 작고 멀수록 누르는 데 오래 걸린다는 법칙이고, 최소 터치 영역은 그 크기의 아래 기준을 정한 접근성 요구다. NN/g는 작은 터치 대상이 느린 이유로 피츠의 법칙을 든다." },
    { slug: "icon-button", diff: "아이콘 버튼은 그림이 작아 누르는 영역도 작아지기 쉬운 UI다. 보이는 아이콘은 작아도 누르는 영역(패딩 포함)을 기준 크기 이상으로 둔다 — 이 사전의 설명." },
    { slug: "density", diff: "밀도는 간격을 줄여 더 많이 담는 것이고, 최소 터치 영역은 그래도 지켜야 할 크기 하한이다 — 머티리얼 3: 터치 영역이 48×48 아래가 되는 축소는 기본값으로 쓰지 말고 조심해서 쓴다." },
  ],
  prompts: {
    ko: "모바일 목록의 아이콘 버튼(즐겨찾기·공유·더 보기)이 너무 작아. 아이콘은 20px 그대로 두고 누르는 영역은 패딩으로 44×44 CSS px 이상, 버튼 사이 간격은 8px 이상으로 해 줘. 데스크톱에서도 최소 24×24는 지켜 줘.",
    en: "The icon buttons (favorite, share, more) in the mobile list are too small. Keep the 20px icons but pad the hit area to at least 44×44 CSS px with at least 8px between buttons, and keep at least 24×24 on desktop too.",
    wrong: [
      { text: "아이콘을 48px로 키워 줘", why: "그림을 키울 필요는 없다. 누르는 영역(패딩 포함)이 기준 크기면 된다 — 기준은 대상의 크기다." },
      { text: "WCAG는 모든 버튼이 44×44여야 한다고 해", why: "44×44는 AAA 기준(2.5.5)이다. AA 기준(2.5.8)은 24×24이고 간격 등 예외가 있다." },
    ],
  },
  anatomy: {
    markup: ["보이는 그림보다 누르는 영역을 크게 하려면 버튼 자체에 min-width·min-height나 패딩을 준다(가상 요소로 넓히기보다 단순하다 — 이 사전의 설명)."],
    aria: ["크기는 화면 낭독기와 상관없지만, 작은 아이콘 버튼일수록 이름(aria-label)이 빠지기 쉬우니 함께 확인한다."],
    keyboard: ["키보드 사용자는 크기와 상관없이 Tab으로 닿는다 — 대신 초점 윤곽이 작은 대상에서도 잘 보이게 한다."],
  },
  sources: [
    { title: "W3C — Understanding SC 2.5.8: Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
    { title: "W3C — Understanding SC 2.5.5: Target Size (Enhanced)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html" },
    { title: "Apple Human Interface Guidelines — Accessibility", url: "https://developer.apple.com/design/human-interface-guidelines/accessibility" },
    { title: "Android Developers — Make apps more accessible", url: "https://developer.android.com/guide/topics/ui/accessibility/apps" },
    { title: "Nielsen Norman Group — Touch Targets on Touchscreens", url: "https://www.nngroup.com/articles/touch-target-size/" },
  ],
};

export default term;
