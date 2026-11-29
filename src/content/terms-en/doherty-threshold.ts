import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "doherty-threshold",
  tagline: "When responses get well under a second, the flow of work isn't broken",
  summary:
    "The principle that people's work speed rises sharply when the computer responds fast enough not to keep them waiting (roughly under 0.4 seconds). It comes from a report by IBM's Doherty and Thadhani (Walter J. Doherty & Arvind J. Thadhani, 1982): with a system response time of 3 seconds, a developer handled about 180 transactions per hour, and cutting it to 0.3 seconds raised that to 371, a 106% increase. The figure '400ms' is a popular way of summarizing this result (Laws of UX).",
  usage: [
    "Weight of the evidence: the original source is not a peer-reviewed experiment but an IBM report of measurements from 1980s mainframe workplaces. The more widely used benchmark is Nielsen Norman Group's three response-time limits — 0.1 second (feels like an instant reaction), 1 second (the flow of thought stays uninterrupted), and 10 seconds (the limit for keeping attention).",
    "Making it actually fast comes first. Then protect perceived speed — show a pressed state the moment it's pressed, reflect the result in advance (optimistic updates), show a spinner or skeleton past 1 second, and a progress bar and cancel button past 10 seconds.",
    "Don't deliberately add long decorative animations to hide the wait. If motion delays the response, you are breaking the Doherty threshold yourself.",
  ],
  confusables: [
    { slug: "duration", diff: "The Doherty threshold is the time from a press until the system responds; duration is how long a single motion that comes as part of the response plays." },
    { slug: "fitts-law", diff: "Fitts's law is the time a person takes to move to a target and press it; the Doherty threshold is the time the system takes to respond after the press." },
    { slug: "spinner", diff: "A spinner is an indicator that says 'processing' while you wait; the Doherty threshold is the benchmark of responding fast enough that no such indicator is needed. Past 1 second, show a spinner." },
    { slug: "skeleton", diff: "A skeleton is a placeholder that makes a slow response feel less tedious; the Doherty threshold is the benchmark of cutting the response itself to under 0.4 seconds." },
  ],
  wrong: [
    { text: "Add a spinner while loading", slug: "spinner", why: "You only get an indicator that signals the wait. The Doherty threshold is a benchmark for reducing the wait itself." },
    { text: "Make the button bigger so it feels faster", slug: "fitts-law", why: "That's the movement time before the press (Fitts). It's different from the response speed after the press." },
  ],
  anatomy: {
    markup: [
      "It is not a UI component but a design benchmark. On screen it shows up as immediate reaction to a press (the :active state, optimistic updates), delay indicators (spinner, skeleton, progress bar), and prefetching (<link rel=\"prefetch\">).",
      "Don't show a delay indicator right away; show it after about 0.3 to 1 second so it doesn't flash on fast responses.",
    ],
    aria: [
      "When results change, announce them with role=\"status\" (aria-live=\"polite\"), like '12 results' (WCAG 4.1.3). While waiting, aria-busy=\"true\".",
      "Don't cut off input with a time limit because the response is slow (WCAG 2.2.1).",
    ],
    keyboard: ["There is no keyboard interaction. Even while waiting for a response, don't let focus disappear or jump somewhere unexpected, and don't move focus arbitrarily when results arrive."],
  },
  sourceTitles: {
    "https://archive.computerhistory.org/resources/access/text/2024/03/102751398-05-01-acc.pdf": "IBM (1982) — The Economic Value of Rapid Response Time (Computer History Museum archived copy)",
  },
};

export default term;
