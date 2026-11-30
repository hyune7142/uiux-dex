import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "dashboard-layout",
  tagline: "A screen that gathers key numbers and charts in one place to see at a glance",
  summary:
    "A screen that gathers the key information needed to reach a goal (numbers, charts, things to handle) in one place so it can be scanned. Nielsen Norman Group (Page Laubheimer, 2017) describes dashboards as \"collections of data visualizations, presented in a single-page view that imparts at-a-glance information on which users can act quickly\", and divides dashboards into operational ones for responding right now and analytical ones for making decisions later. Length and position (bars, lines) are read fastest, while pie, donut and 3D charts and showing size with color alone are read slowly. A common arrangement is a row of key numbers (metric cards) at the top → a large chart → tables and lists.",
  usage: [
    "The first screen for people who check many numbers every day, such as admin, sales and service status screens.",
    "Put the most important numbers at the top and front (left) — setting importance by reading order is the same as Apple HIG's layout principle. Put one shared filter such as the period (7 days, 30 days) at the top.",
    "Give numbers a point of comparison (▲12% versus last week), and don't signal good or bad with color alone (add arrows and text).",
    "The names for kinds of dashboards differ by source — NN/g: operational (conveys critical information quickly during time-sensitive tasks) and analytical (at-a-glance information for analysis and decisions); Carbon: presentation and exploration (search, sort, filter, roll-up, drill-down).",
  ],
  confusables: [
    { slug: "bento-grid", diff: "A bento grid is a way of arranging tiles of different sizes to introduce features. A dashboard layout is a type of screen for viewing real data numbers and charts every day, and it sometimes uses bento-shaped tiles for its arrangement." },
    { slug: "sidebar-layout", diff: "A sidebar is the section menu at the side of the screen. A dashboard is the content (metrics, charts) of the first screen chosen with that menu." },
    { slug: "stat-card", diff: "A stat card is a single card with one number + its change, placed at the top of this screen. A dashboard is the whole screen where such cards, charts and tables are arranged." },
    { slug: "pareto-principle", diff: "The Pareto principle says most results come from a few causes. When choosing what to put first on a dashboard, it serves as the criterion for picking out the few metrics that produce most of the use and value — this dictionary's note." },
    { slug: "small-multiples", diff: "Small multiples are a single set that splits the same chart by group to answer one question. A dashboard gathers different metrics and charts on one screen." },
  ],
  wrong: [
    { text: "Style the feature overview like a dashboard", slug: "bento-grid", why: "If it's intro tiles without data, that's a 'bento grid'. A dashboard is a screen that shows real numbers." },
    { text: "Show all the numbers as pie charts", why: "Pie and donut charts are slow for comparing sizes. Ask for bars or lines (Nielsen Norman Group)." },
  ],
  anatomy: {
    markup: [
      "Inside <main>: a heading (h1) + filters + a list of metric cards (<ul>, each card with name, value and change) + chart areas (<section> with headings) + a table (<table>).",
      "With CSS Grid, the card row is repeat(auto-fit, minmax(180px, 1fr)) and the row below is 2fr 1fr.",
    ],
    aria: [
      "Don't leave a chart as a picture only — provide a title and a text summary (or a table of the same data) with it.",
      "When changing the period changes the numbers, announce the changed summary with role=\"status\". Also show ups and downs with ▲▼ and text (WCAG 1.4.1).",
    ],
    keyboard: ["Tab passes through the filters (period selection), the table and list links in top-to-bottom order. If a chart has interactions, make the same values available by keyboard too."],
  },
  sourceTitles: {
    "https://developer.apple.com/design/human-interface-guidelines/layout": "Apple HIG — Layout (arranging in order of importance)",
  },
};

export default term;
