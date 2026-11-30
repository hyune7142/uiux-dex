import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "comment",
  tagline: "Opinions and replies left under a post or issue, with the author and time",
  summary:
    "Shows the opinions people left under a target such as a post or issue, with an avatar, author, time, body and actions (reply, like, etc.), and attaches replies indented below. Atlassian describes Comment with \"A comment displays discussions and user feedback.\", makes replies by putting comments inside comments, and has an edited marker and a saving state. J.P. Morgan's Salt design system says the Comments pattern \"enables users to post, view, and interact with user-generated content\", and splits it into a new-comment input field and comment cells (author, avatar, information such as the time, body).",
  usage: [
    "When opening a discussion about a target such as a page, post or issue (Ant Design 4).",
    "Always show the time, and if it was edited, show 'Edited' with the last edit time while keeping the original posting time too (Salt).",
    "Show the time in the viewer's locale format and time zone (Salt).",
    "Match the comment heading level to the document so heading levels aren't skipped — Atlassian defaults to h3 and changes it with headingLevel.",
  ],
  confusables: [
    { slug: "chat-bubble", diff: "Chat bubbles pile up on both sides in time order as a back-and-forth conversation. Comments hang below a target aligned to one side, and replies continue indented below the original comment." },
    { slug: "timeline", diff: "A timeline links events with dots and lines in time order. Elastic EUI's comment list is built on a timeline and sometimes shows user comments and system records together." },
    { slug: "media-object", diff: "A media object is a layout that puts text beside an image, and it can be nested (MDN). A comment's text beside the avatar and its replies can be built with that layout." },
    { slug: "chat-screen", diff: "A chat screen is a conversation two people (or a bot) exchange in real time; comments are a list of opinions hanging below a post." },
  ],
  wrong: [
    { text: "Show the comments like a chat", slug: "chat-bubble", why: "You get a bubble conversation split to both sides, with no reply indentation. For opinions below a target, say 'comment'." },
    { text: "Make an activity timeline", slug: "timeline", why: "You get an event list of dots and lines, with no replies or likes. When people exchange opinions, say 'comment'." },
  ],
  anatomy: {
    markup: [
      "Avatar + header (author, time, edited) + body + action row; replies are attached indented as children (Atlassian, Ant Design 4).",
      "Salt: a new-comment input field on top, and in each comment cell the author, avatar, secondary information (time, role, edited) and body.",
      "Give the time with <time datetime> so there's also a machine-readable value.",
    ],
    aria: [
      "Name the comment list with aria-label or aria-labelledby (Elastic EUI).",
      "EUI says to give each comment an avatar name (timelineAvatarAriaLabel).",
      "This dictionary's demo: Like is an aria-pressed toggle button.",
    ],
    keyboard: [
      "The actions (reply, like) are buttons, so you reach them with Tab and press them with Enter/Space.",
      "This dictionary's demo: pressing 'Reply' focuses the input field below that comment, and sending moves focus to the new reply.",
    ],
  },
};

export default term;
