"""
run_functional_tests.py

I wrote this script to test every page and feature of my website
automatically. It opens each page in a real browser engine (Chromium,
through the Playwright library), clicks the buttons and checks the
results. It then writes a test table to
functional_test_results.md.

How to run it (optional, it is not needed to use the website):
    pip install playwright
    playwright install chromium
    python testing/run_functional_tests.py
"""

import re
import sys
from datetime import date
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGES = ["index.html", "data.html", "examples.html", "url-analysis.html",
         "safety.html", "about.html"]
DESKTOP = {"width": 1280, "height": 900}
PHONE = {"width": 390, "height": 844}

results = []


def record(test_id, area, test, expected, passed, notes=""):
    """I keep one row per test for the results table."""
    results.append({"id": test_id, "area": area, "test": test, "expected": expected,
                    "result": "Pass" if passed else "FAIL", "notes": notes})
    print(f"{test_id} {'PASS' if passed else 'FAIL'}  {test}" + (f"  ({notes})" if notes else ""))


def url_of(page_name):
    return (ROOT / page_name).as_uri()


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ------------------------------------------------------------------
    # Every page: loads without errors, has one main heading, correct menu
    # ------------------------------------------------------------------
    errors_per_page = {}
    for name in PAGES:
        page = browser.new_page(viewport=DESKTOP)
        errors = []
        page.on("pageerror", lambda e, errs=errors: errs.append(str(e)))
        page.goto(url_of(name))
        page.wait_for_timeout(800)
        errors_per_page[name] = errors

        active = page.locator(".site-nav a.active")
        active_ok = active.count() == 1 and active.get_attribute("href") == name
        h1_count = page.locator("h1").count()
        year_ok = page.locator("#year").inner_text().strip() == str(date.today().year)
        errors_per_page[name] = (errors, active_ok, h1_count, year_ok)
        page.close()

    record("FT01", "All pages", "Each of the 6 pages opens without JavaScript errors",
           "No errors on any page",
           all(not v[0] for v in errors_per_page.values()),
           "; ".join(f"{k}: {v[0]}" for k, v in errors_per_page.items() if v[0]))
    record("FT02", "All pages", "The menu highlights the page you are on",
           "Exactly one active link, matching the page",
           all(v[1] for v in errors_per_page.values()))
    record("FT03", "All pages", "Each page has exactly one main heading (h1)",
           "One h1 per page", all(v[2] == 1 for v in errors_per_page.values()))
    record("FT04", "All pages", "The footer shows the current year",
           f"Footer shows {date.today().year}", all(v[3] for v in errors_per_page.values()))

    # I check that every link inside the site points to a file that exists.
    broken = []
    page = browser.new_page(viewport=DESKTOP)
    for name in PAGES:
        page.goto(url_of(name))
        for href in page.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))"):
            if href.startswith(("http", "mailto:", "#")):
                continue
            if not (ROOT / href.split("#")[0]).exists():
                broken.append(f"{name} -> {href}")
    record("FT05", "All pages", "Every internal link opens an existing page",
           "No broken links", not broken, "; ".join(broken))

    # I check that the chart library is a local copy, so the charts work without internet.
    page.goto(url_of("data.html"))
    scripts = page.eval_on_selector_all("script[src]", "els => els.map(e => e.getAttribute('src'))")
    record("FT06", "All pages", "Charts and scripts load from the project folder, not the internet",
           "No script loaded from another website",
           all(not s.startswith("http") for s in scripts))
    page.close()

    # ------------------------------------------------------------------
    # Accessibility basics
    # ------------------------------------------------------------------
    page = browser.new_page(viewport=DESKTOP)
    page.goto(url_of("index.html"))
    page.keyboard.press("Tab")
    focused = page.evaluate("document.activeElement.className")
    skip_visible = page.locator(".skip-link").bounding_box()["x"] >= 0
    record("FT07", "Accessibility", "Pressing Tab first shows the 'Skip to main content' link",
           "Skip link gets focus and becomes visible", "skip-link" in focused and skip_visible)
    page.goto(url_of("data.html"))
    page.wait_for_timeout(800)
    canvases = page.locator("canvas")
    labelled = all(canvases.nth(i).get_attribute("aria-label") for i in range(canvases.count()))
    record("FT08", "Accessibility", "Every chart has a text description for screen readers",
           "aria-label on every chart", labelled, f"{canvases.count()} charts checked")
    page.close()

    # ------------------------------------------------------------------
    # Home page
    # ------------------------------------------------------------------
    page = browser.new_page(viewport=DESKTOP)
    page.goto(url_of("index.html"))
    page.wait_for_timeout(500)
    tiles = page.locator("#home-stats .stat-value").all_inner_texts()
    total = page.locator('[data-stat="total_clean"]').inner_text()
    record("FT09", "Home", "Headline numbers are filled in from the results file",
           "4 tiles with values; total 904,205 URLs",
           len(tiles) == 4 and all(t.strip() for t in tiles) and total == "904,205",
           f"tiles: {', '.join(tiles)}; total: {total}")
    page.close()

    # ------------------------------------------------------------------
    # Data & Findings page
    # ------------------------------------------------------------------
    page = browser.new_page(viewport=DESKTOP)
    page.goto(url_of("data.html"))
    page.wait_for_timeout(1200)
    drawn = page.evaluate("""() => [...document.querySelectorAll('canvas')]
        .filter(c => window.Chart && Chart.getChart(c)).length""")
    record("FT10", "Data & Findings", "All 7 charts are drawn",
           "7 charts drawn", drawn == 7, f"{drawn} drawn")

    stat_77 = page.locator("#key-stats .stat-value").nth(1).inner_text()
    record("FT11", "Data & Findings", "Numbers on the page match the analysis results",
           "HTTPS tile shows 77% (results file: 77.0)", stat_77 == "77%", f"tile shows {stat_77}")

    tld_js = "(() => { const d = Chart.getChart(document.getElementById('chart-tlds')).data;" \
             " return {labels: d.labels, values: d.datasets[0].data, group: d.datasets[0].label}; })()"
    before = page.evaluate(tld_js)
    page.get_by_role("button", name="Legitimate").click()
    page.wait_for_timeout(300)
    after = page.evaluate(tld_js)
    pressed = page.get_by_role("button", name="Legitimate").get_attribute("aria-pressed")
    record("FT12", "Data & Findings", "Group buttons switch the domain-ending chart",
           "Chart shows the Legitimate group's endings (.com 25.0%, .org 17.5%); button marked as pressed",
           before["group"] == "All phishing" and after["group"] == "Legitimate"
           and after["values"][0] == 25.0 and ".org" in after["labels"] and pressed == "true",
           f"before: {before['group']} .com {before['values'][0]}%; after: {after['group']} .com {after['values'][0]}%")

    toggles = page.locator(".table-toggle details")
    count = toggles.count()
    rows_ok = True
    for i in range(count):
        toggles.nth(i).locator("summary").click()
        rows_ok = rows_ok and toggles.nth(i).locator("tbody tr").count() > 0
    record("FT13", "Data & Findings", "'Show the numbers as a table' opens a table under every chart",
           "7 tables, each with rows", count == 7 and rows_ok, f"{count} tables")

    cleaning_rows = page.locator("#cleaning-table tbody tr").count()
    compare_rows = page.locator("#compare-table tbody tr").count()
    record("FT14", "Data & Findings", "Cleaning log and research comparison tables are shown",
           "5 cleaning steps; 4 comparison measures",
           cleaning_rows == 5 and compare_rows == 4, f"{cleaning_rows} and {compare_rows} rows")
    page.close()

    # ------------------------------------------------------------------
    # URL Analysis and Scam Examples pages
    # ------------------------------------------------------------------
    page = browser.new_page(viewport=DESKTOP)
    page.goto(url_of("url-analysis.html"))
    page.wait_for_timeout(500)
    sign_rows = page.locator("#signs-table tbody tr").count()
    record("FT15", "URL Analysis", "The results table shows every warning sign",
           "9 rows with values for 3 groups", sign_rows == 9, f"{sign_rows} rows")

    page.goto(url_of("examples.html"))
    page.wait_for_timeout(500)
    links = page.locator("#examples-table tbody td code").all_inner_texts()
    defanged = all(("hxxp" in l) and ("http" not in l) for l in links)
    clickable = page.locator("#examples-table a").count()
    record("FT16", "Scam Examples", "Real phishing examples are shown safely (defanged, not clickable)",
           "15 links, all start with hxxp, none clickable",
           len(links) == 15 and defanged and clickable == 0, f"{len(links)} links, {clickable} clickable")
    page.close()

    # ------------------------------------------------------------------
    # Phone-size screen
    # ------------------------------------------------------------------
    wide_pages = []
    page = browser.new_page(viewport=PHONE)
    for name in PAGES:
        page.goto(url_of(name))
        page.wait_for_timeout(600)
        if page.evaluate("document.documentElement.scrollWidth") > PHONE["width"] + 1:
            wide_pages.append(name)
    record("FT17", "Phone screen", "No page is wider than a phone screen (no sideways scrolling)",
           "All 6 pages fit 390 px wide", not wide_pages, ", ".join(wide_pages))

    page.goto(url_of("index.html"))
    nav_hidden = not page.locator("#site-nav").is_visible()
    page.click(".nav-toggle")
    nav_open = page.locator("#site-nav").is_visible()
    expanded = page.get_attribute(".nav-toggle", "aria-expanded")
    page.click(".nav-toggle")
    nav_closed = not page.locator("#site-nav").is_visible()
    record("FT18", "Phone screen", "The Menu button opens and closes the menu",
           "Menu hidden, opens on tap, closes on second tap",
           nav_hidden and nav_open and expanded == "true" and nav_closed)

    page.goto(url_of("data.html"))
    page.wait_for_timeout(1200)
    drawn_phone = page.evaluate("""() => [...document.querySelectorAll('canvas')]
        .filter(c => Chart.getChart(c) && c.width > 0).length""")
    record("FT19", "Phone screen", "All charts are drawn on a phone screen", "7 charts drawn",
           drawn_phone == 7, f"{drawn_phone} drawn")
    page.close()

    browser.close()

# ----------------------------------------------------------------------
# Write the results table
# ----------------------------------------------------------------------
passed = sum(r["result"] == "Pass" for r in results)
lines = [
    "# Functional test results",
    "",
    f"Date: {date.today().strftime('%d %B %Y')}  ",
    "Tool: automated tests with Playwright (Chromium), run by `testing/run_functional_tests.py`  ",
    f"Screen sizes: laptop {DESKTOP['width']}×{DESKTOP['height']} px and phone {PHONE['width']}×{PHONE['height']} px  ",
    f"**Result: {passed} of {len(results)} tests passed.**",
    "",
    "| ID | Area | Test | Expected result | Result | Notes |",
    "|---|---|---|---|---|---|",
]
for r in results:
    lines.append(f"| {r['id']} | {r['area']} | {r['test']} | {r['expected']} | {r['result']} | {r['notes']} |")
out_file = ROOT / "testing" / "functional_test_results.md"
out_file.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"\n{passed} of {len(results)} tests passed. Results saved to {out_file}")
sys.exit(0 if passed == len(results) else 1)
