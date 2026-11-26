import type { Term } from "../schema";

const term: Term = {
  slug: "flat-design",
  nameKo: "플랫 디자인",
  nameEn: "Flat design",
  category: "style",
  subcategory: "visual-style",
  aliases: ["플랫 디자인", "플랫", "평면 디자인", "플랫 2.0", "세미 플랫", "flat design", "flat UI", "flat 2.0", "semi flat", "almost flat"],
  tagline: "광택·입체 효과를 뺀 평평한 화면",
  summary:
    "광택이나 입체 효과 없이 평평한 면·색·글자로 화면을 만드는 시각 스타일. NN/g는 '웹 페이지의 그래픽 요소에 광택이나 3차원 시각 효과가 없는 것으로 정의되는 디자인 스타일'이라 하고 2012년쯤 널리 퍼졌다고 한다. IxDF는 '단순한 2차원 요소와 밝은 색을 쓰는 UI 디자인 스타일'로, 실제 사물을 흉내 내 입체처럼 보이게 하는 스큐어모피즘과 흔히 대비되며 Windows 8, iOS 7, 구글 머티리얼 디자인으로 유명해졌다고 쓴다. NN/g는 '가장 큰 사용성 문제 중 하나'로 누를 수 있는 요소의 단서(시그니파이어)가 없는 것을 들고, IxDF도 플랫 스타일의 버튼이 다른 요소와 구분되지 않아 누를 수 있어 보이지 않는 위험을 든다. 둘 다 은은한 그림자·하이라이트·층을 다시 쓰는 '플랫 2.0'을 대안으로 든다.",
  kinds: {
    parent: "플랫 디자인",
    children: [
      { name: "완전한 플랫", note: "3D·스큐어모피즘·리얼리즘을 모두 뺀 화면(NN/g)" },
      { name: "플랫 2.0", note: "'semi flat'·'almost flat' — 대부분 평평하되 은은한 그림자·하이라이트·층으로 깊이를 조금 준다(NN/g·IxDF)" },
    ],
  },
  usage: [
    "NN/g는 단순함을 얻되 시그니파이어를 잃지 않는 절충으로 플랫 2.0을 권한다 — 예: 대부분 평평한 화면에서 내비게이션 바와 + 버튼에만 은은한 그림자.",
    "링크는 파란 밑줄처럼 익숙한 표시나 상자 같은 모양을, 버튼은 누를 수 있어 보이는 모양을 남긴다(NN/g의 클릭 가능성 단서).",
    "NN/g는 2013년쯤 유행한 긴 그림자(long shadow)를 '잘못된 플랫 2.0'의 예로 든다 — 뜻 없이 꾸미기만 하는 3D 효과.",
  ],
  confusables: [
    { slug: "skeuomorphism", diff: "스큐어모피즘은 실제 사물을 흉내 내 쓰는 법을 알려 주고, 플랫 디자인은 그 입체·질감 흉내를 빼는 반작용으로 퍼졌다(NN/g·IxDF)." },
    { slug: "minimalism", diff: "플랫 디자인은 질감·아이콘·그래픽이 평평한지의 문제이고, 미니멀리즘은 내용·기능·배치를 덜어 내는 더 큰 전략이다. NN/g는 '플랫이면서 미니멀하지 않을 수 있다'고 한다." },
    { slug: "signifier", diff: "시그니파이어는 무엇을 할 수 있는지 알려 주는 단서다. NN/g는 플랫 디자인이 가져온 '가장 큰 사용성 문제 중 하나'로 누를 수 있는 요소의 시그니파이어 부족을 꼽는다." },
    { slug: "brutalism", diff: "플랫 디자인은 광택·입체 효과 없는 깔끔한 평면이고(NN/g), (네오) 브루탈리즘은 두꺼운 테두리·강한 대비, 흐림 없는 단색 그림자로 일부러 투박함을 노린다(NN/g neobrutalism) — 둘을 견주는 것은 이 사전의 설명." },
  ],
  prompts: {
    ko: "설정 화면을 플랫 2.0으로 정리해 줘. 카드·목록은 그림자 없이 평평한 면과 1px 구분선으로, 누를 수 있는 것만 단서를 남겨 줘 — 주 버튼은 채운 강조색, 링크는 밑줄, 떠 있는 + 버튼에만 은은한 그림자.",
    en: "Clean up the settings screen in a flat 2.0 style: flat cards and lists with 1px dividers and no shadows, but keep cues on everything clickable — a filled accent primary button, underlined links, and a subtle shadow only on the floating + button.",
    wrong: [
      { text: "전부 납작하게, 버튼도 글자만 남겨", slug: "signifier", why: "NN/g가 지적하는 플랫의 함정이다 — 누를 수 있는 단서가 사라진다. 플랫 2.0처럼 단서는 남긴다." },
      { text: "미니멀하게 = 플랫하게 해 줘", slug: "minimalism", why: "NN/g는 둘이 너무 자주 함께 나타나 '플랫 디자인'이 '미니멀 디자인'과 (오해를 부르게) 같은 말처럼 쓰인다고 한다. 꾸밈을 빼는 것(플랫)과 내용을 덜어 내는 것(미니멀)을 나눠 말한다." },
    ],
  },
  anatomy: {
    markup: ["그라디언트·질감·그림자 대신 단색 면(background-color), 테두리나 간격으로 영역을 나눈다(이 사전의 설명)."],
    aria: ["모양 단서를 뺀 만큼 링크·버튼은 역할에 맞는 요소(<a>, <button>)로 만들고, 색 말고도 밑줄·모양으로 구분한다(이 사전의 설명 — '색에만 의존하지 않기')."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 평평한 버튼에도 초점 윤곽은 그대로 보이게 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users", url: "https://www.nngroup.com/articles/flat-design/" },
    { title: "IxDF — What is Flat Design?", url: "https://ixdf.org/literature/topics/flat-design" },
    { title: "NN/g — The Characteristics of Minimalism in Web Design", url: "https://www.nngroup.com/articles/characteristics-minimalism/" },
  ],
};

export default term;
