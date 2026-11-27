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
  location: "Hobart, Tasmania",
  email: "asif3678@gmail.com",
  linkedin: "https://www.linkedin.com/in/md-asif-iqbal-b00477172/",
  github: "https://github.com/AceAsif",
  resume: "assets/resume.pdf",                 // TODO: add your resume PDF here
  photo: "assets/images/profile.jpg"           // TODO: add your photo here
};

// status: "live" | "running" | "complete" | "progress" | "planned"
window.PROJECTS = [
  {
    id: "flight-prices",
    title: "Do Hobart airfares follow a weekly pattern?",
    status: "running", statusText: "Collecting data since Jul 2026",
    summary: "An automated tracker that collects domestic fares every hour for Hobart to Sydney, Melbourne and Brisbane, then tests whether the time of day or day of week changes the price.",
    tools: ["Python", "R", "GitHub Actions", "Firestore", "Statistics"],
    problem: "Travellers often hear that booking at a certain time is cheaper. I wanted to test that claim with real data instead of guessing.",
    data: "Hourly fare snapshots from the Travelpayouts Data API for three Hobart routes. I dropped a fourth route (Gold Coast) after it returned almost no usable data.",
    method: "GitHub Actions runs a Python collector every hour and stores results in Firestore. A local pipeline exports to CSV, and R (tidyverse, ggplot2) cleans, models and charts the data.",
    findings: "After about 4.5 weeks (166 to 205 genuine observations per route), Melbourne and Sydney showed statistically significant hour and weekday effects: Saturday and around 10pm were consistently the most expensive. Brisbane showed no significant pattern. An early 'Tuesday 3am is cheapest' hint did not hold up once more data arrived, which is why I check a pattern persists before trusting it.",
    links: [{ label: "GitHub", url: "https://github.com/AceAsif" }]
  },
  {
    id: "hydro-nem",
    title: "Tasmanian hydro generation and spot price analysis",
    status: "complete", statusText: "Complete",
    summary: "Analysis of hydro generation and National Electricity Market (NEM) spot prices across three Tasmanian power stations, rebuilt end to end in R.",
    tools: ["R", "Data cleaning", "Excel"],
    problem: "Estimate the revenue each station earns and the average price it really achieves, not just the simple average market price.",
    data: "Interval generation data for three hydro stations joined to NEM spot price data.",
    method: "Cleaned and aligned the generation and price series in R, calculated revenue per interval, then calculated the volume-weighted average price (VWAP) for each station.",
    findings: "Produced revenue and VWAP results per station, showing how much a station's timing of generation moves its achieved price away from the market average.",
    links: []
  },
  {
    id: "child-health",
    title: "Tasmanian child and family health indicators",
    status: "planned", statusText: "Starting Dec 2026",
    summary: "A public-sector style reporting project: a SQL Server database, R data validation, a Power BI dashboard and a printable paginated report built from public ABS and AIHW data.",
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
    summary: "A bot that checks about 55 share holdings every week against rules I can edit without touching code, and flags which holdings no longer fit.",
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
    summary: "A Python engine that reads bank and credit card statements, sorts every transaction into categories and builds a spending report. Personal details are removed automatically.",
    tools: ["Python", "Data cleaning", "Data quality"],
    problem: "Each bank formats its statements differently, so the data must be extracted, standardised and checked before it can be trusted.",
    data: "Bank and credit card statement exports. The repository is private because it handles financial data.",
    method: "A separate parser for each bank's format feeds one standard transaction table. Personal information (names, addresses, account numbers) is redacted after upload. Recurring-charge detection is the next milestone.",
    findings: "Credit card parser complete and merged. The same engine supplies data to the budget assistant below.",
    links: []
  },
  {
    id: "pa-selena",
    title: "PA Selena: private budget assistant",
    status: "running", statusText: "Running since Nov 2026",
    summary: "A Telegram assistant that answers 'how much have I spent?' and 'can I afford this?' from my own budget data, using a local AI model so the data never leaves my PC.",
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
    summary: "A web app that replaced TV Time after it shut down. I migrated my full viewing history from its export file.",
    tools: ["React", "Firebase", "TMDB API", "Data migration"],
    problem: "When TV Time closed, years of viewing history were at risk of being lost.",
    data: "TV Time export: 253 shows, 8,441 episode watches and 371 movies, matched to the TMDB database.",
    method: "Parsed and mapped the export, matched titles to TMDB records, then stored the data locally with Firebase cloud sync.",
    findings: "The full history was moved into a working app that I use every day.",
    links: [{ label: "Open app", url: "https://aceasif.github.io/watchnext/" }]
  },
  {
    id: "vibedeen",
    title: "VibeDeen: prayer and Quran app on Google Play",
    status: "live", statusText: "Live on Google Play",
    summary: "A calm, ad-free Muslim companion app with prayer times, Quran reader with recitation, and a Qibla compass. Designed, built and published by me.",
    tools: ["Flutter", "Dart", "Data integrity"],
    problem: "Many popular prayer apps are full of ads. I wanted a simple, offline-first alternative people can trust.",
    data: "Quran text and translation from verified sources only (never typed by hand or generated by AI), with sources credited in the app.",
    method: "Built in Flutter, tested on real devices, passed Google Play's 12-tester, 14-day closed test, and released to production in September 2026. Updates are shipped in small, tested releases.",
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
  { title: "Bachelor of ICT (Software Development), ACS accredited", org: "University of Tasmania", when: "2020 – 2022" },
  { title: "Electrical and Computer Systems Engineering (1.5 years completed, then transferred to UTAS)", org: "Monash University", when: "2018 – 2019" },
  { title: "Professional Year in Information Technology", org: "Indus Institute, Hobart", when: "2022 – 2023" },
  { title: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", when: "2025" }
];
