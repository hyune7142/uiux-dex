import type { Term } from "../schema";

const term: Term = {
  slug: "lottie",
  nameKo: "로티",
  nameEn: "Lottie",
  category: "motion",
  subcategory: "technique",
  aliases: ["로티 애니메이션", "로띠", "바디무빈", "lottie", "lottie animation", "lottie json", "bodymovin", "dotLottie"],
  tagline: "애프터 이펙트로 만든 벡터 애니메이션을 JSON으로 재생",
  summary:
    "벡터 그래픽 애니메이션 파일 형식이자 그것을 재생하는 라이브러리. 로티 애니메이션 커뮤니티(리눅스 재단): '로티는 오픈 소스 벡터 그래픽 애니메이션 파일 형식' — 2015년 애프터 이펙트 애니메이션을 내보내고 재생하는 형식으로 처음 만들어졌고, 보통 애프터 이펙트로 만든다. 에어비앤비 lottie-web: Bodymovin으로 JSON으로 내보낸 애프터 이펙트 애니메이션을 읽어 모바일에서 바로 그린다.",
  usage: [
    "디자이너가 애프터 이펙트로 만든 복잡한 움직임(일러스트·아이콘)을 코드로 다시 짜지 않고 그대로 쓰고 싶을 때.",
    "동영상이 아니라 벡터라 크기를 키워도 깨지지 않는다(LAC: 벡터 그래픽 애니메이션 형식).",
    "움직임 줄이기 설정에서는 멈춘 그림(첫·마지막 장면)으로 보이고, 꾸밈이면 alt 없이 숨긴다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "video-player", diff: "동영상 재생기는 픽셀로 된 영상(mp4 등)을 재생한다. 로티는 벡터 애니메이션 파일(JSON)을 그 자리에서 그린다." },
  ],
  prompts: {
    ko: "결제 완료 화면의 체크 애니메이션을 로티 JSON 파일(success.json)로 넣어 줘: lottie-web으로 한 번만 재생하고, 꾸밈이라 aria-hidden, 아래 '결제가 끝났어요' 글은 따로 둬. 움직임 줄이기면 마지막 장면에서 멈춰 보이게 해 줘.",
    en: "Add the payment success check as a Lottie JSON (success.json): play once with lottie-web, mark it aria-hidden as decoration, keep the 'Payment complete' text separate, and show the final frame statically under reduced motion.",
    wrong: [
      { text: "체크 표시 움직이는 gif 넣어 줘", why: "GIF는 크기를 키우면 깨지고 색이 제한된다. 디자이너가 애프터 이펙트로 만든 파일이 있으면 '로티(JSON)로 재생'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<div> 하나에 lottie-web의 loadAnimation({ container, path: \"success.json\", loop: false })(라이브러리 사용 예 — 이 사전의 설명)."],
    aria: ["꾸밈이면 aria-hidden=\"true\", 뜻이 있으면 그 뜻을 글로 함께 둔다(이 사전의 설명)."],
    keyboard: ["반복 재생이면 멈춤 버튼을 둔다(이 사전의 설명)."],
  },
  sources: [
    { title: "Lottie Animation Community — What is Lottie?", url: "https://lottie.github.io/" },
    { title: "Airbnb — lottie-web (README)", url: "https://github.com/airbnb/lottie-web" },
  ],
};

export default term;
