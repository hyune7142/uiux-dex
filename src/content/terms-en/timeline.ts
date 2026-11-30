import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "timeline",
  tagline: "A record of what happened, strung in time order along a vertical line",
  summary:
    "A list that shows what happened in time order, connected by a vertical line and dots — like delivery tracking's 'Ordered → Shipped → Out for delivery', a company history, or an issue's activity log. Each event has a time (<time>) and a one-line description, and whether the newest is at the top or the bottom is settled once for the screen. GitHub's Primer design system defines a timeline as items connected by a vertical line, and is moving to render it as an ordered list (<ol>) with list items. Unlike a step indicator, which shows the steps ahead, a timeline is a record of things that have already happened.",
  usage: [
    "Processing records for deliveries, orders and applications, change histories of documents and issues, company and product histories.",
    "Decide whether the newest is at the top (activity log) or the bottom (history), and show times as both '3 minutes ago' and the exact date (the exact value in <time datetime>).",
    "Don't separate states by dot color alone — also write text like 'Delivered'.",
  ],
  confusables: [
    { slug: "step-indicator", diff: "A step indicator shows the steps 'still to do' and where you are now, and lets you go back to finished steps. A timeline only records what 'has already happened' and when." },
    { slug: "list", diff: "A list is a group of items that may have no order. In a timeline time order is the point, so it's an <ol> with times attached, connected by a vertical line." },
    { slug: "calendar", diff: "A calendar puts events on a grid of date cells so you can see 'when it's free'. A timeline lines events up in a row so you can see 'in what order things happened'." },
    { slug: "comment", diff: "Comments are opinions people leave under a subject, with replies indented. A timeline connects things that happened with dots and a line in time order." },
    { slug: "uniform-connectedness", diff: "Uniform connectedness is the perceptual principle that things joined by a line are seen as one group. This dictionary's note: a timeline's line makes the events look like one flow." },
    { slug: "feed", diff: "A feed is a continuous stream gathering posts from many sources; a timeline is a record of one subject's events lined up in time order." },
    { slug: "gantt-chart", diff: "A Gantt chart draws a start-to-end duration bar for each task on a time axis to show overlap and progress. A timeline is a list of things that happened, laid out in time order." },
  ],
  wrong: [
    { text: "Show the delivery stages as steps", slug: "step-indicator", why: "You get a step indicator of steps ahead, like 'Order → Payment → Delivery', without the actual time records. For past records, say 'timeline'." },
    { text: "Show the delivery records on a calendar", slug: "calendar", why: "Only dots get marked on a grid of date cells, so the order and times within a day aren't visible." },
  ],
  anatomy: {
    markup: ["<li> inside <ol>: dot and line (decorative, aria-hidden) + status text + <time datetime=\"2026-12-03T14:10\">.", "Draw the vertical line with ::before."],
    aria: ["List name: aria-label=\"Delivery history\". On the current status row, use aria-current=\"step\" or put 'Current' in text.", "If new records are added in real time, announce them once with role=\"status\"."],
    keyboard: ["There is no keyboard interaction. Only links within rows (view the waybill) are reached with Tab."],
  },
  libraryNotes: {
    "mui:Timeline": "Lab",
  },
};

export default term;
