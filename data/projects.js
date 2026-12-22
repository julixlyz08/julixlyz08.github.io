/* =============================================================
   projects.js: ALL your projects live here.

   To ADD a project: copy one whole { ... } block (from its opening
   brace to its closing brace and comma), paste it, and edit the text.
   To REMOVE one: delete its block. Projects appear in this order.

   Field guide:
   - id:          short unique name, no spaces (used internally)
   - context:     e.g. "Team capstone · CSUN"
   - shortDescription: optional; for the featured project, used on its regular-size card
   - highlight:   one key result shown on the card ("" to hide)
   - categories:  filter ids from PROJECT_FILTERS (above PROJECTS), e.g. ["finance"]
   - image.src:   screenshot path, e.g. "assets/images/credit-risk.webp"
   - image.full:  optional bigger version shown when the screenshot is clicked
                  (leave "" to show a "coming soon" placeholder)
   - links:       leave "" to hide a button; links.extra is an optional list
                  of extra buttons: [{ label: "...", href: "..." }]
   - details.parts: optional list of parts for a project series:
                  [{ title: "...", finding: "...", github: "..." }]
   - details:     text ("...") becomes a paragraph,
                  a list (["...", "..."]) becomes bullet points,
                  "" hides that section completely
   - Anything starting with "TODO" shows as a highlighted reminder.
   ============================================================= */

// Project filters, shown as buttons above the projects. "All" is added automatically.
// To add a filter: add a line here, then add its id to the projects' categories.
const PROJECT_FILTERS = [
  { id: "finance", label: "Finance & Valuation" },
  { id: "supply-chain", label: "Supply Chain & Operations" },
  { id: "forecasting", label: "Forecasting" },
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "media-consumer", label: "Media & Consumer" },
];

const PROJECTS = [
  {
    // Source: github.com/julixlyz08/robinhood-unbundled (README and outputs/)
    id: "robinhood",
    categories: ["finance", "forecasting"],
    tier: "featured",
    title: "Robinhood, Unbundled",
    context: "Personal project",
    description: "Robinhood reports revenue for each product but profit only for the whole company. I split it into five businesses, estimated each one's profit and value, and forecast its Q3 2026 revenue nine days before the earnings report.",
    // Shorter description used when a filter shows this project as a regular-size card
    shortDescription: "Robinhood split into five businesses, with a Q3 2026 revenue forecast scored against the reported results.",
    highlight: "My Q3 2026 revenue forecast landed within 0.6% of reported revenue, and was more accurate line by line than the Zacks analyst consensus.",
    tags: ["Python", "pandas", "Forecasting", "Backtesting", "Financial modeling", "Valuation", "Tableau"],
    image: {
      src: "assets/images/robinhood.webp",
      alt: "Dot chart of Q3 2026 forecast errors by revenue line: my forecast was within $1M on options and closer than the Zacks consensus overall, $82M of total line errors vs $108M",
    },
    links: {
      github: "https://github.com/julixlyz08/robinhood-unbundled",
      tableau: "https://public.tableau.com/app/profile/julie.loyez/viz/RobinhoodUnbundled/RobinhoodUnbundled",
    },
    details: {
      question: "Robinhood reports profit only for the whole company. Split into five businesses (options, stocks, crypto, prediction markets, subscriptions & banking), does each make money, how much does it earn per trade, is it beating competitors, and what is it worth? And can its next quarter be forecast from public monthly data?",
      data: "Robinhood's quarterly earnings releases (Q2 2021 to Q3 2026), each reconciled to reported totals, and its monthly operating data; competitors' releases and filings (Interactive Brokers, Schwab, Coinbase, SoFi, Webull); the Zacks consensus; prices and analyst estimates from Yahoo Finance and stockanalysis.com.",
      whatIDid: [
        "Split Robinhood's revenue into five businesses and calculated what it earns per trade in each, separating the Bitstamp exchange from the app.",
        "Estimated each business's profit with transparent cost-split rules, and stress-tested what happens if customers trade 10–50% less.",
        "Valued each business like its closest listed competitor (sum of the parts) and compared the total with the stock market's value.",
        "Forecast Q3 2026 revenue line by line from monthly activity data nine days before the report (backtested on nine quarters), then scored it against the reported results and the Zacks consensus.",
      ],
      findings: [
        "Trading revenue grows because customers trade more, not because Robinhood charges more: it still earns about $0.44 per options contract.",
        "If customers trade 30% less, revenue falls 18% but operating profit falls 37%: fixed costs make profit move about twice as fast.",
        "Prediction markets already bring in more than crypto ($156M vs $100M in Q2 2026), about a year after launch.",
        "Valued like its competitors, Robinhood is worth about $57B; the stock market valued it at $89B, about $32B of bet on continued fast growth.",
        "The Q3 forecast was within 0.6% of reported revenue ($1,432M vs $1,424M), with $82M of total line errors vs $108M for the Zacks consensus. The misses came from earnings per trade, not activity.",
      ],
      role: "Independent project: I collected the data, built the models and the forecast, scored my own forecast, and built the Tableau dashboard.",
    },
  },

  {
    // Sources: the READMEs of the four repos below, and CONCLUSION.md in amc-debt-and-survival.
    id: "amc-series",
    categories: ["finance", "forecasting", "media-consumer"],
    tier: "main",
    title: "AMC: From Box Office to Balance Sheet",
    context: "Personal project series · 4 parts",
    description: "Four connected projects that follow AMC from the box office to the balance sheet, built from every AMC 10-Q and 10-K.",
    highlight: "AMC needs about 168 million U.S. guests a year to stop burning cash. It has 165 million, and $3.2bn of debt falls due in 2029.",
    tags: ["Python", "pandas", "statsmodels", "Tableau", "SEC XBRL", "Forecasting", "Financial modeling", "Statistical testing"],
    image: {
      src: "assets/images/amc-series.webp",
      alt: "Bar chart of AMC's U.S. attendance from 2015 to the last four quarters (165 million), against break-even lines at 168 million to stop burning cash and 184 million to report a profit",
    },
    links: {
      github: "",
      tableau: "",
      // Extra buttons, shown in this order.
      extra: [
        { label: "Read the conclusion", href: "https://github.com/julixlyz08/amc-debt-and-survival/blob/main/CONCLUSION.md" },
        { label: "Dashboard: AMC's debt", href: "https://public.tableau.com/app/profile/julie.loyez/viz/AMCCanitcarryitsdebt/AMCdebtandsurvival" },
        { label: "Related: movie profitability", href: "https://github.com/julixlyz08/movie_profitability_analysis" },
      ],
    },
    details: {
      question: "AMC is the world's largest cinema chain, and its guests spend more per visit than ever. So why did its share price fall 97%, and can the company survive on what its theatres earn?",
      parts: [
        { title: "Attendance forecast & subscription model", finding: "About 170 million U.S. guests next year (8-in-10 range 151 to 215 million); knowing the film slate did not improve the forecast.", github: "https://github.com/julixlyz08/amc-attendance-forecast-subscription" },
        { title: "Stock vs attendance", finding: "No link: share issuance (70 to 86 times more shares) explains the whole 97% fall in the price.", github: "https://github.com/julixlyz08/amc-stock-vs-attendance" },
        { title: "How AMC makes money", finding: "Snacks now earn AMC as much as tickets; the theatres roughly break even, and interest turns that into large losses.", github: "https://github.com/julixlyz08/amc-how-it-makes-money" },
        { title: "Debt and survival", finding: "Debt now costs about 12% a year; shares paid the interest since 2020; break-even is about 168 million guests at today's rates.", github: "https://github.com/julixlyz08/amc-debt-and-survival" },
      ],
      data: "Every AMC and Cinemark 10-Q and 10-K from 2015 to mid-2026, parsed directly from SEC XBRL files (debt by instrument, cash flows, leases, costs); daily share prices; Treasury, SOFR and corporate bond yields from FRED, the U.S. Treasury and the New York Fed; release data for 5,971 films from TMDB, reused from my movie profitability project.",
      whatIDid: [
        "Collected and cleaned the data with Python, including a parser for full SEC XBRL filings that recovers figures the standard SEC API leaves out, checked against reported totals.",
        "Tested 28 attendance forecast variations on 18 rolling out-of-sample tests, and turned past forecast misses into low, base, high and stress scenarios.",
        "Ran correlation and event-study tests (with permutation tests) of AMC's stock against attendance, and broke AMC's costs into fixed and variable parts.",
        "Built a debt ledger, AMC's true cost of borrowing against market rates, a cash sources-and-uses breakdown, and a survival model that links all four AMC projects.",
        "Built an interactive Tableau Public dashboard: a survival map where you can pick any attendance and interest rate.",
      ],
      findings: [
        "The stock collapsed because of dilution, not lost guests: from 2020 to mid-2026, AMC sold $3.9bn of shares, covering $2.3bn of interest, and swapped debt for about 36% of today's shares.",
        "The losses come from interest, not operations: AMC's interest rate rose from 5 to 6% before 2020 to about 12%, close to what the riskiest (CCC) borrowers pay.",
        "Two break-even lines: about 168 million U.S. guests a year to stop burning cash, and about 184 million to report a profit (AMC had 250 million in 2019).",
        "The levers AMC controls matter more than the film slate: 5% more spend per guest is worth about $129m a year, and 5% lower fixed costs about $102m, against $78m for 5 million more guests.",
        "The test comes in 2029, when $3.2bn of debt falls due: in the low attendance scenario, AMC runs out of cash by the end of 2028.",
      ],
      role: "Independent series: I designed the questions and did all the data collection, analysis, modeling and dashboards.",
    },
  },

  {
    // Source: github.com/julixlyz08/walmart-demand-to-inventory (README and outputs/)
    id: "walmart",
    categories: ["supply-chain", "forecasting"],
    tier: "main",
    title: "Walmart: From Demand Forecast to Inventory Decision",
    context: "Personal project",
    description: "Forecasts weekly sales for 3,331 store-department series, then turns the forecast errors into how much stock to hold.",
    highlight: "Covering 95% of store-department-weeks takes about 32% extra stock in a normal week and 50% in a holiday week. Aiming for 99% more than doubles it.",
    tags: ["Python", "pandas", "scikit-learn", "statsmodels", "Forecasting", "Backtesting", "Safety stock", "Panel regression"],
    image: {
      src: "assets/images/walmart.webp",
      alt: "Bar chart of extra stock needed on top of the forecast: 21% in normal weeks and 33% in holiday weeks to cover 90% of cases, 32% and 50% to cover 95%, 75% and 102% to cover 99%",
    },
    links: {
      github: "https://github.com/julixlyz08/walmart-demand-to-inventory",
      tableau: "",
    },
    details: {
      question: "How well can Walmart's weekly sales be forecast by store and department, and what does that forecast mean for how much stock to hold, especially around holidays?",
      data: "Kaggle's Walmart Store Sales Forecasting competition: 421,570 rows of weekly sales for 45 stores and 81 departments, February 2010 to October 2012, with holidays and markdowns. The competition rules keep the data confidential, so only aggregated results are published.",
      whatIDid: [
        "Built one clean weekly table and studied what drives sales: season, holidays, department and store type.",
        "Compared a gradient-boosting model with simple methods in a 52-week rolling backtest (13 forecast dates, 1 to 4 weeks ahead), with a check that no future sales leak into the forecasts.",
        "Turned the forecast errors into safety stock for 90%, 95% and 99% service, tested the sizing rules on new weeks, and weighed lost sales against leftover stock in holiday weeks.",
        "Measured whether markdowns lift sales, with regressions that compare each store with itself in the same weeks as the others.",
      ],
      findings: [
        "Gradient boosting cut the forecast error (WMAE, which counts holiday weeks five times) by 7% against the best simple method, the same week last year.",
        "It did not win in holiday weeks: it under-forecast Thanksgiving 2011 by 10%, while last year's sales landed within about 1%.",
        "The last points of service are the expensive ones: across the 45 stores, about $15M of extra stock a week for 95% service and $35M for 99%. On new weeks, neither sizing rule actually reached 99% (best: 96.8%).",
        "The right holiday buffer depends on what a lost sale costs. If it costs three times a leftover dollar, a 90% buffer is the cheapest at Thanksgiving; at five times, a 95% buffer is.",
        "Doubling markdowns seems to lift sales by 27%, but only 0.6% is left with store and week controls, and that is not clearly different from zero.",
      ],
      role: "Independent project: I designed the questions and did all the data work, modeling and analysis.",
    },
  },

  {
    // Source: github.com/julixlyz08/final-project (README and docs/contributions.md)
    id: "ai-agents",
    categories: ["ai-ml"],
    tier: "main",
    title: "Governed AI Agents on Federated Data",
    context: "Team project (5) · CSUN",
    description: "A team of AI agents that answers student-advising questions, where every action is checked by a policy written as code and the risky ones need a human's approval.",
    highlight: "As governance and CI owner, I built a 23-question test gate (7 adversarial) that turns CI red when a change breaks the agents, proven by a seeded regression (0.74 vs. the 0.85 threshold).",
    tags: ["Python", "AI agents", "OpenAI API", "Federated learning", "AI governance", "GitHub Actions", "pytest"],
    image: {
      src: "assets/images/ai-agents.webp",
      alt: "Diagram: an advisor's question goes to a coordinator, then four specialist agents; every action passes a policy check (allowed, needs a human yes, or forbidden) and is written to an audit log; a federated model feeds the specialists and a CI evaluation gate tests the system",
    },
    links: {
      github: "https://github.com/julixlyz08/final-project",
      tableau: "",
    },
    details: {
      question: "Can a team of AI agents help advisors spot students at risk of failing a core course, when privacy rules (FERPA) keep each department's records separate, and how do you make sure the agents only do what they are allowed to?",
      data: "Synthetic enrollment records from four departments of one college (4,540 enrollments), provided by the instructor. Each department's rows stay in its own file; only model updates are shared.",
      whatIDid: [
        "Owned governance and CI: switched the template to the campus consortium (config and federation charter) and kept the agent policy up to date through v1.2.",
        "Grew the evaluation set to 23 gold questions, 7 of them adversarial, and added policy-override tests for a budget overrun and a model-floor breach.",
        "Set the CI threshold at 0.85 and proved it with a seeded regression: removing one tool turned CI red at 0.74, and restoring it turned it green.",
        "Wrote the OpenAI planner's system prompt and the campus routing in the coordinator, recorded the demo traces, ran a leakage test on its own branch, and rewrote the README.",
      ],
      findings: [
        "The federated model reached 0.749 accuracy overall, with every department above the 0.70 floor set in the team's charter.",
        "The scripted planner passed all 23 test questions. The OpenAI planner passed fewer (48%), but the policy refused every out-of-scope or forbidden call it proposed.",
        "The policy file did more work than the prompt: even before the prompt was fixed, the policy blocked the language model's attempts to pull too many records or switch departments.",
        "I argued for making instructor notifications forbidden rather than approval-only, since an approval rule would still allow them whenever someone clicked yes.",
      ],
      role: "Team of five, with Man-chi Hsu, Hannah Villasis, Md Abdus Salam and Kathlyn Miller-Francis. I was the governance and CI owner.",
    },
  },

  {
    // Source: github.com/julixlyz08/seven-eleven-japan-who-pays (README)
    id: "seven-eleven",
    categories: ["finance", "supply-chain"],
    tier: "main",
    title: "7-Eleven Japan: Who Pays?",
    context: "Personal project",
    description: "A four-part look at Japan's largest convenience-store chain, built only from public data.",
    highlight: "Rising wages land on store owners, not head office: by FY2030 an owner's profit roughly halves while head office's take grows 14%.",
    tags: ["Python", "pandas", "statsmodels", "Spatial analysis", "Panel regression", "Monte Carlo", "Valuation"],
    image: {
      src: "assets/images/seven-eleven.webp",
      alt: "Line chart, FY2019 = 100: by FY2030 the minimum wage reaches 164, sales per store 118, head office's take 114, and the owner's profit falls to 46",
    },
    links: {
      github: "https://github.com/julixlyz08/seven-eleven-japan-who-pays",
      tableau: "",
    },
    details: {
      question: "7-Eleven is often called the best-run convenience-store chain in the world. Where does its edge come from, who pays for it, and what is it worth?",
      data: "48,973 convenience stores from OpenStreetMap, the 2020 census population on a 1 km grid and railway station passengers; Seven & i's monthly sales, annual reports and franchise contract terms; Japan Franchise Association, METI retail and consumer price statistics; minimum wages by prefecture; daily share prices.",
      whatIDid: [
        "Measured whether 7-Eleven clusters its stores (250 m to 20 km) against random chain labels, and built a Poisson site-selection model that flags 153 'white-space' areas.",
        "Removed 7-Eleven from industry totals, built a convenience-store price index from CPI items to split sales into price and volume, tested drugstore competition with a region-by-month panel regression, and compared real sales with an ARIMA pre-2020 trend.",
        "Built a franchise profit-and-loss model calibrated to Seven & i's accounts, with 2,000 Monte Carlo simulations of uncertain store costs.",
        "Valued the Japanese stores with a sum-of-the-parts analysis, and measured the share price's reaction to the takeover bid with an event study.",
      ],
      findings: [
        "The famous clustering is regional, not local: within 250 m, a 7-Eleven's neighbours are 7-Elevens only 0.75 times as often as its market share predicts.",
        "Sales growth since 2019 is all price: in real terms, stores sell about 16% less (11% fewer customers, each buying 6% less), and 7-Eleven has lost its lead over rivals.",
        "Head office collects about 49% of gross profit, not the 62% its fee schedule implies, yet rising wages fall on owners: a typical new store no longer pays its owner a minimum wage under the current contract.",
        "The share price values the Japanese stores at about 5x EBITDA (9x earnings), against about 20x earnings paid for Lawson. The shares rose 17% on Couche-Tard's bid and fell 12.5% when it was withdrawn.",
      ],
      role: "Independent project: I designed the questions and did all the data collection, analysis and modeling.",
    },
  },

];

/* =============================================================
   MORE_PROJECTS: smaller projects, shown as a compact list under
   the main projects. One line each: no screenshot, no details.
   ============================================================= */

const MORE_PROJECTS = [
  {
    title: "Airbnb in Los Angeles: Who the Hosts Are",
    categories: ["media-consumer"],
    summary: "How host size shapes prices, reviews and seasons: large hosts' 15% price premium mostly reflects bigger homes, and shrinks to 2–5% like-for-like.",
    tools: ["SQL", "Python", "statsmodels", "Text analysis"],
    links: [
      { label: "GitHub", href: "https://github.com/julixlyz08/airbnb-who-the-hosts-are" },
    ],
  },
  {
    title: "Credit Risk Classification Model",
    categories: ["finance", "ai-ml"],
    summary: "A team capstone that flags higher-risk Lending Club loan applicants; Logistic Regression chosen for its stable results, with a cost-based 0.10 decision threshold.",
    tools: ["Python", "scikit-learn", "Machine learning"],
    links: [
      { label: "GitHub", href: "https://github.com/julixlyz08/credit-risk-classification-model" },
    ],
  },
  {
    title: "Movie Profitability Analysis",
    categories: ["media-consumer"],
    summary: "Which films earn the best return? 5,651 releases from the TMDB API, analyzed in Python and SQL, with a Tableau dashboard.",
    tools: ["Python", "SQL", "Tableau"],
    links: [
      { label: "GitHub", href: "https://github.com/julixlyz08/movie_profitability_analysis" },
      { label: "Tableau", href: "https://public.tableau.com/app/profile/julie.loyez/viz/WhatMakesaMovieProfitable_17913327259050/MovieProfitabilityDashboard" },
    ],
  },
  {
    title: "Stock Data Pipeline",
    categories: ["finance"],
    summary: "A Python pipeline that pulls 100 days of Intel stock prices from a REST API, scores volatility and buy/sell/hold signals, and stores them in SQLite.",
    tools: ["Python", "REST API", "SQLite"],
    links: [
      { label: "GitHub", href: "https://github.com/julixlyz08/stock-data-pipeline" },
    ],
  },
];
