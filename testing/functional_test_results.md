# Functional test results

Date: 16 December 2026  
Tool: automated tests with Playwright (Chromium), run by `testing/run_functional_tests.py`  
Screen sizes: laptop 1280×900 px and phone 390×844 px  
**Result: 31 of 31 tests passed.**

| ID | Area | Test | Expected result | Result | Notes |
|---|---|---|---|---|---|
| FT01 | All pages | Each of the 7 pages opens without JavaScript errors | No errors on any page | Pass |  |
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
| FT17 | URL Checker | A fake booking link is flagged | Verdict 'Many warning signs'; brand-on-wrong-domain sign; real domain example-stay.xyz | Pass |  |
| FT18 | URL Checker | A genuine Booking.com link shows no warning signs | 'No common warning signs'; real domain booking.com; never says 'safe' for certain | Pass |  |
| FT19 | URL Checker | A fake Airbnb link without HTTPS is flagged | Brand, hyphen, numbers, keyword, .live ending and No HTTPS signs | Pass |  |
| FT20 | URL Checker | Checking with an empty box | Asks the user to paste a link | Pass |  |
| FT21 | URL Checker | Checking text that is not a web address | Says it does not look like a web address | Pass |  |
| FT22 | URL Checker | A link that uses an IP address | IP address sign shown (High) | Pass |  |
| FT23 | URL Checker | A link with an @ symbol | @ symbol sign shown (High) | Pass |  |
| FT24 | URL Checker | A link with lookalike letters (punycode) | Punycode sign shown | Pass |  |
| FT25 | URL Checker | Two-part endings such as .co.uk are read correctly | Real domain is grand-hotel.co.uk | Pass |  |
| FT26 | URL Checker | Typed code is shown as text, not run (security) | Nothing in the typed text runs | Pass |  |
| FT27 | URL Checker | Example buttons fill in a link and check it | Box filled and result shown | Pass |  |
| FT28 | URL Checker | The checker never sends the link anywhere (privacy) | No requests to other websites while checking | Pass |  |
| FT29 | Phone screen | No page is wider than a phone screen (no sideways scrolling) | All 7 pages fit 390 px wide | Pass |  |
| FT30 | Phone screen | The Menu button opens and closes the menu | Menu hidden, opens on tap, closes on second tap | Pass |  |
| FT31 | Phone screen | All charts are drawn on a phone screen | 7 charts drawn | Pass | 7 drawn |
