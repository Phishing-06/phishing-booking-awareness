# Prototype Guide: Booking Phishing Awareness Website

Version 0.4 · 17 December 2026

This guide explains what the prototype is, how to open it, how every part of the
code works, and what is still left to do. It is written so that anyone, including
an assessor, can find their way around the project.

---

## 1. What the prototype is

A research and awareness website about phishing scams that copy online booking
services such as Booking.com and Airbnb. It has two parts:

1. **A data analysis in Python.** It downloads real phishing and legitimate URLs,
   cleans them, measures their features and compares the groups.
2. **A static website** (HTML, CSS and JavaScript). It shows the results with
   charts and tables, explains common scams, gives safety advice and includes a
   working URL Checker.

The website has no server, no database and no login. It never collects or sends
any data from visitors.

---

## 2. How to open it

- **Online:** https://phishing-06.github.io/phishing-booking-awareness/ (code: https://github.com/Phishing-06/phishing-booking-awareness)
- **Website:** double-click `index.html`. It opens in your browser. Everything
  works without internet, including the charts. Only the fonts need internet;
  without it, standard fonts are used instead.
- **Re-run the analysis:** put the Dam and Tran (2025) CSV file in
  `data/raw/legitimate`, then double-click `run_all.bat`. It runs all five
  notebooks in order and updates the website's results. See `RUN_GUIDE.md`.

---

## 3. Folder map

```
phishing-booking-awareness/
├── index.html ... about.html   The 7 website pages
├── css/style.css               All the styling (14 numbered sections)
├── js/main.js                  Menu, active page highlight, footer year
├── js/charts.js                Draws the charts and fills in the results
├── js/checker.js               The URL Checker rules
├── js/vendor/                  Chart.js chart library (local copy, MIT licence)
├── analysis/url_tools.py       Python functions for cleaning and measuring URLs
├── notebooks/                  5 Jupyter notebooks, one per analysis step
├── data/raw/                   Downloaded data, never edited (sources in SOURCES.md)
├── data/clean/                 Clean data and cleaning log (made by notebook 02)
├── data/results/               Result tables and website_data.js (made by notebooks 03–05)
├── data/external/              Published APWG quarterly figures for the trend chart
├── testing/                    Automated tests, results and a manual checklist
├── docs/                       This guide and the requirements traceability table
├── run_all.bat / run_all.py    Runs the whole analysis with one double-click
├── requirements.txt            Python libraries needed
└── README.md, RUN_GUIDE.md     Short project summary and run instructions
```

---

## 4. Pages and features

| Page | File | What it shows |
|---|---|---|
| Home | `index.html` | Project introduction, four headline numbers from the data, aim, objectives and links to each section |
| Data & Findings | `data.html` | Four key numbers; 7 charts (brands, length, HTTPS, keywords, domain endings, other warning signs, trend over time); a table under every chart; comparison with existing research; sources, cleaning log and limitations |
| Scam Examples | `examples.html` | Four documented campaigns from security research; five tricks found in the data; 15 real phishing links, defanged so they cannot be clicked |
| URL Analysis | `url-analysis.html` | How a link is built, a colour-coded example, the warning signs to look for, and a results table from the data |
| Safety Tips | `safety.html` | Six tips for customers and three for businesses |
| URL Checker | `checker.html` | Paste a link to see its real domain and any warning signs; three example buttons; a table explaining each check |
| About | `about.html` | Method, timeline and key references |

**On every page:** the same header and menu, a highlight on the current page, a
mobile menu button on small screens, a skip link for keyboard users, and a footer.

---

## 5. How it works: from data to website

```
data/raw  ──►  notebooks 01–05 (using analysis/url_tools.py)  ──►  data/results/website_data.js  ──►  js/charts.js  ──►  website pages
```

1. The raw files are read and **cleaned** (notebook 02).
2. Booking-related phishing URLs are **found** (notebook 03).
3. Every URL is **measured** and the groups are **compared** (notebook 04).
4. The results are **exported** as `website_data.js` (notebook 05).
5. When a page opens, `charts.js` reads that file and draws the charts and tables.

Because the website reads the numbers straight from the analysis, no number is
typed in by hand. The only exception is the trend chart, which uses published
APWG figures stored with their sources in `data/external/`.

### 5.1 The data

| Source | What it gives | Group |
|---|---|---|
| Phishing.Database (GitHub) | 789,054 active phishing links | Phishing |
| OpenPhish public feed | The latest 300 phishing URLs | Phishing |
| Dam and Tran (2025), version 2 | 100,000 legitimate and 16,600 phishing URLs (not on GitHub: it contains leaked AWS keys inside two URLs; download from Mendeley) | Both |
| Vrbančič, Fister and Podgorelec (2020) | Published measurements only, used for comparison | Comparison |
| APWG Phishing Activity Trends Reports | Quarterly phishing totals, Q1 2023 to Q2 2026 | Trend chart |

### 5.2 The analysis code: `analysis/url_tools.py`

| Function | What it does in simple words |
|---|---|
| `load_text_list` | Reads a file with one URL per line |
| `load_labelled_csv` | Reads a CSV that already has URL and label columns, and finds those columns by itself |
| `normalise_url` | Writes every URL the same way (lower-case host, no trailing slash) so duplicates can be found |
| `is_usable_url` | Rejects empty lines, text with spaces, `ftp://` links and links with no proper host |
| `get_host`, `is_ip` | Find the host name, and check if it is an IP address |
| `find_brand` | Finds booking brands in a URL, including tricks like `b00king` |
| `host_parts` | Splits a host into subdomain, real (registered) domain and ending, using the Public Suffix List |
| `measure_features` | Adds a column for every feature: length, domain, hyphens, digits, IP, HTTPS, @ symbol, keywords, brand |
| `defang` | Makes a URL safe to show (`http` → `hxxp`, `.` → `[.]`) |

### 5.3 The notebooks

| Notebook | Step | Output |
|---|---|---|
| `01_inspect_data.ipynb` | Count rows and check for problems | Tables on screen |
| `02_clean_data.ipynb` | Remove empty, unusable and duplicate URLs and conflicting labels | `data/clean/clean_urls.csv.gz`, `cleaning_log.csv` |
| `03_booking_urls.ipynb` | Find booking-related phishing URLs | `booking_brands.csv`, `booking_examples.csv` |
| `04_feature_analysis.ipynb` | Measure and compare features; compare with Vrbančič et al. (2020) | `summary.csv`, `keywords.csv`, `top_tlds.csv`, `https.csv`, `comparison_vrbancic.csv` |
| `05_export_for_website.ipynb` | Turn the results into files the website reads | `website_data.json` and `website_data.js` |

### 5.4 The website code

**HTML.** Every page follows the same pattern: head (title, fonts, stylesheet),
skip link, header and menu, main content, footer, then the scripts.

**CSS (`css/style.css`)** is split into 14 numbered sections:

| Section | What it styles |
|---|---|
| 1. Design variables | Colours, fonts and sizes in one place |
| 2. Base styles | Default text, background and focus outline |
| 3. Header and navigation | Navy header, menu and active-page highlight |
| 4. Page layout | Page spacing, page introductions and the home page hero |
| 5. Cards and grids | Card boxes in a grid that stacks on phones |
| 6. Placeholders | Dashed boxes and status labels (kept for future sections) |
| 7. Tables | Navy header rows, light stripes, sideways scrolling on phones |
| 8. URL anatomy | The colour-coded example link on the URL Analysis page |
| 9. Forms | The URL Checker text box and button |
| 10. Notices and references | Cream notice boxes and the reference list |
| 11. Footer | The navy footer |
| 12. Responsive design | Mobile menu and smaller headings below 820 px |
| 13. Data and charts | Number tiles, chart boxes, group buttons and "show the numbers" tables |
| 14. URL Checker result | The result box and the High / Medium / Low labels |

**JavaScript:**

| File | Main parts | What they do |
|---|---|---|
| `main.js` | `setUpMobileMenu`, `highlightCurrentPage`, `showCurrentYear` | Mobile menu, active page highlight, footer year |
| `charts.js` | `fillStats`, `fillTable`, `addTableToggle`, `baseOptions`, a value-label plugin, one block per figure | Fills in headline numbers and tables, and draws the 7 charts with Chart.js |
| `checker.js` | `parse`, `registeredDomain`, `check`, `verdict`, `show`, `escapeHtml` | Reads the link, finds its real domain, runs 10 checks, gives a verdict and shows it safely |

### 5.5 How the URL Checker decides

Each check matches a pattern found in the analysis. High = 3 points, Medium = 2,
Low = 1. A total of 5 or more gives "Many warning signs"; 2 to 4 gives "Some
warning signs"; 0 or 1 gives "No common warning signs found". It **never** says
a link is safe.

| Check | Weight |
|---|---|
| Booking brand used on a domain the brand does not own | High |
| IP address instead of a name | High |
| @ symbol in the link | High |
| Hyphen in the domain | Medium |
| Numbers in the domain | Medium |
| Suspicious words (login, confirm, reservation and others) | Medium |
| Lookalike letters (punycode, `xn--`) | Medium |
| Domain ending common in phishing (.xyz, .live, .top and others) | Low |
| Link longer than 75 characters | Low |
| No HTTPS | Low |

---

## 6. Key design decisions

| Decision | Why |
|---|---|
| Static website (no server) | The site only shows information, so plain HTML, CSS and JavaScript keep it simple, fast and free to host on GitHub Pages |
| Results saved as a JavaScript file, not only JSON | Browsers block pages opened from the computer (`file://`) from reading JSON files, but allow scripts, so the charts work with a double-click |
| Local copy of Chart.js | The charts work offline, which matters for a live demo in the viva |
| One fixed colour per group on every chart | Blue = legitimate, orange = all phishing, green = booking phishing. The colours were checked for colour blindness, and every value is also printed as text |
| Public Suffix List bundled, not downloaded | Results stay the same every time the analysis is run |
| Phishing links defanged | Visitors cannot click a real phishing link by mistake |
| URL Checker runs only in the browser | The link the user types is never sent anywhere (privacy) |
| Published APWG figures for the trend chart | The phishing lists have no dates, so trends over time cannot come from my own data |

---

## 7. Known limitations

- Only 674 booking-related phishing URLs (0.08% of all phishing): enough for percentages, not for strong claims.
- About eight times more phishing than legitimate URLs, so percentages and averages are compared, not totals.
- Many legitimate URLs are short home page addresses, which makes phishing look longer; the domain length is the fairer comparison.
- The legitimate list contains many older `http://` addresses, so its HTTPS figure is lower than on the real web.
- Some matches use the ordinary word "booking" rather than copying Booking.com directly.
- The legitimate data contains almost no real booking-site links.
- The phishing lists have no dates, so the trend chart uses APWG figures.
- The URL Checker uses simple rules and a short list of two-part endings; a well-made fake link can show no warning signs.
- The header and footer are repeated in every HTML file; a change to the menu must be made in all seven files.

---

## 8. What is done and what is left

**Done:** data downloaded, inspected, cleaned and analysed; 7 charts; all pages
with real content; URL Checker; comparison with research; requirements
traceability (`docs/requirements_traceability.md`); 31 automated tests passed
(`testing/functional_test_results.md`); 52 manual checks passed, including a
real phone (`testing/manual_test_results.md`); code on GitHub and the website
online through GitHub Pages.

**Left:**

| Task | When |
|---|---|
| Requirements and design write-up with diagrams and screenshots | 10 January 2027 |
| Feedback questionnaire, ethical approval and user testing | February 2027 |
| Changes based on user feedback | March 2027 |

---

## 9. Questions you may be asked in the viva

**Where does each number on the website come from?**
From my analysis notebooks. Notebook 05 saves the results as `website_data.js`, and `charts.js` reads that file. The trend chart uses APWG's published quarterly figures, stored with their sources.

**How did you clean the data?**
In notebook 02: I removed empty lines, entries that were not http or https web addresses, duplicates, and any URL found in both groups. The cleaning log records how many rows each step removed.

**How do you find the "real domain" of a link?**
The real (registered) domain is the part just before the ending, such as `booking.com`. In Python I use the Public Suffix List (tldextract), so endings like `.co.uk` are handled. In the checker I use a shorter list of two-part endings to keep the page small.

**Why did you not simply trust HTTPS?**
My data shows 77% of phishing URLs use HTTPS, so the padlock only shows the connection is encrypted, not that the site is genuine.

**Why is your legitimate HTTPS figure so low?**
It comes from the dataset, which lists many older `http://` addresses. I treat it as a limitation and do not claim phishing uses HTTPS more than real websites.

**How did you check your results?**
I compared them with Vrbančič et al. (2020): both show phishing URLs are longer and use more hyphens. I also ran 31 automated tests on the website.

**How does the URL Checker keep users safe?**
It runs only in the browser and sends nothing anywhere, it shows typed text as text so no code can run, and it never says a link is definitely safe.
