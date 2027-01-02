// =============================================================
// SITE DATA — edit this file to update the website.
// To add a project: copy one block inside PROJECTS, change the text.
// (A .js file is used instead of .json so the site also works when
//  you double-click index.html on your PC — browsers block reading
//  .json files from your hard drive.)
// =============================================================

window.SITE = {
  name: "Md Asif Iqbal",
  role: "Data Analyst",
  location: "Australia",
  email: "asif3678@gmail.com",
  linkedin: "https://www.linkedin.com/in/md-asif-iqbal-b00477172/",
  github: "https://github.com/AceAsif",
  resume: "assets/resume.pdf",                 // TODO: add your resume PDF here
  photo: "assets/images/profile-184.webp"      // small copy of profile.jpg for the page (184 px, WebP)
};

// status: "live" | "running" | "complete" | "progress" | "planned"
window.PROJECTS = [
  {
    id: "flight-prices",
    title: "Do Hobart airfares follow a weekly pattern?",
    status: "running", statusText: "Collecting data since Jul 2026",
    summary: "Saturday and around 10pm were the most expensive times to fly Hobart to Melbourne or Sydney, based on 166 to 205 hourly fare observations per route. Brisbane showed no pattern. An automated tracker collects the fares every hour.",
    tools: ["Python", "R", "GitHub Actions", "Firestore", "Statistics"],
    problem: "Travellers often hear that booking at a certain time is cheaper. I wanted to test that claim with real data instead of guessing.",
    data: "Hourly fare snapshots from the Travelpayouts Data API for three Hobart routes. I dropped a fourth route (Gold Coast) after it returned almost no usable data.",
    method: "GitHub Actions runs a Python collector every hour and stores results in Firestore. A local pipeline exports to CSV, and R (tidyverse, ggplot2) cleans, models and charts the data.",
    findings: "After about 4.5 weeks (166 to 205 genuine observations per route), Melbourne and Sydney showed statistically significant hour and weekday effects: Saturday and around 10pm were consistently the most expensive. Brisbane showed no significant pattern. An early ‘Tuesday 3am is cheapest’ hint did not hold up once more data arrived, which is why I check a pattern persists before trusting it.",
    links: [{ label: "GitHub", url: "https://github.com/AceAsif" }]
  },
  {
    id: "hydro-nem",
    title: "Tasmanian hydro generation and spot price analysis",
    status: "complete", statusText: "Complete",
    summary: "Calculated revenue and volume-weighted average price (VWAP) for three Tasmanian hydro stations, showing how timing of generation moves achieved price away from the NEM market average. Rebuilt end to end in R.",
    tools: ["R", "Data cleaning", "Excel"],
    problem: "Estimate the revenue each station earns and the average price it really achieves, not just the simple average market price.",
    data: "Interval generation data for three hydro stations joined to NEM spot price data.",
    method: "Cleaned and aligned the generation and price series in R, calculated revenue per interval, then calculated the volume-weighted average price (VWAP) for each station.",
    findings: "Produced revenue and VWAP results per station, showing how much a station’s timing of generation moves its achieved price away from the market average.",
    links: []
  },
  {
    id: "child-health",
    title: "Tasmanian child and family health indicators",
    status: "planned", statusText: "Starting Dec 2026",
    summary: "Will deliver a Power BI dashboard and a printable paginated report of child and family health indicators, built on a SQL Server database with R validation and public ABS and AIHW data.",
    tools: ["SQL", "SQL Server", "R", "Power BI", "Report Builder", "Statistics"],
    problem: "Health services must report the same indicators internally, statewide and nationally. The numbers need to be accurate, consistent and easy to read.",
    data: "Public Australian datasets from the ABS and AIHW. No patient data is used.",
    method: "Load data into SQL Server with SSMS and create views for each indicator. Validate and clean in R (missing values, duplicates, out-of-range values). Build a Power BI dashboard and a monthly paginated report in Power BI Report Builder, documented with a data dictionary.",
    findings: "Coming soon.",
    links: []
  },
  {
    id: "dividend-screener",
    title: "Dividend portfolio screener",
    status: "running", statusText: "Runs weekly",
    summary: "Turned a manual review of about 55 share holdings into a weekly rule-based report that flags which holdings no longer fit. The rules can be edited without touching code.",
    tools: ["Python", "SQL", "GitHub Actions", "YAML", "Power BI"],
    problem: "Reviewing dozens of holdings by hand is slow and inconsistent. I wanted the same rules applied the same way every week.",
    data: "Market and dividend data from yfinance, saved as weekly snapshots in SQLite so changes can be tracked over time.",
    method: "Rules live in a YAML file (for example, dividend yield above 2.5%, payout ratio guardrails). Python screens each holding, GitHub Actions runs it weekly, and a Power BI dashboard on top of the snapshots is planned.",
    findings: "Turned a manual review into a repeatable, rule-based report, and made the rules transparent and easy to change.",
    links: []
  },
  {
    id: "bank-insights",
    title: "Bank Insights: bank statement spending engine",
    status: "progress", statusText: "In progress",
    summary: "Credit card parser complete and merged: a Python engine that reads bank and credit card statements, sorts every transaction into categories and builds a spending report, with personal details removed automatically.",
    tools: ["Python", "Data cleaning", "Data quality"],
    problem: "Each bank formats its statements differently, so the data must be extracted, standardised and checked before it can be trusted.",
    data: "Bank and credit card statement exports. The repository is private because it handles financial data.",
    method: "A separate parser for each bank’s format feeds one standard transaction table. Personal information (names, addresses, account numbers) is redacted after upload. Recurring-charge detection is the next milestone.",
    findings: "Credit card parser complete and merged. The same engine supplies data to the budget assistant below.",
    links: []
  },
  {
    id: "pa-selena",
    title: "PA Selena: private budget assistant",
    status: "running", statusText: "Running since Nov 2026",
    summary: "In day-to-day use since Nov 2026: a Telegram assistant that answers ‘how much have I spent?’ and ‘can I afford this?’ from my own budget data. A local AI model keeps the data on my PC.",
    tools: ["Python", "Local AI (Ollama)", "Telegram API"],
    problem: "I wanted quick budget answers on my phone without sending financial data to an online service.",
    data: "Categorised spending from the Bank Insights engine, compared against my spending plan.",
    method: "A Python Telegram bot calls a local language model (qwen3:8b through Ollama) on my PC. Calculations come from the data; the model only explains the answer.",
    findings: "A working assistant used day to day, showing how to put AI on top of reliable data while keeping privacy first.",
    links: []
  },
  {
    id: "watchnext",
    title: "WatchNext: TV and movie tracker with data migration",
    status: "live", statusText: "Live",
    summary: "Migrated 253 shows, 8,441 episode watches and 371 movies into a web app I built after TV Time shut down. Live and used every day.",
    tools: ["React", "Firebase", "TMDB", "Data migration"],
    problem: "When TV Time closed, years of viewing history were at risk of being lost.",
    data: "TV Time export: 253 shows, 8,441 episode watches and 371 movies, matched to the TMDB database.",
    method: "Parsed and mapped the export, matched titles to TMDB records, then stored the data locally with Firebase cloud sync.",
    findings: "The full history was moved into a working app that I use every day.",
    links: [{ label: "Open app", url: "https://aceasif.github.io/watchnext/" }]
  },
  {
    id: "tas-health",
    title: "Tasmanian public hospitals: emergency and surgery waiting times",
    status: "complete", statusText: "Complete",
    summary: "A Power BI report on emergency department and elective surgery waits at Tasmania's four public hospitals, compared with Australia from 2011-12. In 2024-25, 46.0% of Tasmanian ED patients started treatment on time, against 67.1% nationally.",
    tools: ["Power BI", "DAX", "Python", "pandas"],
    problem: "Tasmanians often hear that hospital waits are long. The report asks how quickly ED patients are seen, how Tasmania compares with Australia and clinical benchmarks, and which surgery specialties wait longest.",
    data: "Public data only: the AIHW MyHospitals API and the Productivity Commission's Report on Government Services 2026, with the ACEM triage benchmarks.",
    method: "A Python pipeline downloads and cleans the data into a star schema, checked by 22 data tests. The Power BI project is kept in git as text (TMDL model, PBIR report): 37 documented DAX measures, a hospital drill-through, tooltips and a benchmark table.",
    findings: "Tasmania was 21.1 points below Australia on patients seen on time in 2024-25, and the report shows where the gap is largest by hospital and triage category.",
    links: []
  },
  {
    id: "breachmap",
    title: "BreachMap AU: map of Australian cyber incidents",
    status: "live", statusText: "Live",
    summary: "A public website that maps 259 cyber incidents reported against Australian organisations in 2026, with filters, monthly trends, hacker group pages and open data downloads.",
    tools: ["React", "TypeScript", "d3-geo", "Python"],
    problem: "News about data breaches is scattered. People want to see what happened, where, and whether an organisation they use was affected.",
    data: "Incidents collected from public news and official notices, each with its source link, sector, state, attack type and status (claimed, confirmed or attempted). A weekly Python collector finds new stories for review.",
    method: "Built a static React and TypeScript site with a d3-geo map of the states, filters, a month-by-month timeline player, a stats page and share links. The data is also published as CSV and JSON.",
    findings: "Every incident in 2026 is in one place, with its source, and the data is open for anyone to reuse.",
    links: [{ label: "Open site", url: "https://aceasif.github.io/breachmap-au/" }, { label: "GitHub", url: "https://github.com/AceAsif/breachmap-au" }]
  },
  {
    id: "vibedeen",
    title: "VibeDeen: prayer and Quran app on Google Play",
    status: "live", statusText: "Live on Google Play",
    summary: "Live on Google Play with real users since its September 2026 release: a calm, ad-free Muslim companion app with prayer times, a Quran reader with recitation and a Qibla compass. Designed, built and published by me.",
    tools: ["Flutter", "Dart", "Data integrity"],
    problem: "Many popular prayer apps are full of ads. I wanted a simple, offline-first alternative people can trust.",
    data: "Quran text and translation from verified sources only (never typed by hand or generated by AI), with sources credited in the app.",
    method: "Built in Flutter, tested on real devices, passed Google Play’s 12-tester, 14-day closed test, and released to production in September 2026. Updates are shipped in small, tested releases.",
    findings: "Live on Google Play with real users, and a full release process: privacy policy, data safety declaration, signed builds and staged rollout.",
    links: [{ label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.loopxp.vibedeen" }]
  }
];

// Career timeline (also used for the chart). Dates are "YYYY-MM".
window.JOBS = [
  { role: "IT Data Officer", org: "Hydro Tasmania", from: "2026-02", to: null,
    points: ["Manage SAP contractor onboarding, offboarding and contract extensions with the IT Vendor Management Office.",
             "Keep the contractor and vendor dataset accurate (contract numbers, purchase orders, expiry dates) and report it to managers.",
             "Analyse ServiceNow incident, request, asset and configuration data, and build dashboards for SLA compliance and CMDB data quality."] },
  { role: "Data Engineer (graduate rotation)", org: "Hydro Tasmania", from: "2025-08", to: "2026-02",
    points: ["Built Python extracts from Snowflake into Power BI reports.",
             "Automated reporting pipelines with Matillion, from SAP HANA into Snowflake.",
             "Led a leave data reconciliation between SAP and Changepoint, resolving discrepancies for HR reporting and audit."] },
  { role: "SAP Security Analyst (graduate rotation)", org: "Hydro Tasmania", from: "2025-02", to: "2025-07",
    points: ["Managed user access during the move to SAP RISE, granting access only to authorised people."] },
  { role: "Software Developer (graduate rotation)", org: "Hydro Tasmania", from: "2024-08", to: "2025-01",
    points: ["Maintained trading software for the Spot Trading team (C#, MySQL) and ran daily Scrum meetings."] },
  { role: "Business Analyst (graduate rotation)", org: "Hydro Tasmania", from: "2024-02", to: "2024-07",
    points: ["Built Power BI reports for IT Capex and Opex, analysed timesheet data, and helped write business cases."] },
  { role: "IT & Marketing Manager (part-time)", org: "Travel With A Cause", from: "2023-02", to: "2023-06",
    points: ["IT support, website upkeep and marketing for a not-for-profit."] },
  { role: "Data Analyst", org: "Federal Group", from: "2021-11", to: "2022-02",
    points: ["Automated the merging of 500+ Excel files with Azure Data Factory, Logic Apps and Power Query.",
             "Built Power BI dashboards on Databricks with data quality checks; used R to clean and analyse hotel data."] },
  { role: "Software Developer", org: "Savage Interactive (Procreate)", from: "2021-03", to: "2021-11",
    points: ["Built a machine-learning art analysis app for macOS, trained on 1,000+ images."] },
  { role: "Data Analyst", org: "Monash University", from: "2019-09", to: "2020-01",
    points: ["Processed over 1 TB of Bureau of Meteorology radiometer data in Python and documented data quality issues."] }
];

window.EDUCATION = [
  { title: "Bachelor of ICT (Software Development), ACS accredited", org: "University of Tasmania", when: "2020 to 2022" },
  { title: "Electrical and Computer Systems Engineering (1.5 years completed, then transferred to UTAS)", org: "Monash University", when: "2018 to 2019" },
  { title: "Professional Year in Information Technology", org: "Indus Institute", when: "2022 to 2023" },
  { title: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", when: "2025" }
];

// Skills table: each skill with where it was used.
window.SKILLS = [
  ["SQL", "Snowflake and SAP HANA pipelines (Hydro Tasmania), MySQL (trading software), SQLite snapshots (dividend screener)"],
  ["R", "Flight price analysis, hydro generation and spot price analysis, hotel data at Federal Group"],
  ["Python", "Snowflake extracts, weather data at Monash, flight tracker, Bank Insights, budget assistant"],
  ["Power BI", "Capex/Opex reports, SAP and Changepoint reconciliation, Databricks hotel dashboards"],
  ["Excel", "Contractor and vendor registers, timesheet analysis, Power Query merging of 500+ files"],
  ["Data quality", "Leave data reconciliation, CMDB data quality dashboards, Bureau of Meteorology data checks"],
  ["Automation", "Matillion, Azure Data Factory, Logic Apps, GitHub Actions scheduled jobs"],
  ["Stakeholders", "Business cases and requirements, Scrum Master, central contact for SAP contractors and vendors"],
  ["Also used", "ServiceNow, SAP, Azure, AWS (Cloud Practitioner), Flutter, React, Firebase"]
];
