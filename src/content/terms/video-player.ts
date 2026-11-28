import type { Term } from "../schema";

const term: Term = {
  slug: "video-player",
  nameKo: "동영상 재생기",
  nameEn: "Video player",
  category: "components",
  subcategory: "content",
  aliases: ["동영상 재생기", "비디오 플레이어", "영상 플레이어", "동영상 플레이어", "영상 재생기", "video player", "video", "<video>", "media player"],
  tagline: "재생·멈춤·소리·자막을 조작하며 영상을 보는 틀",
  summary:
    "페이지 안에서 영상을 재생하고 멈추고, 소리·위치·자막을 조작하는 틀. HTML <video>는 '영상 재생을 지원하는 미디어 재생기를 문서에 넣는' 요소이고, controls 속성을 주면 브라우저가 소리·위치 옮기기·멈춤과 재생 조작을 준다(MDN). 핀터레스트 디자인 시스템 Gestalt는 Video 부품에 조작 막대(controls)와 자막 파일(captions, .vtt)을 둔다. MDN은 영상에 내용을 정확히 담은 자막과 대본을 함께 주라고 한다 — 자막은 소리를 듣기 어려운 사람이 보면서 이해하게, 대본은 자기 속도로 다시 살펴보게 한다.",
  usage: [
    "설명·사용법·소개 영상을 페이지 안에서 바로 보게 할 때.",
    "자막은 <track>으로 붙인다. 형식은 WebVTT(.vtt) (MDN).",
    "자막과 함께 대본도 준다(MDN).",
    "자동 재생은 조심해서 꼭 필요할 때만(Gestalt). 요즘 브라우저는 소리가 있는 영상의 자동 재생을 막는다(MDN).",
  ],
  confusables: [
    { slug: "lightbox", diff: "라이트박스는 작은 사진을 눌러 화면 위에 크게 띄워 보는 겹침 창이다. 동영상 재생기는 영상 자체를 재생·멈춤·자막으로 조작하는 틀로, 페이지 안에도 라이트박스 안에도 들어갈 수 있다." },
    { slug: "carousel", diff: "캐러셀은 여러 장을 차례로 넘겨 보인다. 동영상 재생기는 영상 하나를 시간 흐름에 따라 재생한다." },
    { slug: "lottie", diff: "로티는 벡터 애니메이션 파일(JSON)을 그 자리에서 그리고, 동영상 재생기는 픽셀 영상을 재생한다." },
    { slug: "aspect-ratio", diff: "가로세로 비율은 재생기 자리를 16:9 같은 모양으로 잡아 두는 규칙이고, 동영상 재생기는 재생·멈춤 컨트롤이 있는 부품이다." },
  ],
  prompts: {
    ko: "사용법 영상을 페이지에 넣어 줘. <video controls preload=\"metadata\" poster>에 <track kind=\"captions\" srclang=\"ko\" label=\"한국어\" default src=\".vtt\">로 한국어 자막, 아래에 '대본 보기'로 펼치는 대본. 자동 재생은 하지 마.",
    en: "Embed the how-to video on the page: <video controls preload=\"metadata\" poster> with Korean captions via <track kind=\"captions\" srclang=\"ko\" label=\"Korean\" default src=\".vtt\">, and a 'Show transcript' disclosure below it. Don't autoplay.",
    wrong: [
      { text: "영상 슬라이드 넣어 줘", slug: "carousel", why: "여러 장을 넘기는 캐러셀이 나온다. 영상 하나를 재생하려면 '동영상 재생기(<video controls>)'." },
      { text: "영상을 팝업으로 크게 띄워 줘", slug: "lightbox", why: "겹침 창만 나오고 자막·대본은 빠지기 쉽다. '자막·대본이 있는 동영상 재생기'라고 함께 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<video controls src poster> — poster는 영상을 받는 동안 보일 그림(MDN).",
      "<track kind src srclang label default>. kind를 빼면 subtitles, subtitles면 srclang이 꼭 있어야 하고, default는 미디어 하나에 트랙 하나만(MDN).",
      "kind: subtitles(대사 받아쓰기·번역 — 소리는 들리지만 못 알아들을 때), captions(대사·효과음·음악 등 — 소리를 못 들을 때), descriptions(화면을 말로 요약), chapters, metadata (MDN).",
    ],
    aria: [
      "controls를 주면 브라우저 기본 조작을 쓴다. Gestalt의 조작 막대는 기본 조작이 아니라 직접 만든 것이다.",
      "자막과 대본을 함께 준다. 자동 생성 자막은 내용이 맞는지 검토한다(MDN).",
    ],
    keyboard: [
      "controls를 주면 재생 조작은 브라우저가 준다(MDN).",
      "이 사전의 체험: 직접 만든 '자막' 버튼은 Enter·Space로 자막을 켜고 끈다(aria-pressed).",
    ],
  },
  sources: [
    { title: "MDN — <video>: The Video Embed element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video" },
    { title: "MDN — <track>: The Embed Text Track element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/track" },
    { title: "Gestalt (Pinterest) — Video", url: "https://gestalt.pinterest.systems/web/video" },
    { title: "component.gallery — Video", url: "https://component.gallery/components/video/" },
  ],
};

export default term;
