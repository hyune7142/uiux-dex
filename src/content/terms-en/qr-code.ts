import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "qr-code",
  tagline: "Showing text or a URL as a square pattern a phone camera can read",
  summary:
    "Shows text such as a URL as a square pattern read with a camera. Ant Design QRCode is \"Components that can convert text into QR codes, and support custom color and logo.\" Chakra UI QR Code is \"A component that generates a QR code based on the provided data.\", with a download button and a logo in the center (overlay). Both let you choose an error correction level L, M, Q or H (recovering roughly 7, 15, 25 and 30%). Ant says that if it won't scan, the URL may be so long that the dots are too dense, so make it larger or use a shorter URL, and it has statuses (active, expired, loading, scanned).",
  usage: [
    "When text needs to be turned into a QR code (Ant).",
    "If a logo covers the center or the URL is long, raise the error correction level (Chakra).",
    "If it doesn't scan well, make it larger or switch to a shorter URL (Ant).",
    "For codes that stop working after a while, such as for sign-in, show the expired status and a refresh (Ant status example).",
  ],
  confusables: [
    { slug: "link", diff: "A link is clicked on the screen you're viewing to go somewhere. A QR code turns the same URL into a pattern so another device's camera can read it. This dictionary's demo also puts the URL as a text link next to the QR code." },
    { slug: "copy-button", diff: "A copy button puts the URL on the clipboard to paste. A QR code lets a camera read the URL. The two are sometimes used together." },
  ],
  wrong: [
    { text: "Add a link to get the app", slug: "link", why: "You only get a text link. To let another device's camera read it, say 'QR code'." },
    { text: "Add a barcode to get the app", why: "You may get a one-row bar barcode (for product numbers). To hold a URL, say 'QR code'." },
  ],
  anatomy: {
    markup: [
      "Ant: value (the text to read), size (default 160), errorLevel (default M), icon (image URL only), status.",
      "Chakra: Frame and Pattern inside QrCode.Root (value), the logo with Overlay, downloading with DownloadTrigger (fileName and mimeType required).",
    ],
    aria: [
      "The Ant and Chakra docs have no accessibility guidance.",
      "This dictionary's demo: a QR code is an image, so give it role=\"img\" with a name saying where the code goes, and also put the same URL as a text link — this is a general image and link rule, not something from the docs.",
    ],
    keyboard: [
      "Tab doesn't stop on the QR image itself. Only the links and buttons next to it are operated (this dictionary's demo).",
    ],
  },
};

export default term;
