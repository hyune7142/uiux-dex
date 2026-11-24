import type { Term } from "../schema";

const term: Term = {
  slug: "splash-screen",
  nameKo: "스플래시 화면",
  nameEn: "Splash screen",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["스플래시", "스플래쉬", "로고 화면", "시작 화면", "실행 화면", "런치 스크린", "splash", "splash screen", "launch screen", "앱 켤 때 로고"],
  tagline: "앱이 뜨는 동안 잠깐 보이는 로고·브랜드 화면",
  summary:
    "앱을 켜서 첫 화면이 준비될 때까지 잠깐 보이는 전체 화면. 보통 가운데 앱 아이콘·로고와 단색 배경이다. 플랫폼마다 말이 다르다: 안드로이드 12부터는 모든 앱이 시스템 스플래시(아이콘 + 단색 배경, 앱이 첫 그림을 그리면 사라짐)로 시작하고 예전처럼 직접 만든 스플래시 화면은 이 API로 옮기라고 한다. 애플 HIG는 '런치 스크린'(첫 화면과 거의 똑같은 빈 틀, 글자·광고 없이)과 '스플래시 화면'(브랜드를 담은 그래픽, 필요하면 온보딩 맨 앞에 잠깐)을 구분한다. 웹 앱(PWA)은 manifest의 이름·아이콘·background_color로 브라우저가 만든다.",
  usage: [
    "앱이 실제로 준비되는 시간만큼만. 일부러 몇 초 붙잡아 두는 광고·로고 연출은 기다림만 늘린다(애플 HIG: 런치 화면은 예술적 표현의 기회가 아니다).",
    "배경색을 첫 화면 배경과 맞춰 넘어갈 때 번쩍임이 없게, 라이트·다크 두 벌을 둔다.",
    "준비 후에도 데이터가 남았다면 스플래시를 늘리지 말고 첫 화면을 띄운 뒤 그 안에서 스켈레톤으로 기다리게 한다.",
  ],
  confusables: [
    { slug: "onboarding", diff: "온보딩은 스플래시 뒤에 오는 안내·설정 흐름으로 넘기고 고르고 건너뛴다. 스플래시는 조작할 것 없이 잠깐 보였다 사라진다." },
    { slug: "skeleton", diff: "스켈레톤은 첫 화면이 이미 뜬 뒤 그 안의 내용 자리에 회색 틀을 보이는 표시다. 스플래시는 화면 전체를 로고로 덮고 앱이 뜨기 전까지만 보인다. 애플의 런치 스크린은 사실상 첫 화면의 빈 틀이라 스켈레톤에 가깝다." },
  ],
  prompts: {
    ko: "웹 앱(PWA) 스플래시 화면을 설정해 줘. manifest.json에 name '모아', 512px 아이콘, background_color는 첫 화면 배경과 같은 #f5f5f7, theme_color #0066cc. 앱 안에서 일부러 로고를 몇 초 보여 주는 화면은 만들지 말고, 첫 화면이 뜬 뒤 데이터를 기다리는 동안은 스켈레톤을 보여 줘.",
    en: "Set up the PWA splash screen: in manifest.json use name 'Moa', a 512px icon, background_color #f5f5f7 matching the first screen's background, and theme_color #0066cc. Don't build an in-app screen that holds the logo for a few seconds; once the first screen is up, show skeletons while data loads.",
    wrong: [
      { text: "앱 켜면 로고 3초 보여 줘", why: "준비가 끝났는데도 3초를 붙잡아 기다림만 는다. '준비될 때까지만' 보이게 말한다." },
      { text: "첫 실행 화면에 앱 소개 넣어 줘", slug: "onboarding", why: "넘겨 보는 안내 흐름(온보딩)이 나온다. 로고만 잠깐 보이는 화면이면 '스플래시'." },
    ],
  },
  anatomy: {
    markup: [
      "네이티브: 안드로이드 SplashScreen API(windowSplashScreenBackground·AnimatedIcon), iOS 런치 스크린(스토리보드·Info.plist). 웹: manifest의 name·icons·background_color.",
      "앱 안에서 직접 그린다면 전체 화면 <div> + 로고 <img alt=\"앱 이름\">, 준비되면 바로 걷어 낸다.",
    ],
    aria: [
      "직접 그린 스플래시는 aria-busy·role=\"status\"('불러오는 중')로 상태를 알리고, 끝나면 첫 화면의 주 제목에 초점이 가게 한다.",
      "로고 움직임은 짧게(안드로이드 권장 1초 이하), 움직임 줄이기 설정이면 정지 그림.",
    ],
    keyboard: ["키 조작은 없다. 스플래시가 떠 있는 동안 뒤 화면에 초점이 가지 않게 하고, 사라지면 첫 화면의 맨 앞에서 Tab이 시작되게 한다."],
  },
  sources: [
    { title: "Android Developers — Splash screens", url: "https://developer.android.com/develop/ui/views/launch/splash-screen" },
    { title: "Apple HIG — Launching", url: "https://developer.apple.com/design/human-interface-guidelines/launching" },
    { title: "Apple HIG — Onboarding (스플래시는 잠깐)", url: "https://developer.apple.com/design/human-interface-guidelines/onboarding" },
    { title: "MDN — Web app manifest background_color", url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/background_color" },
  ],
};

export default term;
