import type { Term } from "../schema";

const term: Term = {
  slug: "badge",
  nameKo: "배지",
  nameEn: "Badge",
  category: "components",
  subcategory: "feedback",
  aliases: ["뱃지", "배지", "badge", "알림 숫자", "숫자 배지", "빨간 점", "알림 점", "notification badge", "dot badge", "카운트 배지", "상태 배지", "상태 표시 딱지", "lozenge", "상태 라벨"],
  tagline: "아이콘 귀퉁이의 숫자·점처럼 상태를 알리는 작은 표시",
  summary:
    "아이콘이나 이름 귀퉁이에 붙어 읽지 않은 수('3')나 새 소식(점), 상태('배송 중')를 알리는 작은 표시. 머티리얼 디자인 3은 숫자 없는 작은 점과 숫자를 담은 큰 배지로 나눈다. 보여 주기만 하고 그 자체는 누를 수 없다.",
  usage: [
    "알림·장바구니·메시지 아이콘 위의 읽지 않은 수. 큰 수는 '99+'처럼 줄인다.",
    "목록 행의 '새 글'·'배송 중' 같은 짧은 상태 딱지.",
    "0이면 숨긴다. 계속 떠 있는 배지는 무시하게 되니 정말 새로운 것에만 붙인다.",
  ],
  confusables: [
    { slug: "pulse", diff: "펄스는 투명도가 오르내리며 진행 중을 알리는 움직임이다. 배지 주위가 퍼지며 사라지는 효과는 테일윈드 CSS에서 ping이라 부른다 — 배지는 표시(부품)이고 둘은 거기 거는 움직임이다." },
    { slug: "chip", diff: "칩은 눌러서 거르거나 넣고 빼는 버튼이고, 배지는 숫자·상태를 보여 주기만 한다." },
    { slug: "label", diff: "디자인 시스템에서 상태 딱지를 '라벨'·'태그'라고도 부르지만, 이 사전의 라벨은 입력칸의 이름이다. 상태를 알리는 작은 딱지면 배지라고 말한다." },
    { slug: "social-proof", diff: "사회적 증거는 남들의 선택을 보고 따라 고르는 원리이고, 배지는 그 신호('베스트'·'인기')를 담는 작은 딱지 UI다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 하나만 다른 것이 눈과 기억에 남는 원리이고, 배지는 그 원리로 새 소식·상태를 눈에 띄게 하는 작은 표시다. 배지를 모든 곳에 달면 효과가 사라진다." },
    { slug: "avatar", diff: "아바타는 사람을 나타내는 그림이고, 배지는 그 모서리에 붙는 수·상태 표시다(접속 중 점·알림 수)." },
    { slug: "status-dot", diff: "상태 표시점은 '접속 중'·'장애'처럼 지금 상태를 늘 보여 준다. 배지는 확인하면 없어지는 새 소식·수를 알린다." },
    { slug: "notification-center", diff: "알림 센터는 배지가 달린 종 버튼을 눌러 열리는 알림 목록 자체다. 배지는 안 읽은 수만 알린다." },
    { slug: "tag", diff: "태그는 '디자인'·'모바일'처럼 그 항목의 분류라 계속 붙어 있다. 배지는 숫자·새 소식을 알리고 확인하면 사라진다." },
    { slug: "added-to-cart", diff: "장바구니 담기 확인은 방금 담은 상품과 다음 길을 보여 주는 확인 단계다. 닐슨 노먼 그룹은 장바구니 아이콘 배지만으로는 부족하다며 둘을 함께 쓰라고 한다." },
    { slug: "preattentive-attributes", diff: "전주의 시각 속성은 찾아보기 전에 지각되는 색·모양·위치 같은 성질이고, 배지는 그 성질로 새 소식·상태를 튀게 하는 작은 표시다. 이 사전의 설명: 색만이 아니라 모양·위치로도 튀어야 한다." },
    { slug: "fake-scarcity", diff: "가짜 희소성은 '1개 남음'·'품절 임박' 같은 표시를 실제 재고와 다르게 꾸미는 다크 패턴이다. 배지는 그런 표시를 붙이는 UI일 뿐이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "헤더의 알림 아이콘 버튼 오른쪽 위에 숫자 배지를 달아 줘. 읽지 않은 수를 보여 주고 100 이상은 '99+', 0이면 숨겨. 배지 글자는 aria-hidden으로 두고 버튼 이름을 '알림 3개'처럼 숫자까지 넣어 줘.",
    en: "Put a numeric badge on the top-right of the header's notification icon button. Show the unread count, cap it at '99+', and hide it at 0. Mark the badge text aria-hidden and include the count in the button's accessible name, e.g. 'Notifications, 3 unread'.",
    wrong: [
      { text: "알림 아이콘에 토스트 띄워 줘", slug: "toast", why: "잠깐 떴다 사라지는 알림 띠가 나온다. 아이콘 위에 남아 있는 숫자면 배지." },
      { text: "알림 버튼 옆에 칩 붙여 줘", slug: "chip", why: "누를 수 있는 알약 버튼이 나온다. 수만 알리는 작은 표시면 배지." },
    ],
  },
  anatomy: {
    markup: [
      "아이콘 버튼 안에 position: absolute로 귀퉁이에 둔 작은 <span>. 숫자는 tabular-nums로 폭을 고정한다.",
      "점 배지는 지름 6~8px, 숫자 배지는 높이 16~20px의 알약.",
    ],
    aria: [
      "배지 글자만으로는 무엇의 수인지 모른다 — 버튼 이름에 숫자를 넣고(aria-label=\"알림 3개\") 배지는 aria-hidden.",
      "새 알림이 오는 순간을 알려야 하면 role=\"status\"로 따로 알린다. 색(빨강)만으로 뜻을 전하지 않는다.",
    ],
    keyboard: ["배지 자체에는 키 조작이 없다. 붙어 있는 버튼이 Tab으로 닿고, 그 이름에 수가 들어 있어야 한다."],
  },
  sources: [
    { title: "Material Design 3 — Badges", url: "https://m3.material.io/components/badges/overview" },
    { title: "Nielsen Norman Group — Indicators, Validations, and Notifications", url: "https://www.nngroup.com/articles/indicators-validations-notifications/" },
    { title: "WCAG 2.2 — Understanding 4.1.2 Name, Role, Value", url: "https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html" },
    { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
  ],
};

export default term;
