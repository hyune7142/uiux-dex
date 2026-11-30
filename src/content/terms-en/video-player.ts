import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "video-player",
  tagline: "A frame for watching video while controlling play, pause, sound and captions",
  summary:
    "A frame for playing and pausing a video within the page and controlling sound, position and captions. HTML <video> is the element that \"embeds a media player which supports video playback into the document\", and with the controls attribute the browser provides volume, seeking, and pause/play controls (MDN). Pinterest's design system Gestalt gives its Video component a control bar (controls) and a caption file (captions, .vtt). MDN says to provide both captions that accurately capture the content and a transcript — captions let people who have trouble hearing follow along while watching, and a transcript lets people review it at their own pace.",
  usage: [
    "When letting people watch an explainer, how-to or introduction video right on the page.",
    "Attach captions with <track>. The format is WebVTT (.vtt) (MDN).",
    "Provide a transcript along with the captions (MDN).",
    "Use autoplay with care and only when really needed (Gestalt). Modern browsers block autoplay of videos with sound (MDN).",
  ],
  confusables: [
    { slug: "lightbox", diff: "A lightbox is an overlay window where you click a small photo to see it large over the screen. A video player is the frame for controlling the video itself with play, pause and captions, and it can go in a page or inside a lightbox." },
    { slug: "carousel", diff: "A carousel shows several items one after another. A video player plays one video over time." },
    { slug: "lottie", diff: "Lottie draws a vector animation file (JSON) in place, while a video player plays pixel video." },
    { slug: "aspect-ratio", diff: "Aspect ratio is the rule that reserves the player's space in a shape such as 16:9, while a video player is the component with play and pause controls." },
  ],
  wrong: [
    { text: "Add a video slide", slug: "carousel", why: "You get a carousel that flips through several items. To play one video, say 'video player (<video controls>)'." },
    { text: "Pop the video up large", slug: "lightbox", why: "You only get an overlay window, and captions and a transcript are easily left out. Say 'a video player with captions and a transcript' as well." },
  ],
  anatomy: {
    markup: [
      "<video controls src poster> — poster is the image shown while the video is downloading (MDN).",
      "<track kind src srclang label default>. If kind is omitted it's subtitles; with subtitles, srclang is required; and default goes on only one track per media element (MDN).",
      "kind: subtitles (transcription or translation of the dialogue — when the sound is heard but not understood), captions (dialogue, sound effects, music, etc. — when the sound can't be heard), descriptions (a spoken summary of what's on screen), chapters, metadata (MDN).",
    ],
    aria: [
      "With controls, you use the browser's built-in controls. Gestalt's control bar isn't the built-in controls; it's custom-built.",
      "Provide both captions and a transcript. Check that automatically generated captions are accurate (MDN).",
    ],
    keyboard: [
      "With controls, the browser provides the playback controls (MDN).",
      "This dictionary's demo: a custom-built 'Captions' button turns captions on and off with Enter/Space (aria-pressed).",
    ],
  },
  libraryNotes: {
    "swiftui:VideoPlayer": "AVKit",
  },
};

export default term;
