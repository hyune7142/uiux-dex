import type { Term } from "../schema";

const term: Term = {
  slug: "read-only-state",
  nameKo: "읽기 전용 상태",
  nameEn: "Read-only state",
  category: "components",
  subcategory: "states",
  aliases: ["읽기 전용", "읽기전용", "보기 전용", "수정 불가", "read-only", "readonly", "read only", "read-only state", ":read-only", "aria-readonly"],
  tagline: "볼 수는 있지만 바꿀 수는 없는 입력",
  summary:
    "내용을 보고 고를·복사할 수는 있지만 바꿀 수는 없는 상태. 카본: '읽기 전용 상태는 사용자가 컴포넌트 내용을 바꾸지 않고 검토하게 한다' — 켜지면 사용자가 고칠 수 있는 컴포넌트에만 쓰고, 그 데이터는 앱의 처리에 그대로 쓰인다. WAI-ARIA 1.2 aria-readonly: '편집할 수 없지만 그 밖의 조작은 된다' — 비활성과 대비된다. MDN: disabled와 readonly의 차이는 읽기 전용 컨트롤은 여전히 동작하고 초점을 받는 반면, 비활성 컨트롤은 초점을 받지 못하고 폼과 함께 제출되지 않는다는 것.",
  table: {
    head: ["구분", "읽기 전용 (readonly)", "비활성 (disabled)"],
    rows: [
      ["Tab 초점", "받는다", "받지 않는다"],
      ["글 고르기·복사", "된다", "안 된다(이 사전의 체험)"],
      ["폼 제출", "값이 함께 간다", "제출되지 않는다"],
      ["글자 색", "기본 상태와 같게, 4.5:1 이상(카본)", "흐리게(카본: 글자 25% 불투명도)"],
      ["화면 낭독기", "읽는다", "카본 기본 비활성: 읽지 않는다"],
    ],
  },
  usage: [
    "카본이 드는 세 경우: 앱 처리가 끝날 때까지 잠깐 못 고치게 할 때, 동시에 고칠 수 있는 사람 수를 제한할 때(잠금), 권한상 보기만 되고 고치기는 안 될 때.",
    "카본: 원래 켜짐(enabled) 상태가 없는 컴포넌트로 고정된 정보를 보여 주는 데 쓰지 않는다. 사용자가 읽어야 하는 내용이면 비활성 대신 읽기 전용을 쓴다.",
    "카본 모습: 입력칸 바탕을 투명하게, 테두리는 약하게, 글자 색은 그대로, 아이콘은 남기되 누를 수 없는 색과 커서로. 호버·밑줄 같은 상호작용 단서는 없앤다.",
    "키보드로 닿을 수 있어야 한다 — 카본: 'The component should remain navigable with a keyboard.'",
  ],
  confusables: [
    { slug: "disabled-state", diff: "비활성은 초점도 받지 않고 제출되지 않으며 흐리게 보인다. 읽기 전용은 초점·복사·제출이 되고 글자 색도 그대로다(MDN·카본)." },
    { slug: "text-field", diff: "텍스트 필드는 글자를 쳐서 넣는 컴포넌트이고, 읽기 전용은 그 칸이 가질 수 있는 상태 하나다(readonly 속성)." },
    { slug: "tag", diff: "이 사전의 '읽기 전용 태그'는 누를 수 없는 이름표 종류라는 뜻이다. 읽기 전용 상태는 원래 고칠 수 있는 입력을 잠깐·권한상 고치지 못하게 한 상태다(카본)." },
  ],
  prompts: {
    ko: "주문 상세 화면의 '받는 사람 주소' 입력칸을 결제가 끝나면 readonly로 바꿔 줘. 글자 색은 그대로 두고(4.5:1), 바탕은 투명하게, 테두리는 연하게. Tab으로 닿고 복사할 수 있게 두고, 폼을 보낼 때 값도 함께 가게 해 줘.",
    en: "After payment, switch the 'Shipping address' field on the order details screen to readonly. Keep the text color (4.5:1), make the background transparent and the border subtle. Keep it reachable by Tab and copyable, and keep its value in the form submission.",
    wrong: [
      { text: "주소 칸 비활성으로 해 줘", slug: "disabled-state", why: "disabled가 붙어 흐려지고, Tab도 안 가고 복사도 안 되며, 폼을 보낼 때 값이 빠진다(MDN). 보기만 하게 하려면 '읽기 전용'." },
      { text: "주소를 그냥 글로 보여 줘", why: "카본은 켜짐 상태가 없는 고정 정보를 보여 주는 데 읽기 전용을 쓰지 말라고 한다 — 고칠 수 있던 칸을 잠그는 것인지 먼저 정한다." },
    ],
  },
  anatomy: {
    markup: ["<input readonly> · <textarea readonly>. readonly는 글자를 넣는 컨트롤(텍스트·검색·이메일·날짜·숫자 등 input과 textarea)에만 통하고 select·button에는 관계없다(MDN).", "CSS :read-only는 사용자가 편집할 수 없는 요소에 맞는다(MDN)."],
    aria: ["직접 만든 위젯은 aria-readonly=\"true\" — 편집은 안 되지만 그 밖의 조작은 된다(WAI-ARIA 1.2)."],
    keyboard: ["Tab으로 초점이 가고, 화살표로 글 안을 움직이며 고르고 복사할 수 있다. 글자를 쳐도 바뀌지 않는다."],
  },
  sources: [
    { title: "Carbon Design System — Read-only states", url: "https://carbondesignsystem.com/building-blocks/core/patterns/read-only-states/" },
    { title: "Carbon Design System — Disabled states (Read-only)", url: "https://carbondesignsystem.com/building-blocks/core/patterns/disabled-states/" },
    { title: "W3C — WAI-ARIA 1.2: aria-readonly", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-readonly" },
    { title: "MDN — HTML attribute: readonly", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly" },
    { title: "MDN — :read-only", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:read-only" },
  ],
};

export default term;
