# Phishing Threats Impersonating Online Booking Services

This is my final-year individual project: a cybersecurity research and awareness website about phishing scams that impersonate online booking platforms, such as hotel, travel and event booking sites.

## Current status: prototype v0.2 (16 December 2026)

The website now shows real results from my analysis of 904,205 cleaned URLs. The charts, tables and headline numbers are read from `data/results/website_data.js`, which my analysis notebooks create.

| Page | File | Status |
|---|---|---|
| Home | `index.html` | Done, with headline numbers from the data |
| Data & Findings | `data.html` | Seven charts (six from my data, one trend chart from APWG reports), cleaning log, comparison and limitations |
| Scam Examples | `examples.html` | Case studies, five tricks found in the data, real defanged links |
| URL Analysis | `url-analysis.html` | Warning signs explained, real results table |
| Safety Tips | `safety.html` | Done (prototype) |
| URL Checker | `checker.html` | Working: checks a link for 10 warning signs based on my analysis |
| About | `about.html` | Methodology, timeline, references |

## Testing

`testing/run_functional_tests.py` tests every page and feature automatically on a laptop-size and a phone-size screen. The latest results are in `testing/functional_test_results.md` (31 of 31 passed on 16 December 2026). `testing/manual_test_results.md` records 46 manual checks in real browsers, on a phone-size screen, offline and by keyboard (all passed), and the problems found and fixed.

## How to run it

The site is plain HTML, CSS and JavaScript, so it needs no installation. Open `index.html` in a web browser.

## Data analysis (added 16 December 2026)

The data work is in Python. See `RUN_GUIDE.md` for how to run it step by step.

- `data/raw/`: the downloaded phishing and comparison datasets (sources in `data/raw/SOURCES.md`)
- `analysis/url_tools.py`: my cleaning and URL-measuring functions
- `notebooks/`: five notebooks covering inspect, clean, booking brands, feature analysis and export

## Folder structure

```
index.html, data.html, ...   one HTML file per page
css/style.css                my single shared stylesheet
js/main.js                   navigation and shared scripts
js/charts.js                 draws the charts and fills in the results
js/checker.js                the URL Checker rules (they match analysis/url_tools.py)
js/vendor/                   Chart.js chart library (local copy, MIT licence)
assets/                      images (to be added)
analysis/                    Python functions for the data analysis
notebooks/                   Jupyter notebooks, one per analysis step
data/                        raw data, clean data and results
data/external/               published APWG quarterly figures (with sources) for the trend chart
testing/                     automated functional tests, their results and a manual checklist
docs/                        Prototype Guide and requirements traceability (requirement → feature → evidence)
```

## Next steps

- Upload to GitHub and turn on GitHub Pages
- Test on a real phone once the site is online
