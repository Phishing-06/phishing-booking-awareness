# Functional test results

Date: 17 December 2026  
Tool: automated tests with Playwright (Chromium), run by `testing/run_functional_tests.py`  
Screen sizes: laptop 1280×900 px and phone 390×844 px  
**Result: 19 of 19 tests passed.**

| ID | Area | Test | Expected result | Result | Notes |
|---|---|---|---|---|---|
| FT01 | All pages | Each of the 6 pages opens without JavaScript errors | No errors on any page | Pass |  |
| FT02 | All pages | The menu highlights the page you are on | Exactly one active link, matching the page | Pass |  |
| FT03 | All pages | Each page has exactly one main heading (h1) | One h1 per page | Pass |  |
| FT04 | All pages | The footer shows the current year | Footer shows 2026 | Pass |  |
| FT05 | All pages | Every internal link opens an existing page | No broken links | Pass |  |
| FT06 | All pages | Charts and scripts load from the project folder, not the internet | No script loaded from another website | Pass |  |
| FT07 | Accessibility | Pressing Tab first shows the 'Skip to main content' link | Skip link gets focus and becomes visible | Pass |  |
| FT08 | Accessibility | Every chart has a text description for screen readers | aria-label on every chart | Pass | 7 charts checked |
| FT09 | Home | Headline numbers are filled in from the results file | 4 tiles with values; total 904,205 URLs | Pass | tiles: 2.9×, 77%, 67%, 674; total: 904,205 |
| FT10 | Data & Findings | All 7 charts are drawn | 7 charts drawn | Pass | 7 drawn |
| FT11 | Data & Findings | Numbers on the page match the analysis results | HTTPS tile shows 77% (results file: 77.0) | Pass | tile shows 77% |
| FT12 | Data & Findings | Group buttons switch the domain-ending chart | Chart shows the Legitimate group's endings (.com 25.0%, .org 17.5%); button marked as pressed | Pass | before: All phishing .com 39.4%; after: Legitimate .com 25% |
| FT13 | Data & Findings | 'Show the numbers as a table' opens a table under every chart | 7 tables, each with rows | Pass | 7 tables |
| FT14 | Data & Findings | Cleaning log and research comparison tables are shown | 5 cleaning steps; 4 comparison measures | Pass | 5 and 4 rows |
| FT15 | URL Analysis | The results table shows every warning sign | 9 rows with values for 3 groups | Pass | 9 rows |
| FT16 | Scam Examples | Real phishing examples are shown safely (defanged, not clickable) | 15 links, all start with hxxp, none clickable | Pass | 15 links, 0 clickable |
| FT17 | Phone screen | No page is wider than a phone screen (no sideways scrolling) | All 6 pages fit 390 px wide | Pass |  |
| FT18 | Phone screen | The Menu button opens and closes the menu | Menu hidden, opens on tap, closes on second tap | Pass |  |
| FT19 | Phone screen | All charts are drawn on a phone screen | 7 charts drawn | Pass | 7 drawn |
