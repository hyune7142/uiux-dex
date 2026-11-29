import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "confirmshaming",
  tagline: "Decline wording that plays on guilt and shame",
  summary:
    "A dark pattern that triggers uncomfortable emotions such as guilt or shame to get people to do something they would not otherwise have done (deceptive.design). It usually words the opt-out button or link in a way that belittles the user, so declining feels like being the bad guy. FTC Appendix A calls it 'Confirm Shaming' — framing the alternative choice as a bad decision to steer people through shame — and NN/g lists it as an example of \"emotionally manipulative designs\".",
  usage: [
    "Examples (quoting the sources): to push a subscription purchase over a one-time purchase, the decline option reads \"No, I don't want to save money\" (FTC). In a dialog asking for an email address in exchange for a discount code, the decline link reads \"No thanks, I don't like saving money\" — NN/g calls such a link a \"manipulink\". A first-aid supply store's dialog asking permission to send notifications used \"No, I don't want to stay alive\" as the opt-out link (deceptive.design).",
    "NN/g: emotionally manipulative designs scare, guilt, or shame users into making a choice that the business favors. Checklist question — \"Could users feel ashamed, nervous, or guilty when declining a choice?\"",
    "EDPB 'Emotional Steering' (a guideline footnote ties it closely to 'Toying with Emotions'): using wording or visuals such as images and colors to create an overly positive (safe, rewarded) or overly negative (fearful, guilty, punished) mood that pushes people toward actions that are bad for their privacy. Its examples include stressing only negative consequences to someone trying to delete their account, such as \"you'll lose everything forever\" or that their friends will forget them. deceptive.design lists Confirmshaming (Anon, 2016) and Toying with emotion (Gray et al., 2018) as reference names.",
    "Honest alternative: give the decline option neutral wording such as 'No thanks' or 'Maybe later', in the same kind of button as the accept option — this dictionary's note.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "Deceptive patterns are the whole family of misleading designs; confirmshaming is the type within it that plays on emotions through decline wording." },
    { slug: "confirm", diff: "A confirmation dialog asks 'Are you sure?' before an action runs. The English names look alike, but confirmshaming uses the wording of the decline option to play on shame — the two overlap when a confirmation dialog's Cancel button is worded to belittle the user (this dictionary's note)." },
    { slug: "button", diff: "Button labels state plainly what will happen when pressed. Confirmshaming words the decline button or link to belittle the user (deceptive.design)." },
    { slug: "loss-aversion", diff: "Loss aversion is the tendency to feel the pain of losing more strongly. The FTC example that frames declining as a loss (\"No, I don't want to save money\") and the EDPB example that stresses only that you will lose everything when deleting an account both tap into that tendency — linking them to loss aversion is this dictionary's note." },
  ],
  wrong: [
    { text: "Make the decline button say 'No, I don't like discounts'", why: "That is exactly the kind of wording FTC and NN/g cite as examples of confirmshaming." },
    { text: "Ask 'Are you sure you want to delete?' before deleting", slug: "confirm", why: "That is a confirmation dialog that asks before a hard-to-undo action. If the option wording is neutral, it is not confirmshaming." },
  ],
  anatomy: {
    markup: ["Make both accept and decline <button>s, with the same sizing rules. The wording states the result plainly ('Sign up', 'No thanks') — this dictionary's note."],
    aria: ["The button's name is its wording, so belittling wording reaches screen reader users as is. Keep the names neutral — this dictionary's note."],
    keyboard: ["Both buttons are reachable with Tab, and closing the dialog with Esc is treated the same as declining — this dictionary's note."],
  },
  sourceTitles: {
    "https://www.ftc.gov/reports/bringing-dark-patterns-light": "FTC — Bringing Dark Patterns to Light (report page, September 2022)",
  },
};

export default term;
