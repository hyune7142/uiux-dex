import type { Term } from "../schema";

const term: Term = {
  slug: "optical-size",
  nameKo: "광학 크기",
  nameEn: "Optical size / Optical sizing",
  category: "style",
  subcategory: "typography",
  aliases: ["광학 크기", "옵티컬 사이즈", "광학 사이징", "opsz", "optical size", "optical sizing", "font-optical-sizing", "dynamic optical sizes"],
  tagline: "글자 크기에 맞춰 획과 모양을 다시 그린다",
  summary:
    "같은 글꼴이라도 작게 쓸 때와 크게 쓸 때 글자 모양을 다르게 맞추는 것. 애플 HIG는 '서로 다른 크기에 맞게 다른 글자 디자인으로 조정하는 것'이라 하고, 시스템 글꼴은 Text·Display 같은 광학 크기와 굵기를 하나로 합친 동적 광학 크기(dynamic optical sizes)를 지원한다고 쓴다. MDN은 금속 활자 시절부터 있던 기법으로 '물리적 크기에 따라 글자의 전체 획 두께를 바꾸는 관행'이라 하고, 광학 크기를 쓰면 작은 글자는 흔히 더 두꺼운 획과 큰 세리프로, 큰 글자는 획의 굵고 가는 대비가 더 섬세하게 그려진다고 한다. 웹에서는 가변 글꼴에 광학 크기 축(opsz)이 있을 때 font-optical-sizing이 기본으로 켜진다(MDN).",
  usage: [
    "글꼴이 opsz 축을 가졌는지 먼저 확인한다 — 축이 없으면 아무 변화가 없다(MDN: 광학 크기 축이 있는 글꼴에서 기본으로 켜진다). 예: 머티리얼 3의 Roboto Flex는 Optical Size 축이 있고, 이 사전이 쓰는 Pretendard 가변 글꼴은 굵기 축만 있다.",
    "애플 HIG: 동적 광학 크기를 지원하는 변수 시스템 글꼴을 쓰면 크기마다 따로 광학 크기를 고를 필요가 없다.",
    "같은 이름 다른 뜻: USWDS는 '서체마다 광학 크기가 다르다 — 같은 픽셀 값에서 광학적으로 작은 서체는 더 작아 보인다'며 x 높이 같은 글꼴 수치로 생기는 '보이는 크기'를 optical size라 부른다. 글자 모양을 바꾸는 이 항목의 뜻과 다르다.",
  ],
  confusables: [
    { slug: "variable-font", diff: "가변 글꼴은 여러 축을 담는 글꼴 형식이고, 광학 크기는 그 등록 축 하나(opsz)다." },
    { slug: "font-weight", diff: "굵기는 고르는 두께이고, 광학 크기는 글자 크기에 맞춰 글꼴이 획 두께·대비·모양을 조정하는 것이다. 작은 글자를 굵게 하려고 굵기를 올리는 것과는 다르다(이 사전의 설명)." },
    { slug: "optical-alignment", diff: "광학 정렬은 위치를 눈에 가운데로 보이게 옮기는 것이고, 광학 크기는 글자 크기에 맞춰 글꼴 모양을 바꾸는 것이다." },
  ],
  prompts: {
    ko: "opsz 축이 있는 가변 글꼴(예: Roboto Flex)을 쓰고 font-optical-sizing: auto를 그대로 둬서, 12px 캡션과 48px 제목이 각자 크기에 맞는 모양으로 그려지게 해 줘. opsz가 없는 글꼴이면 효과가 없다고 알려 줘.",
    en: "Use a variable font with an opsz axis (e.g., Roboto Flex) and keep font-optical-sizing: auto so 12px captions and 48px headings each render with size-appropriate shapes. Tell me if the font has no opsz axis, since then it has no effect.",
    wrong: [
      { text: "작은 글자는 광학 크기로 굵게 해 줘", slug: "font-weight", why: "광학 크기는 글꼴이 크기에 맞춰 알아서 조정하는 것이라 원하는 굵기를 정하지 못한다. 굵기를 정하려면 font-weight." },
    ],
  },
  anatomy: {
    markup: ["font-optical-sizing: auto(기본) | none (MDN). 값을 직접 정하려면 font-variation-settings: \"opsz\" 12 — 축이 있는 글꼴에서만(MDN)."],
    aria: ["작은 글자를 읽기 좋게 하는 장치라 끄지 않는 편이 낫다(이 사전의 설명)."],
    keyboard: ["글꼴 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Apple HIG — Typography (optical sizing)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "MDN — font-optical-sizing", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing" },
    { title: "MDN — Variable fonts guide (Optical size)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts" },
    { title: "Material Design 3 — Fonts (Roboto Flex axes)", url: "https://m3.material.io/styles/typography/fonts" },
    { title: "USWDS — Typesetting (normalization, optical size)", url: "https://designsystem.digital.gov/design-tokens/typesetting/overview/" },
  ],
};

export default term;
