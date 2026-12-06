// Thin or overlapping articles unpublished in the 2026-12 content consolidation,
// each pointed at the stronger page that already covers its topic.
const MERGED_ARTICLES: Array<[string, string]> = [
  ['/launch-monitors/skytrak-st-max-review', '/launch-monitors/skytrak-st-max-vs-rapsodo-mlm2pro'],
  ['/gps-watches/garmin-approach-s12-review', '/gps-watches/bushnell-ion-elite-vs-garmin-approach-s12'],
  ['/launch-monitors/rapsodo-mlm1-review', '/launch-monitors/shot-scope-lm1-review'],
  ['/launch-monitors/shot-scope-lm1-vs-rapsodo-mlm1', '/launch-monitors/shot-scope-lm1-review'],
  ['/launch-monitors/launch-monitor-hidden-costs', '/launch-monitors/golf-simulator-software-costs-gspro-e6-connect-awesome-golf'],
  ['/launch-monitors/best-launch-monitor-without-subscription', '/launch-monitors/best-budget-golf-launch-monitors-2026'],
  ['/launch-monitors/square-golf-vs-garmin-r10', '/launch-monitors/square-golf-home-edition-review'],
  ['/launch-monitors/rapsodo-mlm2pro-vs-square-golf', '/launch-monitors/square-golf-home-edition-review'],
]

export const ARTICLE_REDIRECTS = MERGED_ARTICLES.map(([source, destination]) => ({
  source,
  destination,
  permanent: true,
}))
