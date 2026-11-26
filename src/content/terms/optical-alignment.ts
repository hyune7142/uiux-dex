import type { Term } from "../schema";

const term: Term = {
  slug: "optical-alignment",
  nameKo: "광학 정렬",
  nameEn: "Optical alignment",
  category: "style",
  subcategory: "iconography",
  aliases: ["광학 정렬", "광학 중앙", "눈대중 정렬", "시각 보정", "optical alignment", "optical centering", "optically centered", "visual centering"],
  tagline: "수치가 아니라 눈에 가운데로 보이게 맞춘다",
  summary:
    "수치상(기하학적) 가운데가 아니라 눈에 가운데로 보이도록 위치를 조금 옮겨 맞추는 것. 애플 HIG는 '어떤 아이콘 — 특히 비대칭인 것 — 은 광학적이 아니라 기하학적으로 가운데에 두면 균형이 안 맞아 보일 수 있다'며, 아래쪽에 시각적 무게가 더 있는 내려받기 아이콘을 수치상 가운데에 두면 너무 낮아 보이는 예를 들고, 그럴 때는 광학적으로 가운데로 보일 때까지 아이콘 위치를 조금 옮기라고 하고, 그 보정을 아이콘 둘레 여백(padding)으로 넣어 두면 기하학적으로 가운데 두기만 해도 광학적으로 가운데가 된다고 한다. 카본은 픽토그램이 경계 상자 안 아이콘 격자의 가운데에 '광학적으로 정렬'되어 있다고 하고, 컨테이너에는 '필요하면 광학적으로 가운데 두라'(when necessary)고 하면서, 해도 되는 예로 '컨테이너 안 픽토그램은 늘 광학적으로 가운데 정렬하라'고 쓴다.",
  usage: [
    "내려받기 아이콘처럼 무게가 한쪽에 쏠린 아이콘을 둘 때 조금 옮긴다(애플 HIG 예). 재생(▶) 아이콘도 같은 경우라는 것은 이 사전의 설명.",
    "애플: 보정을 아이콘 둘레 여백으로 넣은 에셋을 만들면, 어디서든 기하학적으로 가운데 두기만 해도 광학적으로 가운데가 된다.",
    "카본: 원형·사각 컨테이너에 픽토그램을 넣을 때 필요하면 광학적으로 가운데 둔다.",
  ],
  confusables: [
    { slug: "optical-size", diff: "광학 크기는 글자 크기에 맞춰 글꼴 모양(획 두께)을 바꾸는 것이고, 광학 정렬은 위치를 눈에 맞게 옮기는 것이다 — 둘 다 '광학'이지만 하나는 모양, 하나는 자리다." },
    { slug: "balance", diff: "균형은 화면 전체 무게를 고르게 나누는 원리이고, 광학 정렬은 한 요소를 그 자리에서 눈에 가운데로 보이게 미세 조정하는 것이다 — 애플은 기하학적 가운데의 비대칭 아이콘이 '균형이 안 맞아 보인다'고 표현한다." },
  ],
  prompts: {
    ko: "원형 재생 버튼 안의 ▶ 아이콘을 광학 정렬해 줘: 수치상 가운데보다 오른쪽으로 아이콘 너비의 약 8%만큼 옮겨서 눈에 가운데로 보이게. 아이콘 SVG를 고치지 말고 padding-left로 보정해 줘.",
    en: "Optically center the ▶ icon in the round play button: shift it right by about 8% of the icon width so it looks centered. Compensate with padding-left instead of editing the SVG.",
    wrong: [
      { text: "아이콘을 정확히 가운데 정렬해 줘", why: "flex 가운데 정렬은 기하학적 가운데라 비대칭인 아이콘은 균형이 안 맞아 보일 수 있다(애플 HIG — 내려받기 아이콘 예, ▶에 대입한 것은 이 사전의 설명). '눈에 가운데로'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["가운데 정렬 뒤 padding이나 translate로 몇 px 옮긴다 — 옮기는 양은 아이콘마다 눈으로 정한다(이 사전의 설명, 애플: 여백 추가)."],
    aria: ["위치 보정이라 접근성 트리는 바뀌지 않는다. 아이콘 버튼에는 이름(aria-label)을 둔다(이 사전의 설명)."],
    keyboard: ["위치 보정이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Apple HIG — Icons (optical alignment)", url: "https://developer.apple.com/design/human-interface-guidelines/icons" },
    { title: "Carbon Design System — Pictograms guidelines (Alignment)", url: "https://carbondesignsystem.com/building-blocks/foundations/pictograms/guidelines/" },
  ],
};

export default term;
