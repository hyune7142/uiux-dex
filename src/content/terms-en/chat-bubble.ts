import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chat-bubble",
  tagline: "A rounded box that shows one message in a conversation on the sender's side",
  summary:
    "In a chat conversation, each message is held in a rounded box: what I sent sits on the end side (the right, for text written left to right) and what I received on the start side. shadcn separates Bubble (\"Displays conversational content in a message bubble\") from Message, which has an avatar, header, footer and alignment, and says to use the end alignment for user messages. Ant Design X has Bubble (\"A bubble component for chat.\") with placement (start, end), avatar, loading and typing (an effect where characters appear one by one). shadcn says not to convey meaning by color alone, but to use it together with text, alignment or icons.",
  usage: [
    "Screens where messages pile up in order, such as one-to-one chat, customer support and AI conversations (Ant Design X \"chat scenarios\").",
    "Put the avatar, name, time and message actions on the Message, not the bubble (shadcn).",
    "Don't leave telling the sender's side to color alone (shadcn).",
  ],
  confusables: [
    { slug: "tooltip", diff: "In Korean, a tooltip is also sometimes called a 'speech bubble', but it's a description that briefly appears when you hover over or focus a button. A chat bubble is one message that stays in the conversation history." },
    { slug: "comment", diff: "A comment hangs below a target such as a post or issue, with the author and time, and replies continue with indentation. Chat bubbles pile up on both sides in time order as a conversation between two people (or an AI)." },
    { slug: "chat-screen", diff: "A chat screen is the whole screen holding the history where bubbles pile up, the input row and the header; a chat bubble is the shape of one message inside it." },
  ],
  wrong: [
    { text: "Show the message as a speech-bubble tooltip", slug: "tooltip", why: "You get a tooltip that briefly appears on hover. For messages that pile up in the conversation history, say 'chat bubble'." },
    { text: "Attach the messages like comments", slug: "comment", why: "You get a comment list with authors and reply indentation. For a back-and-forth conversation, say 'chat bubble'." },
  ],
  anatomy: {
    markup: [
      "The bubble (Bubble) + the message wrapping it (Message: avatar, header, footer, alignment) (shadcn).",
      "Group bubbles sent in a row by the same person (shadcn BubbleGroup).",
    ],
    aria: [
      "shadcn Bubble and Message handle only the visible shape — give conversation-level meaning (role) to the surrounding conversation list.",
      "MDN calls role=\"log\" \"a live region where new information is added in a meaningful order\" and gives chat logs as an example. The default aria-live is polite.",
      "Make clickable bubbles real <button> or <a> elements (shadcn).",
    ],
    keyboard: [
      "The bubble itself isn't operated.",
      "This dictionary's demo: sending with Enter in the input field adds my bubble, and focus stays in the input field.",
    ],
  },
};

export default term;
