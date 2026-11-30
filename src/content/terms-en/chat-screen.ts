import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chat-screen",
  tagline: "A screen for back-and-forth, with a growing message history and an input bar below",
  summary:
    "A single screen where people, or a person and a bot, exchange text. Its backbone is a conversation history that builds up from top to bottom and an input bar (message bar) at the very bottom. ui-patterns.com: lets users interact with groups, individuals or the system through text messages (inbox, sent messages and new message screens). PatternFly ChatBot: made of a container, a Header, a History menu of past conversations, messages, a Footer holding the message bar, and a Toggle button that opens and closes it. Carbon (v10) chatbot: let users know they are talking to a bot, and state the bot's purpose.",
  kinds: {
    parent: "Chat screen",
    children: [
      { name: "Person-to-person messages", note: "Conversation list (inbox) → one conversation → new message (ui-patterns.com)" },
      { name: "Chatbot", note: "An 'AI' label, a name and quick response buttons on bot messages, in a window opened with a toggle button (PatternFly)" },
    ],
  },
  usage: [
    "Customer support, messages between people, AI assistants.",
    "For a bot, say up front that it's a bot and what it can help with (Carbon). PatternFly puts an 'AI' label on bot messages.",
    "Use Quick responses buttons so people can pick and tap their next reply (PatternFly).",
  ],
  confusables: [
    { slug: "chat-bubble", diff: "A chat bubble is the shape of one message (a component), while a chat screen is a whole screen that includes the history of bubbles, the input bar and the header." },
    { slug: "comment", diff: "Comments are a list of opinions under a post or article, while a chat screen is a conversation two people (or a person and a bot) exchange in real time." },
  ],
  wrong: [
    { text: "Make a speech bubble", slug: "chat-bubble", why: "You get only the shape of one message. For the whole screen with history, input bar and header, say 'chat screen'." },
    { text: "Make a comment box", slug: "comment", why: "You get a list of opinions under a post. For a conversation exchanged in real time, say 'chat screen'." },
  ],
  anatomy: {
    markup: ["Header (name, close) + conversation history (list) + footer (input field + send button). Wrap sending in a <form> so Enter sends (this dictionary's note)."],
    aria: ["role=\"log\" on the conversation history — MDN: a live region where new information is added in order, with chat logs and messaging history as examples. Give the input field a visible name (or aria-label)."],
    keyboard: ["Send with Enter (Shift+Enter for a new line is this dictionary's note), and keep focus in the input field after sending. Quick responses are buttons reached with Tab."],
  },
};

export default term;
