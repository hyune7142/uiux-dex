import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "authority-principle",
  tagline: "We follow people who seem to have authority more readily",
  summary: "The tendency to follow people perceived to be in positions of authority, such as government leaders, police officers, doctors, lawyers and professors (NN/g). The Decision Lab explains it as 'authority bias': being more influenced by an authority figure's opinions and judgments, accepting or following them without weighing the content. It is one of the six principles of persuasion described by Robert Cialdini (NN/g).",
  usage: [
    "Experiments (NN/g): in Leonard Bickman's 1974 study, when a person in a security guard's uniform told passers-by to give someone a dime, 92% complied, but when the same person wore street clothes, it was 42%. In Stanley Milgram's obedience experiment, 65% of participants went up to the highest voltage (NN/g) — The Decision Lab writes that this experiment took place at Yale in 1961 and was highly controversial ethically because of its deception and the distress it caused participants.",
    "In UX (NN/g): in decisions requiring expert knowledge, such as finance, law and medicine, users lean on authorities. Elements that raise trust — photos of authority figures (a doctor in a white coat, a lawyer in a suit), symbols of authority (the medical staff emblem, the scales of justice), logos of well-known institutions, and quotes and endorsements from experts and celebrities.",
    "Ethics (NN/g): invoking authority does not make it acceptable to deceive with false authority. Borrowing authority from another field — say, a famous opera singer endorsing a math tutoring app — is not an expert assessment of the product's quality, even if true. Publish customer logos only with consent to make them public. The Decision Lab says phrases like 'dermatologist approved' or 'clinically proven' lose consumers' trust when false or exaggerated, citing the US FTC's 2014 action against Gerber's false baby formula advertising.",
  ],
  confusables: [
    { slug: "social-proof", diff: "Social proof is following the signal 'many people chose it'; the authority principle is following the signal 'an expert or authority recommended it'. As in NN/g's example, they are sometimes used together on one screen (a quote from a business publication + Amazon star ratings)." },
    { slug: "testimonials", diff: "A testimonials section is a screen section carrying customers' words; the authority principle is why, among them, recommendations from experts and authorities carry more weight. NN/g writes that you should check whether the recommender is an authority in the same field as the product." },
  ],
  wrong: [
    { text: "Use a photo of a model in a white coat so it looks like a doctor recommends it", why: "NN/g flags deceiving users with false authority as an ethical problem." },
    { text: "Show the number of buyers and the star rating in large type", slug: "social-proof", why: "That's social proof, showing many people's choices. The authority principle shows the judgment of experts and authorities." },
  ],
  anatomy: {
    markup: ["It's a persuasion principle, not a UI component. On screen it appears as expert introductions and endorsements, certification marks, institution logos and quotes from press coverage."],
    aria: ["Give certification marks and institution logos their names as alternative text (alt), and state in text what was certified, not just the mark."],
    keyboard: ["There is no keyboard interaction. Give links to the original certificate a name that tells where they go."],
  },
};

export default term;
