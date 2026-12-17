# Manual test results

Date: 16–17 December 2026  
Tester: the student (project author)  
Devices: Windows laptop (Google Chrome and Microsoft Edge); a real smartphone using the online site  
**Result: 52 of 52 checks passed.**

These tests check what automated tests cannot judge: how the website looks and
behaves for a real person, in real browsers, on a phone-size screen, without
internet and without a mouse. The automated tests are in
`functional_test_results.md`.

**Note (17 December 2026):** after these checks, the optional URL Checker was
removed from the website, as agreed with my supervisor. The checks that used it
(Round 4, M5.6, M6.3, M7.5 and M9.4) are kept here as a record; its code is in
`extras/url-checker/`.

## Round 1: Opening the website and every page

| ID | Test | Expected result | Result |
|---|---|---|---|
| M1.1 | Open `index.html` in Google Chrome | Home page opens with the navy header and the project title | Pass |
| M1.2 | Open `index.html` in Microsoft Edge | Looks the same as in Chrome | Pass |
| M1.3 | Fonts load | Serif headings and clean body text | Pass |
| M1.4 | Click all 7 menu links | Each page opens, its menu button turns white, footer shows version and year | Pass |
| M1.5 | Home page content | Hero, 904,205 URLs sentence, 4 number boxes, aim, objectives, 4 working cards | Pass |

## Round 2: Data & Findings page

| ID | Test | Expected result | Result |
|---|---|---|---|
| M2.1 | Key findings | 2.9×, 77%, 67%, 674 and the 904,205 URLs line | Pass |
| M2.2 | All 7 charts appear | Every chart shows bars or a line | Pass |
| M2.3 | Labels readable | No cut-off words, no overlapping numbers | Pass |
| M2.4 | Hover boxes | Exact values appear on Figure 1 bars and Figure 7 line | Pass |
| M2.5 | Figure 5 group buttons | Legitimate (blue), Booking phishing (green), All phishing (orange) switch correctly | Pass |
| M2.6 | "Show the numbers as a table" | Opens and closes under all 7 charts; Figure 7 has source links | Pass |
| M2.7 | Bottom sections | Comparison table, 4 sources, 5-step cleaning log, 8 limitations, spacing correct | Pass |

## Round 3: Other pages

| ID | Test | Expected result | Result |
|---|---|---|---|
| M3.1 | Scam Examples | 4 campaigns, 5 tricks (all defanged), 15 real links starting with hxxp, none clickable | Pass |
| M3.2 | URL Analysis | Colour-coded example, 8 feature rows, 9-row results table, note, advice box, working link | Pass |
| M3.3 | Safety Tips | 6 customer cards, 3 business cards, reporting details | Pass |
| M3.4 | About | Updated method, timeline, references including APWG 2023–2026 | Pass |
| M3.5 | Reading check | No spelling mistakes, confusing text or layout problems | Pass |

## Round 4: URL Checker

| ID | Test | Expected result | Result |
|---|---|---|---|
| M4.1 | Example: real-looking Booking.com link | No common warning signs; real domain booking.com; HTTPS note | Pass |
| M4.2 | Example: fake booking link | Many warning signs; real domain example-stay.xyz; 4 signs | Pass |
| M4.3 | Example: fake Airbnb link | Many warning signs; real domain rooms-2024-checkin.live; 6 signs including No HTTPS | Pass |
| M4.4 | `booking.com` typed without https | No common warning signs; real domain booking.com | Pass |
| M4.5 | IP address link | Many warning signs; IP address sign (High) | Pass |
| M4.6 | `@` trick link | Real domain evil-site.example, not booking.com; @ symbol sign (High) | Pass |
| M4.7 | Long fake link with .co.uk inside | Real domain verify-account.top; keywords login, verify, secure, account; .top sign | Pass |
| M4.8 | Real hotel with a hyphen (.co.uk) | Real domain grand-hotel.co.uk; "Some warning signs" (expected false alarm, a known limitation) | Pass |
| M4.9 | Text that is not a link | "This does not look like a web address" | Pass |
| M4.10 | Empty box | "Please paste a link first" | Pass |
| M4.11 | A genuine link copied from a real email | Real domain matches the sending company | Pass |

## Round 5: Phone screen (Chrome device view)

| ID | Test | Expected result | Result |
|---|---|---|---|
| M5.1 | Menu on a phone | Menu hidden behind a "Menu" button that opens and closes | Pass |
| M5.2 | No sideways scrolling | All 7 pages fit the screen width | Pass |
| M5.3 | Cards and number boxes | Stack one under another | Pass |
| M5.4 | Charts on a phone | All 7 fit and are readable; buttons and tables work | Pass |
| M5.5 | Tables on a phone | Wide tables scroll inside their own box | Pass |
| M5.6 | URL Checker on a phone | Box, button and result fit and are readable | Pass |

## Round 6: Without internet

| ID | Test | Expected result | Result |
|---|---|---|---|
| M6.1 | Website opens offline | Home page and numbers appear (plainer fonts expected) | Pass |
| M6.2 | Charts offline | All 7 charts, hover boxes, buttons and tables work | Pass |
| M6.3 | URL Checker offline | Works normally, proving it needs no internet | Pass |
| M6.4 | Other pages offline | All open with their content | Pass |

## Round 7: Keyboard only

| ID | Test | Expected result | Result |
|---|---|---|---|
| M7.1 | Skip link | Appears on first Tab and jumps to the main content | Pass |
| M7.2 | Visible focus | Gold outline on every link and button reached with Tab | Pass |
| M7.3 | Menu by keyboard | Enter opens the chosen page | Pass |
| M7.4 | Chart buttons and tables by keyboard | Figure 5 button and "show the numbers" work with Enter | Pass |
| M7.5 | URL Checker by keyboard | Type a link, press Enter, result appears; example button works | Pass |

## Round 8: Re-running the analysis

| ID | Test | Expected result | Result |
|---|---|---|---|
| M8.1 | Run all 5 notebooks with one command | All steps finish; 805,661 phishing and 98,544 legitimate URLs | Pass |
| M8.2 | Same results on the website | Still 2.9×, 77%, 67%, 674 and 904,205 URLs | Pass |
| M8.3 | Notebooks show their results | Tables and charts filled in | Pass |

## Round 9: Real phone

| ID | Test | Expected result | Result |
|---|---|---|---|
| M9.1 | Home page on a real phone (https://phishing-06.github.io/phishing-booking-awareness/) | Fits the screen; number boxes stacked | Pass |
| M9.2 | Menu on a real phone | Menu opens; links work | Pass |
| M9.3 | Charts on a real phone | All 7 appear; tapping a bar shows its value; Figure 5 buttons and tables work | Pass |
| M9.4 | URL Checker on a real phone | Example button and a pasted link both give a readable result | Pass |
| M9.5 | Other pages on a real phone | All open and are easy to read | Pass |
| M9.6 | Sharing the link | Opens on another person's phone | Pass |

## Problems found and fixed during testing

| Problem | Found in | Fix |
|---|---|---|
| First letter of some chart labels was cut off ("ooking.com") | Earlier check of the charts | Added padding to the chart axes |
| Small headings sat too close to the tables above them | Earlier check of the Data page | Added space above section headings |
| Footer still showed "Prototype version 0.2" | Round 1 | Updated to version 0.4 (now 0.5) |
| `run_all` failed when run with a Python that had no notebook engine ("No module named ipykernel_launcher") | Round 8 | `run_all.py` now installs any missing libraries itself |
| `run_all` printed confusing technical warnings | Round 8 | Harmless warnings are now hidden |
| Automated test FT12 could pass even if the chart did not switch | Review of the automated tests | Test now checks the actual chart values |
| GitHub blocked the upload: the legitimate dataset contains text that looks like leaked Amazon AWS keys inside two URLs | Uploading to GitHub | Left the dataset out of the repository (`.gitignore`) and added a download link and explanation |

The analysis gave exactly the same results when it was re-run, which shows it is reproducible.
