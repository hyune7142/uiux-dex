import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "skeuomorphism",
  tagline: "Imitating real objects to show how something is used",
  summary:
    "Design that makes on-screen elements look (or handle) like real objects, using familiarity to show how they're used. NN/g calls it \"a design practice incorporating real-world elements into digital interfaces to create a sense of familiarity with new interfaces\", and IxDF describes \"interface objects that mimic their real-world counterparts in how they appear and/or how the user can interact with them\", giving the example of the recycle bin icon for discarding files. IxDF connects this to affordance — it's a way of expressing affordances on digital screens. NN/g also uses the word for the early-2000s visual trend that overused real textures, shadows and gradients.",
  usage: [
    "When teaching an unfamiliar operation by leaning on a familiar object — trash, folder and document icons (NN/g), a shopping cart with wheels and wire mesh, a smartwatch face with hands (IxDF).",
    "NN/g gives the example of Amazon removing the Kindle Fire's 3D wooden bookshelf once users got used to e-book readers — once people know how to use something, the imitation may no longer be needed.",
    "Overdone, it makes the screen cluttered and slow because of textures and shadows (NN/g). The imitated object can also disappear and the meaning get lost, like the floppy disk (save) (IxDF).",
    "NN/g distinguishes it from realism — realism imitates textures purely to decorate, while skeuomorphism supports a metaphor that teaches how to use something.",
  ],
  confusables: [
    { slug: "flat-design", diff: "Flat design is a flat style that removes 3D and texture imitation, and it spread as a reaction against skeuomorphism (NN/g, IxDF)." },
    { slug: "neumorphism", diff: "Neumorphism's name comes from 'New skeuomorphism', but it doesn't imitate objects; it's a minimal style with only soft shadows on a panel of the background color (IxDF)." },
    { slug: "affordance", diff: "An affordance is the possible action between an object and a person. Skeuomorphism is a way of revealing it on screen in the shape of a real object (IxDF: it provides perceived affordances)." },
  ],
  wrong: [
    { text: "Lay leather and wood textures over the whole app", why: "Imitating texture without meaning is closer to what NN/g calls realism (decoration). Skeuomorphism is when there's a metaphor that teaches how to use something." },
    { text: "Use neumorphism to make it like a real button", slug: "neumorphism", why: "Neumorphism isn't imitation of real objects but a style of soft shadows on a panel of the background color." },
  ],
  anatomy: {
    markup: ["The imitated picture is decoration, and the function is built with real elements (<button>, drag and drop and its alternative button) (this dictionary's note)."],
    aria: ["Don't make people understand the meaning from the picture alone; give a name label (accessible name) too — some people don't know the imitated object (this dictionary's note, IxDF's floppy disk example)."],
    keyboard: ["For actions imitated with drag and drop, provide a button that does the same thing with the keyboard too (this dictionary's note)."],
  },
};

export default term;
