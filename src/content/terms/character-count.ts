import type { Term } from "../schema";

const term: Term = {
  slug: "character-count",
  nameKo: "글자 수 세기",
  nameEn: "Character count",
  category: "components",
  subcategory: "input",
  aliases: ["글자 수", "글자수 세기", "글자 수 표시", "남은 글자 수", "글자 수 제한", "카운터", "character count", "character counter", "char count", "word count"],
  tagline: "칠 수 있는 글자가 얼마나 남았는지 알려 주는 표시",
  summary:
    "글자 수 제한이 있는 칸 아래에 '20자 남았어요'처럼 남은 양을 보여 주고, 넘치면 '5자 넘었어요'로 바뀌는 표시. 영국 정부 디자인 시스템(GOV.UK)과 영국 국민보건서비스(NHS) 디자인 시스템이 같은 이름의 부품으로 둔다. 두 곳 모두 '제한할 분명한 이유(법·시스템 제한, 사람들이 필요 이상으로 길게 쓴다는 근거)가 있을 때만 쓰고, 먼저 이것 없이 시험해 보라'고 하며, 제한을 넘겨도 입력을 막지 않는다 — 다 붙여 넣은 뒤 줄이게 하려는 것이다. 보는 사람은 칠 때마다 바뀌는 수를 보고, 화면 낭독기 사용자는 치기를 멈췄을 때 수를 듣는다.",
  usage: [
    "법·시스템 제한 때문에 글 길이를 꼭 제한해야 하는 칸(신청 사유, 짧은 소개).",
    "백엔드 제한에 자꾸 걸린다면 글자 수 세기를 붙이기보다 제한을 늘린다(GOV.UK).",
    "제한의 일정 비율(문턱)을 넘었을 때만 보이게 할 수 있다. 그때는 힌트 글에 제한을 미리 적어 둔다(GOV.UK·NHS).",
    "글자 대신 단어 수로 셀 수도 있다(GOV.UK).",
  ],
  confusables: [
    { slug: "textarea", diff: "텍스트 영역은 여러 줄 글을 받는 칸이다. 글자 수 세기는 그 칸 아래 붙어 남은 양을 알려 주는 표시로, 칸 자체가 아니다." },
    { slug: "inline-error", diff: "인라인 오류는 틀린 뒤에 칸 곁에 붙는 글이다. 글자 수 세기는 치는 동안 늘 남은 양을 보여 주고, 넘쳤을 때 제출하면 오류 메시지가 따로 붙는다." },
  ],
  prompts: {
    ko: "신청 사유 텍스트 영역에 글자 수 세기를 붙여 줘. 제한 200자, 칸 아래에 '200자 남았어요', 넘치면 '12자 넘었어요'로 바꾸고 칸 테두리를 두껍게. 입력은 막지 말고, 화면 낭독기에는 치기를 멈췄을 때만 남은 수를 aria-live=\"polite\"로 읽혀 줘. 힌트에 '200자 이내'를 적고 aria-describedby로 칸에 이어 줘.",
    en: "Add a character count to the 'Reason' textarea: limit 200, show '200 characters remaining' below, switch to '12 characters too many' with a thicker border when over. Don't block typing; announce the count to screen readers via aria-live=\"polite\" only after the user pauses. Put '200 characters max' in the hint and link it with aria-describedby.",
    wrong: [
      { text: "200자 넘으면 못 치게 막아 줘", slug: "textarea", why: "maxlength로 막으면 붙여 넣은 글이 소리 없이 잘린다. GOV.UK·NHS는 넘겨도 치게 두고 '넘었어요'로 알리라고 한다 — '글자 수 세기'로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<label> + 힌트 + <textarea> + 칸 아래 남은 양 글. 스크립트가 없으면 '200자까지 쓸 수 있어요' 같은 고정 안내만 보인다(GOV.UK).",
      "넘쳤을 때만 칸 테두리를 오류 모양으로 바꾸고(GOV.UK), 넘친 채 보내면 칸 아래 수와 함께 칸 위에 오류 메시지를 둔다(NHS).",
    ],
    aria: [
      "화면 낭독기 사용자는 치기를 멈췄을 때 남은 수를 듣는다(GOV.UK·NHS). 매 글자마다 읽히지 않게 알림을 늦춘다.",
      "문턱 설정을 쓰면 화면 낭독기 사용자는 칸에 처음 들어갈 때 제한을 듣는다(NHS).",
    ],
    keyboard: ["따로 키는 없다. 칸에 치는 그대로 센다."],
  },
  sources: [
    { title: "GOV.UK Design System — Character count", url: "https://design-system.service.gov.uk/components/character-count/" },
    { title: "NHS digital service manual — Character count", url: "https://service-manual.nhs.uk/design-system/components/character-count" },
    { title: "U.S. Web Design System — Character count", url: "https://designsystem.digital.gov/components/character-count/" },
  ],
};

export default term;
