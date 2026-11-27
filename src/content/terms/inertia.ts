import type { Term } from "../schema";

const term: Term = {
  slug: "inertia",
  nameKo: "관성 움직임",
  nameEn: "Inertia (fling / momentum)",
  category: "motion",
  subcategory: "easing",
  aliases: ["관성", "관성 스크롤", "모멘텀", "던지기 애니메이션", "inertia", "inertial scrolling", "momentum", "momentum scrolling", "fling animation"],
  tagline: "손을 뗀 순간의 속도로 미끄러지다 서서히 멈춤",
  summary:
    "손을 뗀 순간의 속도를 이어받아 계속 움직이다가 서서히 느려져 멈추는 움직임. 안드로이드: 플링 기반 애니메이션은 물체의 속도에 비례하는 마찰력을 쓰고, 처음 모멘텀(대개 제스처 속도에서 받음)을 가진 채 점점 느려진다. Motion: '관성 애니메이션은 처음 속도를 바탕으로 값을 감속시키며, 보통 관성 스크롤을 만드는 데 쓴다.' GSAP InertiaPlugin: 처음 속도를 따르며 어떤 속성이든 부드럽게 미끄러져 멈추게 한다.",
  usage: [
    "끌어서 던지는 카드·지도·가로 목록처럼 손가락 움직임을 이어받아야 할 때.",
    "Motion은 끌기(drag)를 놓은 뒤 움직임(dragTransition)에 관성을 쓴다.",
    "목표 지점 없이 속도로 멈출 곳이 정해진다는 점이 스프링(목표로 당겨짐)과 다르다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "spring", diff: "스프링은 목표 값으로 당겨지며 지나쳤다 돌아오는 움직임이고, 관성은 처음 속도로 미끄러지다 마찰로 멈추는 움직임이다. Motion은 Tween·Spring·Inertia를 나란히 둔다." },
  ],
  prompts: {
    ko: "가로 사진 목록을 손가락으로 던지면 손을 뗀 속도로 미끄러지다 서서히 멈추게(관성, 플링) 해 줘. 끝에 닿으면 멈추고, 움직임 줄이기면 손을 뗀 자리에서 바로 서게 해 줘.",
    en: "Make the horizontal photo strip keep gliding at release velocity and decelerate to a stop when flung (inertia / fling). Stop at the edges, and stop immediately on release under reduced motion.",
    wrong: [
      { text: "놓으면 스프링처럼 움직이게 해 줘", slug: "spring", why: "정해 둔 자리로 당겨지며 출렁이는 스프링이 된다. 던진 속도대로 미끄러지게 하려면 '관성(inertia·fling)'." },
    ],
  },
  anatomy: {
    markup: ["끌기를 놓을 때 속도를 재고, 프레임마다 속도에 감속 비율을 곱해 0에 가까우면 멈춘다(이 사전의 설명). 라이브러리: Motion type: \"inertia\", GSAP InertiaPlugin, 안드로이드 FlingAnimation."],
    aria: ["움직임 자체는 ARIA가 필요 없다. 결과 위치가 바뀌면 필요할 때 글로 알린다(이 사전의 설명)."],
    keyboard: ["키보드에는 던지기가 없다 — 화살표·이전/다음 버튼으로 같은 결과에 닿게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Android Developers — Move views using a fling animation", url: "https://developer.android.com/develop/ui/views/animations/fling-animation" },
    { title: "Motion — Transitions (Inertia)", url: "https://motion.dev/docs/react-transitions" },
    { title: "GSAP — InertiaPlugin", url: "https://gsap.com/docs/v3/Plugins/InertiaPlugin/" },
  ],
};

export default term;
