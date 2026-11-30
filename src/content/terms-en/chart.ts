import type { TermEn } from "../schema";

const term: TermEn = {
  slug: "chart",
  tagline: "A picture that draws several values as bars, lines or points to show trends",
  summary:
    "Draws several values as marks such as bars, lines and points so comparisons and trends can be seen at a glance. Apple HIG says \"An effective chart highlights a few key pieces of information in a dataset, helping people gain insights and make decisions,\" and describes its parts as axes, ticks, grid lines, legend and title. shadcn/ui Chart is a component built on Recharts, and turning on accessibilityLayer \"adds keyboard access and screen reader support\". Apple HIG says to summarize the key message in a title and subtitle, not to rely on color alone, and not to make key information visible only through interaction.",
  table: {
    head: ["Relationship to show (GSS)", "Recommended chart"],
    rows: [
      ["Distribution", "Bar, box plot, etc."],
      ["Change over time", "Line, calendar heatmap"],
      ["Ranking", "Bar, etc."],
      ["Deviation from a reference", "Bar, etc."],
      ["Correlation", "Scatter plot, line"],
      ["Magnitude", "Bar"],
      ["Part-to-whole", "Bar, pie, donut, treemap, bubble"],
      ["Flow", "Sankey"],
    ],
  },
  usage: [
    "Bars to compare categories or show totals per period such as daily totals, lines for change and trends over time, and points for the relationship between two attributes and outliers (Apple HIG).",
    "In a bar chart, starting the y axis at 0 makes it easy to estimate values from bar height (Apple HIG).",
    "Use familiar sequences for tick values, such as 0, 5, 10 (Apple HIG).",
    "Summarize the chart's key message in words with a title and subtitle — especially important for VoiceOver users (Apple HIG).",
    "First decide which relationship to show, then pick the type — the table above (GSS) and Material's categories (change over time, category comparison, ranking, part-to-whole, correlation, distribution, flow, relationship).",
    "Use a headline title that states the conclusion and a formal statistical subtitle (GSS 'a headline title and a formal statistical subtitle').",
    "Don't draw in 3D — NN/g: drawing a 2-variable chart in 3D makes it much harder to read quickly and accurately. GSS also says to avoid 3D shapes.",
    "Apps: SwiftUI has Swift Charts (BarMark, LineMark, etc.), but Jetpack Compose has no chart in the official Compose and Material 3 component lists (checked 2026-11-27) — use a third-party library or draw it yourself.",
  ],
  confusables: [
    { slug: "stat-card", diff: "A stat card shows one metric as a big number. A chart draws several values as bars or lines to show comparisons or trends. A small chart sometimes goes inside a stat card." },
    { slug: "data-table", diff: "A data table lists values as text in rows and cells so you can read them exactly and sort them. A chart draws the same values as a picture to show trends and differences at a glance." },
    { slug: "meter", diff: "A meter shows one value within a range as a single bar. A chart draws several values together." },
    { slug: "bar-chart", diff: "A bar chart is one type of chart that compares values across categories by length. 'Chart' is the umbrella term for bars, lines, pies and so on." },
    { slug: "line-chart", diff: "A line chart is one type of chart that connects values over time with a line. Naming the shape keeps AI from drawing the wrong type." },
  ],
  wrong: [
    { text: "Make a step count number card", slug: "stat-card", why: "You get just one big number. To compare by weekday, say 'bar chart'." },
    { text: "Add a step count progress bar", slug: "progress-bar", why: "You get a single task progress bar. To draw several values, say 'chart'." },
  ],
  anatomy: {
    markup: [
      "Marks, axes, ticks, grid lines, legend, title, subtitle, annotations (Apple HIG's parts).",
      "On the web, draw with <svg>; shadcn/ui composes Recharts components as they are.",
      "Set colors with CSS variables such as --chart-1 and --chart-2, with separate dark mode values (shadcn/ui).",
    ],
    aria: [
      "Unlike an image, which has one name for one picture, a chart often needs a name for every important mark (Apple HIG).",
      "Write names out, like 'June 6' rather than '6/6', and say what a mark represents, not its color (Apple HIG).",
      "Hide the visible axis and tick text from assistive technologies — values come from the marks' names (Apple HIG). This dictionary's demo sets the axis text to aria-hidden.",
      "shadcn/ui turns on keyboard access and screen reader support with accessibilityLayer.",
    ],
    keyboard: [
      "Apple HIG: when navigating with the keyboard, provide a logical, predictable path, such as following the x axis.",
      "This dictionary's demo: one Tab to the group of bars, ←/→ to the neighboring bar, Home/End to the first and last bar.",
    ],
  },
  libraryNotes: {
    "mui:Charts": "MUI X",
    "swiftui:Chart": "Swift Charts",
  },
};

export default term;
