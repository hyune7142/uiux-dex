import type { Term } from "../schema";

const term: Term = {
  slug: "label",
  nameKo: "라벨",
  nameEn: "Label",
  category: "components",
  subcategory: "input",
  aliases: ["레이블", "label", "form label", "입력칸 이름", "필드 이름", "칸 제목"],
  tagline: "입력칸에 붙어 늘 보이는 그 칸의 이름",
  summary:
    "입력칸이 무엇을 받는지 알려 주는 이름 글. 칸 밖(보통 위)에 늘 보이고 <label for>로 칸과 이어져, 화면 낭독기가 칸 이름으로 읽고 라벨을 눌러도 그 칸이 선택된다.",
  usage: [
    "모든 입력칸·선택 상자·스위치에 하나씩. 보이는 글자가 곧 접근성 이름이 되게 한다(WCAG 2.5.3).",
    "라벨을 누르면 칸으로 초점이 가서 누를 자리가 넓어진다 — 작은 선택 상자에서 특히 쓸모 있다.",
    "형식 예시는 플레이스홀더나 도움말 글에, 이름은 라벨에. 둘을 한 글자에 몰지 않는다.",
  ],
  confusables: [
    { slug: "fieldset", diff: "필드셋의 legend는 칸 여럿을 묶은 묶음 전체의 이름(질문)이다. 라벨은 칸 하나의 이름이다." },
    { slug: "placeholder", diff: "플레이스홀더는 칸 안에 있다가 치면 사라지는 예시이고, 라벨은 칸 밖에 늘 보이는 이름이다." },
    { slug: "text-field", diff: "텍스트 필드는 라벨·입력칸·도움말을 묶은 전체이고, 라벨은 그중 이름 부분이다." },
    { slug: "tooltip", diff: "툴팁은 올려야 보이는 보충 설명이다. 칸 이름을 툴팁에만 두면 보이지 않아 라벨 역할을 못 한다." },
    { slug: "badge", diff: "배지는 '새 글'·'배송 중'처럼 상태를 알리는 작은 딱지다. 디자인 시스템에서 이것도 '라벨'이라 부르지만, 입력칸 이름인 라벨과 다르다." },
    { slug: "description-list", diff: "설명 목록의 이름(<dt>)은 이미 정해진 값이 무엇인지 알리는 읽기용 이름이다. 라벨은 입력칸에 무엇을 넣을지 알린다." },
  ],
  prompts: {
    ko: "회원 가입 폼의 모든 입력칸에 보이는 라벨을 칸 위에 달아 줘. <label for>로 칸 id와 연결해 라벨을 누르면 칸에 초점이 가게 하고, 필수 칸은 라벨 끝에 '(필수)'를 글자로 붙여 줘. 플레이스홀더를 라벨 대신 쓰지 마.",
    en: "Add a visible label above every field in the sign-up form. Connect each <label for> to the field's id so clicking the label focuses the field, and append '(required)' as text to required labels. Don't use placeholders in place of labels.",
    wrong: [
      { text: "칸 안에 회색으로 이름 써 줘", slug: "placeholder", why: "플레이스홀더가 나와 치는 순간 이름이 사라진다." },
      { text: "아이콘에 마우스 올리면 이름 나오게", slug: "tooltip", why: "툴팁은 보이지 않을 때가 많아 칸 이름으로 쓸 수 없다." },
    ],
  },
  anatomy: {
    markup: ["<label for=\"email\">이메일</label> <input id=\"email\">. 또는 <label>이메일 <input></label>로 감싼다.", "라벨이 화면에 꼭 없어야 하는 검색칸 같은 곳만 aria-label을 쓴다."],
    aria: ["<label>이 칸의 접근성 이름이 된다. 도움말·오류 글은 aria-describedby로 따로 잇는다.", "보이는 라벨 글자가 이름 안에 그대로 들어가야 음성 명령으로 부를 수 있다(WCAG 2.5.3)."],
    keyboard: ["라벨 자체는 Tab으로 가지 않는다. 마우스·터치로 라벨을 누르면 이어진 칸에 초점이 가거나 선택이 바뀐다."],
  },
  sources: [
    { title: "W3C WAI — Forms Tutorial: Labeling Controls", url: "https://www.w3.org/WAI/tutorials/forms/labels/" },
    { title: "MDN — <label>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label" },
    { title: "WCAG 2.2 — Understanding 2.5.3 Label in Name", url: "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html" },
  ],
};

export default term;
