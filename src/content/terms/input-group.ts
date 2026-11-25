import type { Term } from "../schema";

const term: Term = {
  slug: "input-group",
  nameKo: "입력 덧붙임 묶음",
  nameEn: "Input group",
  category: "components",
  subcategory: "input",
  aliases: ["인풋 그룹", "입력 그룹", "입력칸 앞뒤 붙임", "접두사 접미사 입력", "단위 붙은 입력", "addon input", "input group", "input addon", "prefix suffix input", "input adornment"],
  tagline: "입력칸 앞뒤에 글·버튼을 붙여 한 칸처럼 묶은 것",
  summary:
    "입력칸 앞이나 뒤에 'https://', '원', '@' 같은 고정 글이나 '적용' 버튼을 딱 붙여 하나의 칸처럼 보이게 묶은 것. 섀드씨엔(shadcn/ui)은 '입력칸에 덧붙임(addon)·버튼·도움 글을 더한다'고, 패턴플라이는 '관련된 여러 조작·입력을 하나의 조작처럼 보이게 묶는다'고 설명한다. 부트스트랩도 같은 이름으로 '글자 입력칸 양옆에 글·버튼을 붙여 넓힌다'고 하며, 라벨과 도움말은 묶음 바깥에 두라고 한다.",
  usage: [
    "단위·앞 글자가 정해진 값(웹 주소 앞 https://, 금액 뒤 원, 사용자 이름 앞 @).",
    "칸과 바로 이어지는 동작 하나(쿠폰 '적용', 주소 '복사').",
    "덧붙인 글은 장식이 아니라 뜻이 있으니, 칸 이름이나 설명으로 화면 낭독기에도 전한다.",
  ],
  confusables: [
    { slug: "text-field", diff: "텍스트 필드는 라벨·칸·도움말로 된 입력 하나다. 입력 덧붙임 묶음은 그 칸 앞뒤에 글·버튼을 붙여 한 덩어리로 보이게 한다." },
    { slug: "search-field", diff: "검색창은 돋보기·지우기 버튼을 붙인 검색 전용 칸이다. 입력 덧붙임 묶음은 검색이 아니어도 어떤 칸에든 단위·버튼을 붙이는 일반 틀이다." },
  ],
  prompts: {
    ko: "가게 설정 폼에 입력 덧붙임 묶음 두 개를 만들어 줘. ① '홈페이지' 칸 앞에 'https://' 고정 글, ② '쿠폰 코드' 칸 뒤에 '적용' 버튼. 라벨과 도움말은 묶음 바깥(위·아래)에 두고, 덧붙인 글은 id를 줘 칸의 aria-describedby로 잇고, 칸에 초점이 가면 묶음 전체 테두리가 강조되게 해 줘.",
    en: "Add two input groups to the store settings form: ① a 'Website' field with a fixed 'https://' prefix, ② a 'Coupon code' field with an 'Apply' button after it. Keep the label and help text outside the group, give the prefix text an id and reference it from the input's aria-describedby, and highlight the whole group's border when the input has focus.",
    wrong: [
      { text: "홈페이지 입력칸에 https:// 플레이스홀더 넣어 줘", slug: "placeholder", why: "치기 시작하면 사라지는 회색 글이 나와 https://를 사람이 다시 쳐야 한다. 늘 붙어 있게 하려면 '입력 덧붙임(앞 글자)'." },
    ],
  },
  anatomy: {
    markup: [
      "<label>(묶음 바깥) + <div> 안에 [덧붙임 글/버튼] [입력칸] [덧붙임 글/버튼] + 도움말(묶음 바깥) — 부트스트랩 안내.",
      "섀드씨엔은 덧붙임을 칸 앞·뒤(inline-start·inline-end)에 두고, 칸 위·아래(block-start·block-end)에도 둘 수 있다.",
    ],
    aria: [
      "부트스트랩 예제처럼 덧붙임 글에 id를 주고 칸의 aria-describedby로 이어, 칸 이름과 함께 읽히게 한다.",
      "덧붙인 버튼은 보통 버튼이라 따로 Tab이 멈추고 이름이 있어야 한다.",
    ],
    keyboard: ["칸과 덧붙인 버튼은 각각 Tab으로 멈춘다. 덧붙임 글에는 멈추지 않는다."],
  },
  sources: [
    { title: "shadcn/ui — Input Group", url: "https://ui.shadcn.com/docs/components/base/input-group" },
    { title: "PatternFly — Input group", url: "https://www.patternfly.org/components/input-group/" },
    { title: "Bootstrap — Input group", url: "https://getbootstrap.com/docs/5.3/forms/input-group/" },
  ],
};

export default term;
