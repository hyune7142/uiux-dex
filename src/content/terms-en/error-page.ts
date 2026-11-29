import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "error-page",
  tagline: "The page shown when the page you want is missing or the service has stopped",
  summary:
    "A page that takes the place of a page that cannot be found (404). The U.S. Web Design System (USWDS) 404 template is a page that tells users the requested page does not exist and what to do next. It is built from six parts — error description (heading) → cause → how to fix it → actions (buttons and links) → other help channels → the error code in small print — and USWDS advises plain, short language, avoiding playful wording, apologizing without blaming the user, and keeping the same look as the site with the main navigation in place. The GOV.UK Design System also uses the heading 'Page not found' with short text that does not blame the user, and advises against technical terms such as '404' or 'bad request', light words such as 'oops', and red text as a warning. The two disagree on the error code — USWDS says to keep it small, while GOV.UK says not to use technical terms.",
  kinds: {
    parent: "Error pages",
    children: [
      { name: "Page not found (404)", note: "When the requested page does not exist. Both USWDS and GOV.UK cover it." },
      { name: "Problem with the service", note: "When an unexpected problem occurs. Heading 'Sorry, there is a problem with the service'; keep what the user entered saved for a while (GOV.UK)." },
      { name: "Service unavailable (maintenance or closed)", note: "When the service has been closed deliberately. Give the date and time it will be available again, or what to do if it has closed for good (GOV.UK)." },
    ],
  },
  usage: [
    "When users followed a broken link, the page was deleted, or the address was mistyped (USWDS). Tell them to check the address if they typed it, or that they copied all of it if they pasted it (GOV.UK example text).",
    "Do not leave it as a dead end: give paths to the homepage, contact and search (USWDS). If the header already has a search box, do not add another one.",
    "Do not use it for input field errors or submission errors — use an error message next to the field or an alert for those (USWDS).",
  ],
  confusables: [
    { slug: "empty-state", diff: "An empty state is when the screen opened properly but has zero items to show. An error page is when the page itself does not exist (404) or the service has stopped and cannot be opened." },
    { slug: "inline-error", diff: "An inline error message is text attached next to an input field. USWDS says not to use the 404 template for form validation errors but to use field errors and alerts." },
  ],
  wrong: [
    { text: "Show a 404 screen when there are no results", slug: "empty-state", why: "Zero search or list results are handled with an empty state. A 404 is for when the page itself does not exist." },
    { text: "Make it cute: 'Oops! Looks like you got lost 😅'", why: "USWDS and GOV.UK both say to avoid playful wording. Ask for wording that apologizes and tells users what to do next." },
  ],
  anatomy: {
    markup: [
      "Inside the same <header>, main navigation and <footer> as other pages, a <main> with an <h1> (what went wrong) + a description <p> + action links.",
      "Make the <title> unique, such as 'Page not found' — screen readers often read it first when the page opens (USWDS, WCAG 2.4.2).",
      "The server returns this page with an actual 404 status code (this dictionary's note — neither source covers status codes).",
    ],
    aria: ["This dictionary's note: put what went wrong in the <h1>, and, as GOV.UK says, do not warn with color such as red text."],
    keyboard: ["The only things to operate are links and buttons. Tab passes through the main navigation → the links in the content, in that order."],
  },
};

export default term;
