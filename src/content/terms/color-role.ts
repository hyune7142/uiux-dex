import type { Term } from "../schema";

const term: Term = {
  slug: "color-role",
  nameKo: "색 역할",
  nameEn: "Color roles",
  category: "style",
  subcategory: "color",
  aliases: ["색 역할", "컬러 롤", "색 토큰 역할", "역할 색", "의미 기반 색", "color roles", "color role", "semantic color tokens", "role-based color"],
  tagline: "색을 값이 아니라 쓰임의 이름으로 부른다",
  summary:
    "'파랑 #0066cc' 대신 '주 동작 색', '배경 색', '오류 색'처럼 쓰임(역할)의 이름으로 색을 정하고 부르는 방법. 머티리얼 3는 색 역할을 '색칠 놀이 그림의 번호'에 비유하며 'UI 요소와 어느 색이 어디로 가는지를 잇는 결합 조직'이라 하고, 26개 표준 역할을 primary·secondary·tertiary·error·surface·outline 여섯 묶음으로 나눈다. 애틀래시안은 '색 역할은 색 뒤의 의도를 설명한다'며 neutral·brand·information·success·warning·danger·discovery·accent·inverse·input 역할을 둔다. 카본은 역할을 '토큰에 배정된 색의 체계적인 쓰임'이라 하고 '역할은 테마 사이에서 바뀔 수 없다'고 쓴다 — 테마(라이트·다크)가 바뀌면 값만 바뀐다. 애플 HIG도 동적 시스템 색은 '겉모습이나 색 값이 아니라 목적으로 의미가 정의된다'고 한다.",
  table: {
    head: ["출처", "역할 이름의 예", "나누는 기준"],
    rows: [
      ["머티리얼 3", "primary · secondary · tertiary · error · surface · outline (+ on-, container)", "강조 정도와 쓰임. 'on'은 짝이 되는 바탕 위 글자·아이콘 색"],
      ["애틀래시안", "neutral · brand · information · success · warning · danger · discovery · accent · inverse · input", "색 뒤의 의도. 여기에 강조 수준과 상호작용 상태가 덧붙는다"],
      ["카본", "$background · $layer · $text-primary · $border-subtle · $support-error", "적용 대상(배경·글자·테두리) + 그 안의 역할(+ 상태)"],
      ["애플 HIG", "label · link · separator, 배경 위계별 색", "목적(배경 위계·앞쪽 내용)"],
    ],
  },
  usage: [
    "색을 정할 때 hex 값부터 고르지 않고 역할 이름(토큰)을 고른다 — 애틀래시안은 '특정 색조나 값을 고르는 대신 디자인 토큰을 고른다'고 하고, 카본은 토큰 이름에 역할이 드러나게 짓는다($text-secondary는 테마에 따라 Gray 70 또는 Gray 30).",
    "라이트·다크를 함께 지원할 때: 역할은 그대로 두고 테마마다 값만 바꾼다(카본: 역할은 테마 사이에서 바뀌지 않는다).",
    "머티리얼 3는 역할 짝(예: primary와 on primary)이 최소 3:1 대비를 갖도록 만들었다고 하고, '보기 좋으라고 역할을 바꾸는 것은 조심하라'고 한다.",
    "애플 HIG: 동적 시스템 색의 의미를 바꿔 쓰지 않는다 — 예: separator 색을 글자 색으로, secondaryLabel 색을 배경 색으로 쓰지 않는다.",
  ],
  confusables: [
    { slug: "primary-color", diff: "주색·보조색은 색 역할 중 '얼마나 강조할지'에 따른 몇 가지(primary·secondary·tertiary)다. 색 역할은 그것을 포함해 배경·글자·테두리·오류까지 모든 색을 쓰임으로 부르는 체계 전체다." },
    { slug: "semantic-color", diff: "시맨틱 색(상태 색)은 성공·경고·오류처럼 '정보의 뜻'을 가진 몇 가지 역할이다. 색 역할은 뜻이 없는 배경·테두리 역할까지 포함한 더 큰 틀이다." },
    { slug: "brand-color", diff: "브랜드 색은 제품을 알아보게 하는 특정 색이고, 색 역할은 그 색을 어디에 쓰는지 정하는 이름표다 — 애틀래시안은 brand를 역할 하나로 둔다." },
    { slug: "neutral-color", diff: "중립색은 검정·흰색·회색 같은 색의 무리(팔레트)이고, 색 역할은 그 회색을 '배경'·'보조 글자'처럼 어디에 쓸지 붙인 이름이다." },
    { slug: "accent-color", diff: "강조색은 출처마다 뜻이 다른 이름 하나이고(머티리얼 3에선 primary·secondary·tertiary를 묶어 부르는 말, 애틀래시안에선 뜻 없는 장식 색 역할), 색 역할은 그런 이름들을 담는 체계다." },
    { slug: "color-palette", diff: "색 팔레트는 고를 수 있는 색의 모음(재료)이고, 색 역할은 그 재료 중 무엇을 어느 자리에 쓰는지 정한 규칙이다. 카본: 테마가 값을 정하고, 토큰이 역할을 정한다." },
    { slug: "design-tokens", diff: "디자인 토큰은 색·간격·글자 등 디자인 값에 이름을 붙여 저장하는 방법이고, 색 역할은 그중 색을 쓰임으로 부르는 체계다 — 머티리얼 3는 색 역할을 토큰으로 구현한다." },
  ],
  prompts: {
    ko: "색을 hex로 직접 쓰지 말고 역할 이름의 CSS 변수로 정리해 줘: --color-primary(주 동작), --color-on-primary(그 위 글자), --color-surface(배경), --color-on-surface(본문 글자), --color-outline(테두리), --color-error. 라이트·다크는 같은 이름에 값만 바꾸고, 짝마다 대비가 4.5:1 이상인지 확인해 줘.",
    en: "Replace hard-coded hex values with role-named CSS variables: --color-primary (main action), --color-on-primary (text on it), --color-surface (background), --color-on-surface (body text), --color-outline (borders), --color-error. Keep the names across light and dark and only swap values, and check each pair reaches 4.5:1.",
    wrong: [
      { text: "파란색 변수 --blue-500을 버튼에 써 줘", why: "값의 이름이라 다크 모드나 브랜드 변경 때 '파랑'이 아닌 색을 넣으면 이름이 거짓말이 된다. 쓰임의 이름(--color-primary)으로 말한다(카본: 역할은 테마 사이에서 바뀌지 않는다)." },
      { text: "주색만 정해 줘", slug: "primary-color", why: "주색 하나만 나오고 배경·글자·테두리·오류 색은 빠진다. 전체 체계가 필요하면 '색 역할'로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "이 사전의 설명: :root에 역할 이름의 변수(--color-surface 등)를 두고, 다크 테마 선택자에서 같은 이름의 값만 바꾼다. 컴포넌트는 변수 이름만 쓴다.",
      "머티리얼 3: 'on'으로 시작하는 역할은 짝이 되는 바탕 색 위의 글자·아이콘 색, 'container'는 버튼 같은 앞쪽 요소의 채움 색(글자·아이콘에는 쓰지 않음).",
    ],
    aria: ["역할 짝(바탕과 그 위 글자)마다 대비를 확인한다. 애틀래시안은 24px 미만 글자 4.5:1, 그 이상 글자와 꼭 필요한 UI 3:1을 지킨다고 쓴다."],
    keyboard: ["색 체계라 키보드 동작은 바뀌지 않는다. 초점 표시도 역할(애틀래시안 color.border.focused, 카본 $focus)로 정해 테마마다 보이게 한다."],
  },
  sources: [
    { title: "Material Design 3 — Color roles", url: "https://m3.material.io/styles/color/roles" },
    { title: "Atlassian Design — Color", url: "https://atlassian.design/foundations/color" },
    { title: "Carbon Design System — Color overview", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "Apple HIG — Color", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
  ],
};

export default term;
