import type { Term } from "../schema";

const term: Term = {
  slug: "permission-priming",
  nameKo: "권한 요청 사전 안내",
  nameEn: "Permission priming / Pre-permission screen",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["권한 사전 안내", "권한 요청 안내", "권한 안내 화면", "프라이밍", "사전 권한 안내", "알림 허용 안내", "위치 권한 안내", "permission priming", "pre-permission", "pre-alert screen", "permission rationale", "educational UI", "soft ask"],
  tagline: "시스템 권한 창 직전에 왜 필요한지 앱이 먼저 설명하는 화면",
  summary:
    "알림·위치·카메라 같은 시스템 권한 창을 띄우기 직전에, 앱이 자기 화면으로 그 권한이 왜 필요한지 먼저 설명하는 흐름. ui-patterns.com(Permission Priming)은 시스템 창은 맥락을 주지 않고 한 번 거절하면 다시 묻기 어렵다는 문제에 대해, 권한이 주는 이득을 한 문장으로 설명하는 앱 화면을 먼저 보이고 그다음 시스템 창을 띄우라고 한다. 앱을 켤 때가 아니라 그 권한이 필요한 기능에 손을 뻗을 때 묻고, '나중에' 같은 두 번째 선택지를 두어 거절해도 계속 쓰게 하며, 시스템 창을 흉내 내지 말라고 한다. 애플 휴먼 인터페이스 가이드라인(Privacy의 Pre-alert screens 절)은 꼭 필요할 때 시스템 창 전에 앱 화면을 보일 수 있다고 하되, 버튼은 시스템 창을 여는 것 하나만 두고 'Allow' 대신 'Continue'·'Next' 같은 이름을 쓰며, 시스템 창을 보지 않고 떠나는 닫기·취소 같은 동작은 넣지 말라고 한다. 안드로이드 개발자 문서(Request runtime permissions)는 이것을 교육용 UI(educational UI)라 부르고, 그 기능을 쓰기 시작할 때 맥락 속에서 묻고, 시스템이 근거를 보이라고 할 때(shouldShowRequestPermissionRationale) 무슨 데이터를 왜 쓰는지 설명하며, 교육용 UI 흐름에는 늘 취소할 방법을 두라고 한다. 앱 화면에 빠져나갈 선택지를 둘지는 애플과 다른 두 곳의 권고가 서로 다르다.",
  usage: [
    "알림·위치·카메라처럼 시스템 권한이 필요한 기능을 사용자가 처음 쓰려 할 때(ui-patterns.com·안드로이드·애플 HIG 모두 '필요할 때 묻기').",
    "이득을 한 문장으로('팀이 답장하면 알려 드려요'). 권한을 거절해도 그 기능 없이 계속 쓰게 한다(안드로이드).",
    "앱 화면의 버튼 수는 플랫폼마다 다르다: 애플 HIG는 '계속' 하나, 안드로이드·ui-patterns.com은 취소·'나중에'도 둔다. 만드는 플랫폼의 지침을 따른다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "dialog", diff: "다이얼로그는 대화를 나누는 창이라는 부품 이름이다. 권한 요청 사전 안내는 시스템 권한 창 앞에 오는 앱의 설명 화면과 그 순서를 말한다. 시스템 권한 창은 운영체제가 그리며 앱이 모양을 바꿀 수 없다(ui-patterns.com)." },
    { slug: "onboarding", diff: "온보딩은 처음 쓰는 사람에게 앱 전반을 안내한다. 권한 요청 사전 안내는 권한이 필요한 기능을 쓰려는 순간에 그 권한 하나의 이유를 설명한다 — 애플 HIG는 앱이 돌아가는 데 꼭 필요한 경우가 아니면 앱을 켤 때 권한을 묻지 말라고 한다." },
    { slug: "priming", diff: "점화 효과(프라이밍)는 먼저 본 자극이 다음 반응을 기울이는 심리 현상이고, 권한 요청 사전 안내는 권한 창 앞에 이유를 설명하는 화면 흐름의 이름이다. 같은 낱말(priming)을 쓴다. 이 사전의 출처는 둘의 관계를 다루지 않는다." },
    { slug: "reciprocity-principle", diff: "상호성 원리는 먼저 가치를 준 뒤 요청하라는 원리이고, 권한 요청 사전 안내는 권한 창 앞에 이유를 설명하는 화면이다. NN/g는 앱을 써 보기도 전에 알림·위치 권한을 묻지 말고 필요한 순간에 물으라고 쓴다." },
    { slug: "nagging", diff: "반복 간섭은 거절한 뒤에도 같은 요청을 계속 다시 묻는 다크 패턴이다. NN/g는 모바일 앱 권한 요청이 거듭 뜨는 것을 그 예로 든다 — 사전 안내는 필요한 순간 한 번이다." },
  ],
  prompts: {
    ko: "'답장 알림 켜기'를 누르면 권한 요청 사전 안내 화면을 보여 줘. 제목 '팀이 답장하면 알려 드릴까요?', 한 문장 설명, 버튼 '계속'(‘허용’이라고 쓰지 말 것) — 누르면 그때 시스템 알림 권한 요청을 불러. 거절되면 '알림 없이 계속 써요. 설정에서 언제든 켤 수 있어요'를 보이고 기능은 그대로 쓰게 해 줘.",
    en: "When 'Turn on reply notifications' is pressed, show a permission priming screen: heading 'Want to know when your team replies?', one sentence of explanation and a 'Continue' button (don't label it 'Allow') that only then calls the system notification permission request. If denied, show 'You can keep using it without notifications — turn them on any time in Settings' and keep the feature usable.",
    wrong: [
      { text: "앱 켜자마자 알림 권한 물어봐 줘", slug: "onboarding", why: "첫 실행 흐름에서 이유 없이 권한을 묻게 된다. 기능을 쓰려는 순간 이유를 먼저 설명하려면 '권한 요청 사전 안내'라고 말한다." },
      { text: "알림 허용 창 만들어 줘", slug: "dialog", why: "시스템 권한 창을 흉내 낸 앱 창이 나올 수 있다 — ui-patterns.com과 애플 HIG가 피하라는 것. '시스템 창 전에 보이는 설명 화면'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "기능 버튼('답장 알림 켜기') → 앱의 안내 영역(<h3> 이득, <p> 한 문장, '계속' <button>[, 플랫폼에 따라 '나중에' <button>]) → 시스템 권한 창(운영체제가 그림).",
    ],
    aria: [
      "이 사전의 체험: 안내 영역이 열리면 그 제목으로 초점을 옮기고, 끝나면 기능 버튼으로 돌려준다. 결과는 role=\"status\"로 읽는다.",
      "이 사전의 체험의 '시스템 권한 창'은 모형이다 — 실제 권한을 묻지 않는다.",
    ],
    keyboard: ["Tab으로 '계속'(과 '나중에')에 가서 Enter·Space."],
  },
  sources: [
    { title: "ui-patterns.com — Permission Priming", url: "https://ui-patterns.com/patterns/PermissionPriming" },
    { title: "Apple Human Interface Guidelines — Privacy (Pre-alert screens, windows, or views)", url: "https://developer.apple.com/design/human-interface-guidelines/privacy" },
    { title: "Android Developers — Request runtime permissions", url: "https://developer.android.com/training/permissions/requesting" },
  ],
};

export default term;
