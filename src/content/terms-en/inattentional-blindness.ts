import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "inattentional-blindness",
  tagline: "When absorbed in something else, you miss what's right in front of you",
  summary:
    "The phenomenon of missing something plainly in front of you because your attention is focused elsewhere (NN/g summary). The Decision Lab writes that it occurs when individuals \"fail to notice something unexpected in their visual field because their attention is directed elsewhere\". The name was formally given by Arien Mack and Irvin Rock in a 1998 book, and it became widely known through Simons & Chabris's 1999 'invisible gorilla' experiment — while counting passes by players in white, about half failed to see a person in a gorilla suit walk through for nearly 9 seconds (The Decision Lab).",
  usage: [
    "It differs from change blindness: inattentional blindness happens even when nothing changes — you simply don't see what's there (The Decision Lab). Being visible doesn't mean being perceived (The Decision Lab).",
    "The higher the cognitive load and the more unexpected the thing, the easier it is to miss (The Decision Lab). The 1972 crash of Eastern Air Lines Flight 401, in which a cockpit absorbed by a faulty landing gear indicator light in flight failed to notice that the autopilot had disengaged and the plane was slowly descending, was not caused by inattentional blindness alone, but it became a foundational case in the fields of human factors and system design (The Decision Lab).",
    "This dictionary's note: on screen, while users are absorbed in one task, new feature announcements or warnings placed elsewhere can go unseen for the same reason. Put what they must see inside the flow of what they're doing.",
  ],
  confusables: [
    { slug: "change-blindness", diff: "Change blindness is failing to notice that something changed; inattentional blindness is failing to see something that is there, even though nothing changed, because attention is elsewhere (The Decision Lab)." },
    { slug: "selective-attention", diff: "Selective attention is the process of picking out only what is relevant to your goal; inattentional blindness is the phenomenon of missing the unexpected as a result of attention being focused that way. This dictionary's note: the more you pick out, the more you also miss." },
  ],
  wrong: [
    { text: "Post the fee notice as an announcement at the very top of the screen", why: "A user absorbed in entering the amount may not see an announcement outside that flow." },
    { text: "Make the notice flash so it stands out", why: "Flashing must be no more than 3 times per second (WCAG 2.3.1), and it's distracting. Put the notice inside the flow of what the user is doing." },
  ],
  anatomy: {
    markup: ["It is not a UI component but a perceptual phenomenon. On screen it shows up as placing information people must see inside the flow of what they're doing (next to the input field, in the confirmation step)."],
    aria: ["Link a notice that updates as the user types to the input field with aria-describedby, so screen readers also read it with that field."],
    keyboard: ["There is no keyboard interaction."],
  },
};

export default term;
