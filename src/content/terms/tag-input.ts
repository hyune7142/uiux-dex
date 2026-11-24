import type { Term } from "../schema";

const term: Term = {
  slug: "tag-input",
  nameKo: "태그 입력",
  nameEn: "Tag input",
  category: "components",
  subcategory: "input",
  aliases: ["태그 입력칸", "해시태그 입력", "키워드 입력", "칩 입력", "토큰 입력", "받는 사람 입력", "tag input", "tags input", "token input", "chip input", "token field"],
  tagline: "쓴 낱말이 칩이 되어 칸 안에 쌓이는 입력",
  summary:
    "낱말을 치고 Enter(또는 쉼표)를 누르면 그 낱말이 작은 칩이 되어 칸 안에 쌓이는 입력. 값이 여러 개인 목록을 자유롭게 만든다. 칩마다 × 버튼으로 빼고, 빈 칸에서 Backspace를 누르면 마지막 칩을 지운다. 메일의 '받는 사람' 칸도 같은 모양이다.",
  usage: [
    "글의 태그·키워드·관심사처럼 정해진 보기 없이 값 여러 개를 자유롭게 넣을 때.",
    "보기가 정해져 있으면(지역·카테고리) 멀티 셀렉트가 맞다. 추천 목록을 붙이면 둘 사이쯤이 된다.",
    "같은 태그 두 번, 빈 태그는 받지 않고 이유를 알려 준다. 개수 제한이 있으면 미리 보여 준다.",
  ],
  confusables: [
    { slug: "chip", diff: "칩은 알약 모양 버튼 하나다. 태그 입력은 낱말을 치면 그 칩(입력 칩)이 만들어져 칸 안에 쌓이는 입력 전체다." },
    { slug: "multi-select", diff: "멀티 셀렉트는 정해진 보기 목록에서 여러 개를 고른다. 태그 입력은 목록 없이 사용자가 친 낱말이 그대로 값이 된다." },
    { slug: "tag", diff: "태그는 항목에 붙은 이름표 하나다. 태그 입력은 낱말을 쳐서 그 태그를 만들어 넣는 입력칸이다." },
  ],
  prompts: {
    ko: "글쓰기 화면에 태그 입력을 만들어 줘. 낱말을 치고 Enter나 쉼표를 누르면 칸 안에 칩으로 쌓이고, 칩마다 '○○ 태그 빼기' 이름의 × 버튼, 빈 칸에서 Backspace는 마지막 칩 지우기. 같은 태그는 막고 '이미 있는 태그예요'를 role=\"status\"로 알려 줘. 최대 5개.",
    en: "Add a tag input to the post editor: typing a word and pressing Enter or comma adds it as a chip inside the field; each chip has an × button named 'Remove tag ○○', Backspace in an empty field removes the last chip. Reject duplicates with a role=\"status\" message. Max five tags.",
    wrong: [
      { text: "태그 칩 넣어 줘", slug: "chip", why: "누르는 칩 몇 개만 나오고 새 태그를 칠 칸이 없다. 쳐서 쌓으려면 '태그 입력'." },
      { text: "태그 멀티 셀렉트 넣어 줘", slug: "multi-select", why: "미리 정한 태그 목록에서만 고르게 되어 새 태그를 못 만든다." },
    ],
  },
  anatomy: {
    markup: ["테두리 상자 안에 칩 목록(<ul>) + 마지막에 <input>. 상자를 누르면 입력칸에 초점.", "칩: 글자 + <button aria-label=\"○○ 태그 빼기\">×</button>."],
    aria: ["칩 목록에 aria-label('넣은 태그'), 넣기·빼기 결과는 role=\"status\"로 알린다.", "칩을 뺀 뒤 초점은 입력칸으로 돌린다(사라진 버튼에 초점이 남지 않게)."],
    keyboard: ["Enter·쉼표: 태그 넣기. 빈 칸에서 Backspace: 마지막 태그 지우기. Tab: 칩의 × 버튼으로."],
  },
  sources: [
    { title: "Material Design 3 — Chips (input chips)", url: "https://m3.material.io/components/chips/overview" },
    { title: "Carbon Design System — Tag", url: "https://carbondesignsystem.com/components/tag/usage/" },
  ],
};

export default term;
