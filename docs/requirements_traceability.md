# Requirements traceability

This table links each requirement of my project to the part of the website or
code that meets it, and to the evidence that shows it works. The requirements
come from my project definition form (objectives and deliverable) and from the
module brief.

Last updated: 17 December 2026 (prototype version 0.5).

## Objectives and their requirements

| Objective (definition form) | Requirements |
|---|---|
| 1. Investigate public phishing data, find phishing and legitimate URL datasets, check there is enough data and record limitations | R1 |
| 2. Analyse the data to find patterns in phishing URLs that copy booking services | R2 |
| 3. Build a website with charts, information and safety advice, and possibly a URL checker | R3, R4, R5, R6 |
| 4. Test and evaluate the website with user feedback, and compare findings with existing research | R7, R8 |
| Module brief: submission, documentation and viva | R9, R10, R11, R12 |

## Traceability table

Status key: **Met** = done and working. **Partly met** = started, more work planned. **Not yet** = planned for later.

| ID | Requirement | Source | Where it is met | Evidence | Status |
|---|---|---|---|---|---|
| R1 | Use real, publicly available phishing and legitimate URL data, check there is enough, and record its limitations | Form, Objective 1 | `data/raw/` and `data/raw/SOURCES.md` (4 sources); `notebooks/01_inspect_data.ipynb` and `02_clean_data.ipynb`; Data & Findings page, "About the data" section | Cleaning log: 905,954 rows downloaded, 904,205 after cleaning; 674 booking-related phishing URLs found and judged enough for percentages; 8 limitations listed on the website. Tests FT14 | Met |
| R2 | Analyse the data to find patterns in phishing URLs that copy booking services | Form, Objective 2 | `analysis/url_tools.py`; `notebooks/03_booking_urls.ipynb` and `04_feature_analysis.ipynb`; results in `data/results/` | Length, domain, keyword, HTTPS, brand and other features measured for 3 groups; for example 66.5% of booking phishing domains contain a hyphen, compared with 10.6% of legitimate ones. Test FT11 | Met |
| R3 | Present the findings with charts showing patterns and trends | Form, Objective 3 and deliverable | Data & Findings page (`data.html`), Figures 1–7; `js/charts.js`; `notebooks/05_export_for_website.ipynb` | 6 charts from my own data (patterns) and 1 trend chart from APWG reports, Q1 2023 to Q2 2026; every chart has a "show the numbers" table. Tests FT10, FT12, FT13, FT19 | Met |
| R4 | Give information on common phishing scams | Form, deliverable | Scam Examples page (4 documented campaigns, 5 tricks found in the data, 15 real defanged links); URL Analysis page (how to read a link, results table) | Tests FT15, FT16 | Met |
| R5 | Give advice on how users can protect themselves | Form, deliverable | Safety Tips page (6 tips for customers, 3 for businesses); advice notes on the URL Analysis page | Test FT01 | Met |
| R6 | Optional: a URL checker that points out suspicious signs | Form, Objective 3 | Removed from the website for now, as agreed with my supervisor on 17 December 2026. The working code (10 checks based on the analysis) is kept in `extras/url-checker/` | Will be added back at the end only if needed | Deferred (optional) |
| R7 | Make the website easy to use, and test it with users | Form, Objective 4 | Mobile-friendly layout, mobile menu, skip link, screen-reader labels, plain-English text | Tests FT07, FT08, FT17, FT18; manual rounds 5 (phone), 6 (offline) and 7 (keyboard only) all passed. **User testing with a questionnaire is planned for February 2027** | Partly met |
| R8 | Compare the findings with existing research | Form, Objective 4 | Data & Findings page, "How my results compare with existing research"; `notebooks/04_feature_analysis.ipynb`, section 7 | Comparison with Vrbančič, Fister and Podgorelec (2020): both show longer URLs and more hyphens in phishing. Test FT14 | Met |
| R9 | Share the code through an online repository such as GitHub | Brief, submission | Repository: https://github.com/Phishing-06/phishing-booking-awareness ; live website: https://phishing-06.github.io/phishing-booking-awareness/ | Uploaded on 17 December 2026; site tested on a real phone (manual Round 9) | Met |
| R10 | Clear documentation, so an assessor can find their way around the code | Brief, Criterion 3 | `README.md` (folder map), `docs/PROTOTYPE_GUIDE.md`, `RUN_GUIDE.md`, `data/raw/SOURCES.md`, this file, first-person comments in every code file | `docs/PROTOTYPE_GUIDE.md` (version 0.4) explains every page, file, function and design decision | Met |
| R11 | A working deliverable that can be demonstrated live | Brief, viva | The whole website, online at https://phishing-06.github.io/phishing-booking-awareness/ and also by double-clicking `index.html` (works offline); `run_all.bat` re-runs the analysis | 19 of 19 automated tests and 52 of 52 manual checks passed (`testing/functional_test_results.md`, `testing/manual_test_results.md`) | Met |
| R12 | Evidence that the objectives were met, with requirements mapped to what was built | Brief, Criterion 3 | This document; `testing/functional_test_results.md` | This table | Met |

## Summary

- **Met:** 10 of 12 requirements (R1–R5, R8–R12).
- **Deferred:** R6, the optional URL checker (removed for now, agreed with my supervisor; code kept in `extras/url-checker/`).
- **Partly met:** R7 (the website is tested for ease of use on laptop, phone, offline and keyboard; user testing with a questionnaire is planned for February 2027).
