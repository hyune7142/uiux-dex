import type { Term } from "../schema";

const term: Term = {
  slug: "placeholder",
  nameKo: "플레이스홀더",
  nameEn: "Placeholder",
  category: "components",
  subcategory: "input",
  aliases: ["placeholder", "자리 표시 글자", "입력 힌트", "예시 글자", "흐린 안내 글", "hint text", "입력칸 안 회색 글씨"],
  tagline: "빈 입력칸 안의 흐린 예시 글자, 치면 사라진다",
  summary:
    "입력칸이 비어 있을 때만 그 안에 흐리게 보이는 예시·형식 힌트(placeholder 속성). 글자를 치는 순간 사라지므로 칸의 이름(라벨)을 대신할 수 없다.",
  usage: [
    "형식 예시를 보여 줄 때만 쓴다(예: '예) 010-1234-5678'). 칸 이름은 반드시 라벨로 따로 둔다.",
    "치면 사라져 무엇을 넣는 칸이었는지 잊게 하고, 흐린 글자라 이미 채워진 값으로 착각하기 쉽다(Nielsen Norman Group).",
    "꼭 필요한 안내는 칸 아래 도움말 글로 두어 입력 중에도 보이게 한다.",
  ],
  confusables: [
    { slug: "label", diff: "라벨은 칸 밖에 늘 보이는 칸의 이름이고, 플레이스홀더는 칸 안에 있다가 치면 사라지는 예시다." },
    { slug: "text-field", diff: "텍스트 필드는 입력칸 전체(라벨·칸·도움말·오류)이고, 플레이스홀더는 그 안의 흐린 예시 글자 하나다." },
    { slug: "skeleton", diff: "스켈레톤도 '로딩 플레이스홀더'라고 부르지만, 그건 불러오는 동안 내용 자리에 보여 주는 회색 틀이다." },
  ],
  prompts: {
    ko: "전화번호 입력칸에 placeholder=\"예) 010-1234-5678\"로 형식 예시만 넣어 줘. 칸 이름 '휴대폰 번호'는 칸 위에 <label>로 늘 보이게 따로 두고, 플레이스홀더 글자는 대비 4.5:1 이상으로.",
    en: "Add placeholder=\"e.g. 010-1234-5678\" to the phone field as a format example only. Keep the field name 'Mobile number' as a visible <label> above the field, and give the placeholder text at least 4.5:1 contrast.",
    wrong: [
      { text: "라벨 없이 플레이스홀더로 이름 넣어 줘", slug: "label", why: "치면 이름이 사라지고 화면 낭독기에서도 이름이 불안정하다. 이름은 라벨로 준다." },
      { text: "로딩 플레이스홀더 넣어 줘", slug: "skeleton", why: "입력칸 힌트가 아니라 불러오는 동안의 회색 틀(스켈레톤)이 나온다." },
    ],
  },
  anatomy: {
    markup: ["<input placeholder=\"예) 010-1234-5678\">. 이름은 별도 <label for>.", "치면 사라지는 것이 정상 동작이라 오래 봐야 할 안내는 칸 밖(도움말 글)에 둔다."],
    aria: ["placeholder는 라벨이 없을 때만 이름 대신 쓰일 뿐이라 라벨 대용으로 믿지 않는다(WCAG 3.3.2).", "브라우저 기본 플레이스홀더 색은 흐려 대비가 모자랄 수 있다 — ::placeholder 색을 4.5:1 이상으로."],
    keyboard: ["키 조작은 없다. 입력칸에 초점이 가도 비어 있으면 보이고, 한 글자라도 치면 사라진다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Placeholders in Form Fields Are Harmful", url: "https://www.nngroup.com/articles/form-design-placeholders/" },
    { title: "MDN — placeholder attribute", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/placeholder" },
    { title: "WCAG 2.2 — Understanding 3.3.2 Labels or Instructions", url: "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html" },
  ],
};

export default term;
