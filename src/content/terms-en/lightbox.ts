import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "lightbox",
  tagline: "Press a small photo to see it large over a dark backdrop",
  summary: "A window that, when you press a small photo (thumbnail) in a list, dims the screen and shows that photo large. You move to other photos with previous/next, and closing it returns you to where you were. It is a modal dialog just for viewing photos, so on open focus moves into the window and Esc closes it. The word was originally used for photos, but NN/g and others sometimes call any overlay that dims the screen a 'lightbox' — here it means viewing a photo large.",
  usage: [
    "To show product, lodging or portfolio photos small in a list and large when pressed.",
    "When viewing large, move with ←/→ and show the position, such as '3 / 8'.",
    "On phones, use the full screen, and make the close button large and within reach.",
    "If a photo needs explanation, add a caption below (the same content as the alt text).",
  ],
  confusables: [
    { slug: "modal", diff: "A modal dialog blocks the page behind and can hold anything. A lightbox is a specialized use of that modal for showing photos large and moving between them." },
    { slug: "carousel", diff: "A carousel moves photos or cards sideways in place on the page. A lightbox appears large, covering the whole screen, only when a photo is pressed." },
    { slug: "popup", diff: "A layer pop-up is an ad or notice window the page shows without the user pressing anything. A lightbox opens only when the user presses a photo." },
    { slug: "image-gallery", diff: "An image gallery is a collection of small photos laid out on the page. A lightbox is the window that covers the screen and shows one of them large when it is pressed." },
    { slug: "video-player", diff: "A video player is a frame for controlling video with play, pause and captions. A lightbox is an overlay window that shows a photo large over the screen." },
  ],
  wrong: [
    { text: "Show a photo pop-up", slug: "popup", why: "You may get a layer pop-up that appears on its own like an ad, or a single-photo window without navigation. Say 'lightbox'." },
    { text: "Photo carousel", slug: "carousel", why: "You get a slider that moves sideways within the page. If you press to view it large over everything, it's a 'lightbox'." },
  ],
  anatomy: {
    markup: ["The thumbnail is an <img alt> inside a <button> (or an <a href> to the original photo). Pressing it calls showModal() on a <dialog>.", "Inside the window: a large <img alt> + caption + previous/next/close <button>s + the text '3 / 8'."],
    aria: ["Name the window with aria-label ('Photo viewer') or point aria-labelledby at the caption.", "When the position changes, announce it with role=\"status\" or aria-live."],
    keyboard: ["←/→: previous/next photo. Tab cycles only within the window.", "Esc: close and return focus to the pressed thumbnail."],
  },
};

export default term;
