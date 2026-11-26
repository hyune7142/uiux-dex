import type { Term } from "../schema";

const term: Term = {
  slug: "material",
  nameKo: "재질",
  nameEn: "Material",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["재질", "머티리얼", "질감", "표면 재질", "material", "materials", "Mica", "Solid material", "standard materials"],
  tagline: "면의 질감 — 불투명·반투명·흐림",
  summary:
    "화면 면의 질감을 디자인 시스템이 이름 붙여 정한 것. 애플 HIG는 '앞쪽과 뒤쪽 요소 사이에 깊이·층·위계를 만드는 시각 효과'라 하고, 배경의 색을 앞쪽으로 비쳐 보이게 해 자리 감각을 지키게 한다고 한다. 플루언트는 '면의 질감'이라 하고 Solid·Mica·Acrylic·Smoke 네 가지를 둔다. 두 시스템 모두 뒤를 가리는 정도가 재질마다 다르다 — 애플은 두꺼운 재질(더 불투명)은 글자 대비에, 얇은 재질(더 반투명)은 뒤 맥락을 보이는 데 좋다고 한다.",
  kinds: {
    parent: "재질",
    children: [
      { name: "Solid (플루언트)", note: "가장 흔한 불투명 재질 — 색과 서로 다른 높이로 영역을 구분" },
      { name: "Mica (플루언트)", note: "불투명, 활성 창이면 바탕 화면 색이 은은하게 물든다" },
      { name: "Acrylic (플루언트)", note: "젖빛 유리 같은 반투명 — 팝오버·메뉴처럼 잠깐 뜨는 면" },
      { name: "Smoke (플루언트)", note: "밑의 화면을 어둡게 눌러 다이얼로그 같은 막는 부품을 강조 — 늘 반투명 검정" },
      { name: "Liquid Glass (애플)", note: "탭 바·사이드바 같은 조작·탐색 층. regular(흐림·밝기 조정)와 clear(매우 투명) 두 변형" },
      { name: "표준 재질 (애플)", note: "내용 층에 쓰는 ultraThin·thin·regular·thick(iOS) — 흐림·비브런시·블렌딩" },
    ],
  },
  usage: [
    "애플: Liquid Glass는 조작·탐색 층에만, 내용 층(앱 배경 등)에는 표준 재질을 쓴다. Liquid Glass를 사용자 정의 컨트롤에 남발하지 않는다. 예외로 내용 층 안의 슬라이더·스위치(sliders·toggles)처럼 잠깐 조작되는 컨트롤은 사람이 조작하는 동안 Liquid Glass 모양이 돼 조작 중임을 강조한다.",
    "애플: 재질은 보이는 색이 아니라 뜻과 쓰임으로 고른다 — 시스템 설정이 모양을 바꿀 수 있다. 재질 위 글자에는 비브런트 색을 쓴다.",
    "플루언트: 기술적 제약을 확인한 뒤 재질을 고른다. Solid·Acrylic·Mica는 라이트·다크 모드를 따르고, Smoke는 따르지 않는다.",
  ],
  confusables: [
    { slug: "glassmorphism", diff: "글래스모피즘은 반투명·흐림 재질을 스타일 이름으로 부르는 말이다. 재질은 불투명한 Solid·Mica까지 포함하는 디자인 시스템의 상위 개념이다." },
    { slug: "elevation", diff: "재질은 면의 질감, 엘리베이션은 면의 높이다. 플루언트 Solid는 색과 높이를 함께 써 영역을 나눈다." },
    { slug: "backdrop", diff: "플루언트의 Smoke 재질이 다이얼로그 뒤를 어둡게 덮는 막 — 이 사전의 백드롭이다. 백드롭은 부품(막) 이름, Smoke는 그 막의 재질 이름이다." },
  ],
  prompts: {
    ko: "윈도우 앱처럼 재질을 나눠 줘: 창 바탕은 불투명(Solid), 오른쪽 클릭 메뉴와 팝오버는 반투명 흐림(Acrylic), 확인 다이얼로그 뒤는 반투명 검정 막(Smoke). 라이트·다크 모드 모두에서 메뉴 글자 대비 4.5:1을 지켜 줘.",
    en: "Assign materials like a Windows app: an opaque (Solid) window background, translucent blurred (Acrylic) context menus and popovers, and a translucent black (Smoke) layer behind confirmation dialogs. Keep 4.5:1 text contrast in menus in both light and dark mode.",
    wrong: [
      { text: "앱 배경 전체를 Liquid Glass로", why: "애플은 Liquid Glass를 내용 층에 쓰지 말고 조작·탐색 요소에만 쓰라고 한다." },
      { text: "글래스모피즘 재질로 다이얼로그 뒤를 덮어", slug: "backdrop", why: "다이얼로그 뒤를 어둡게 덮는 것은 Smoke(백드롭)다. 흐린 유리 판은 다른 재질이다." },
    ],
  },
  anatomy: {
    markup: ["웹에는 '재질' 속성이 따로 없다 — 불투명 바탕, 반투명 바탕 + backdrop-filter, 반투명 막 등으로 흉내 낸다(이 사전의 설명). 애플 HIG는 표준 재질을 SwiftUI·UIKit·AppKit API로 쓰도록 안내한다. 윈도우 앱에서 WinUI가 재질을 그린다는 것은 이 사전의 설명."],
    aria: ["애플은 시스템의 '투명도 줄이기'·'대비 높이기' 설정에 따라 Liquid Glass 모양이 달라질 수 있다고 한다. 재질 위 글자는 비브런트 색으로 대비를 지킨다."],
    keyboard: ["재질은 키보드 동작을 바꾸지 않는다. Smoke처럼 막는 재질 뒤의 화면은 실제로도 조작할 수 없게(inert) 만든다(이 사전의 설명)."],
  },
  sources: [
    { title: "Apple HIG — Materials", url: "https://developer.apple.com/design/human-interface-guidelines/materials" },
    { title: "Fluent 2 — Material", url: "https://fluent2.microsoft.design/material" },
  ],
};

export default term;
