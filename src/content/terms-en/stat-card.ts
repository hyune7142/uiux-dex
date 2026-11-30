import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "stat-card",
  tagline: "A card that shows one key number and its change in large type",
  summary:
    "A card that holds a metric name, a big number and the change against a comparison period, like 'Today's revenue $12,400 ▲ 12% (vs last week)'. Three or four are placed side by side at the very top of a dashboard so you can see the current state at a glance. The Carbon Design System says a presentation dashboard shows the current state of key performance indicators (KPIs) related to a business problem, and says to cut metrics that aren't essential. If up and down are shown only with green and red, people who have trouble telling colors apart miss them, so use ▲/▼ shapes and text like 'up' as well (WCAG 1.4.1).",
  usage: [
    "The 3–4 key numbers at the very top of a dashboard or admin home screen (revenue, orders, visitors, conversion rate).",
    "Always attach what a number is compared with ('vs last week') — without a comparison you can't tell whether a number is good or bad.",
    "Up isn't always good (return rate, error count). Match the good/bad color to the meaning, not the direction.",
    "Carbon defines a dashboard KPI as \"a number with a single word description\". A small trend next to the number is a sparkline, and the total in the middle of a donut chart is the same kind of summary number (Cloudscape).",
  ],
  confusables: [
    { slug: "card", diff: "A general card introduces one subject with a photo, title and summary. A stat card is a kind of card that shows one number and its change in large type." },
    { slug: "dashboard-layout", diff: "A dashboard layout is a screen type that arranges metrics, charts and tables on one screen. A stat card is one number card placed at the top of that screen." },
    { slug: "count-up", diff: "A count-up is a motion effect where a number rises from 0. A stat card is the card that holds that number, and it works without motion (with the reduce-motion setting, show only the final value)." },
    { slug: "chart", diff: "A chart draws several values as bars or lines to show comparisons or trends. A stat card shows one metric as a big number." },
    { slug: "sparkline", diff: "A sparkline is a small trend graphic without axes placed next to a number. A stat card shows one metric as a big number — the two are often used together." },
  ],
  wrong: [
    { text: "Show revenue as a dashboard", slug: "dashboard-layout", why: "You get a whole screen layout with charts and tables. If it's a card that shows one number in large type, say 'stat card (KPI card)'." },
    { text: "Show the revenue number with a count-up", slug: "count-up", why: "Only the motion of the number rising gets specified, and the comparison period and amount of change are left out." },
  ],
  anatomy: {
    markup: ["Inside a card (<section> or <li>): metric name (heading) · number · change (▲/▼ + % + comparison period).", "Use font-variant-numeric: tabular-nums on the number so the digits don't shift."],
    aria: ["▲/▼ are aria-hidden, with hidden text 'up 12% vs last week' instead.", "When numbers change because the period was switched, don't announce each card — announce 'Switched to this week' just once with role=\"status\"."],
    keyboard: ["The card itself has no keyboard interaction. Only links to details and the period buttons are reached with Tab."],
  },
  libraryNotes: {
    "antd:Statistic": "Example placed inside a Card",
  },
};

export default term;
