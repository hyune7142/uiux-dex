import type { Term } from "../schema";

const term: Term = {
  slug: "qr-code",
  nameKo: "QR 코드",
  nameEn: "QR code",
  category: "components",
  subcategory: "content",
  aliases: ["QR 코드", "큐알 코드", "큐알", "QR", "qr code", "qrcode", "2차원 바코드"],
  tagline: "글·주소를 휴대폰 카메라로 읽는 네모 무늬로 바꿔 보이는 것",
  summary:
    "주소 같은 글을 카메라로 읽는 네모 무늬로 바꿔 보인다. 앤트 디자인 QRCode는 '글을 QR 코드로 바꾸는 부품'으로 색과 로고를 넣을 수 있고, 차크라 UI QR Code는 '주어진 데이터로 QR 코드를 만드는 부품'으로 내려받기 버튼과 가운데 로고(overlay)를 둔다. 두 곳 모두 오류 정정 수준 L·M·Q·H(대략 7·15·25·30%까지 복구)를 고를 수 있다. 앤트는 읽히지 않으면 주소가 너무 길어 점이 빽빽해진 탓일 수 있으니 크기를 키우거나 짧은 주소를 쓰라고 하고, 상태(active·expired·loading·scanned)를 둔다.",
  usage: [
    "글을 QR 코드로 바꿔야 할 때(앤트).",
    "로고를 가운데 덮거나 주소가 길면 오류 정정 수준을 높인다(차크라).",
    "잘 읽히지 않으면 크기를 키우거나 짧은 주소로 바꾼다(앤트).",
    "로그인용처럼 시간이 지나면 못 쓰는 코드는 만료(expired) 상태와 새로 고침을 보인다(앤트 status 예).",
  ],
  confusables: [
    { slug: "link", diff: "링크는 지금 보는 화면에서 눌러 이동한다. QR 코드는 같은 주소를 무늬로 바꿔 다른 기기의 카메라로 읽게 한다. 이 사전의 체험은 QR 옆에 주소를 글 링크로도 둔다." },
    { slug: "copy-button", diff: "복사 버튼은 주소를 클립보드에 넣어 붙여 넣게 한다. QR 코드는 주소를 카메라로 읽게 한다. 둘을 함께 두기도 한다." },
  ],
  prompts: {
    ko: "모바일 앱 받기 안내에 QR 코드를 넣어 줘. 내려받기 주소를 오류 정정 M으로 만들고 크기는 160px. 옆에 같은 주소를 글 링크로, 그 아래 '주소 복사' 버튼.",
    en: "Add a QR code to the 'Get the mobile app' section: the download URL at error-correction level M, 160px. Put the same URL beside it as a text link, and a 'Copy link' button below.",
    wrong: [
      { text: "앱 받기 링크 넣어 줘", slug: "link", why: "글 링크만 나온다. 다른 기기 카메라로 읽게 하려면 'QR 코드'." },
      { text: "앱 받기 바코드 넣어 줘", why: "한 줄 막대 바코드(상품 번호용)가 나올 수 있다. 주소를 담으려면 'QR 코드'." },
    ],
  },
  anatomy: {
    markup: [
      "앤트: value(읽힐 글), size(기본 160), errorLevel(기본 M), icon(이미지 주소만), status.",
      "차크라: QrCode.Root(value) 안에 Frame·Pattern, 로고는 Overlay, 내려받기는 DownloadTrigger(fileName·mimeType 필수).",
    ],
    aria: [
      "앤트·차크라 문서에는 접근성 안내가 없다.",
      "이 사전의 체험: QR은 그림이라 role=\"img\"에 무엇으로 가는 코드인지 이름을 주고, 같은 주소를 글 링크로도 둔다 — 문서 근거가 아니라 일반 그림·링크 규칙이다.",
    ],
    keyboard: [
      "QR 그림 자체는 Tab이 멈추지 않는다. 옆 링크·버튼만 조작한다(이 사전의 체험).",
    ],
  },
  sources: [
    { title: "Ant Design — QRCode", url: "https://ant.design/components/qr-code" },
    { title: "Chakra UI — QR Code", url: "https://chakra-ui.com/docs/components/qr-code" },
  ],
};

export default term;
