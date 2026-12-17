# Manual test checklist

The automated tests (`functional_test_results.md`) check that everything works.
These manual tests check what only a person can judge: how the site looks and
feels in real browsers. Write **Pass** or **Fail** and a short note for each.

Tester: ____________  Date: ____________

| ID | Test | How to do it | Expected result | Result | Notes |
|---|---|---|---|---|---|
| MT01 | Opens in Google Chrome | Double-click `index.html` (or right-click → Open with → Chrome) | Home page opens with the navy header and four headline numbers | | |
| MT02 | Opens in Microsoft Edge | Right-click `index.html` → Open with → Edge | Same as MT01 | | |
| MT03 | Fonts load with internet | Look at the headings | Headings use a serif font (like a book), body text a clean font | | |
| MT04 | Works without internet | Turn Wi-Fi off, then open `data.html` | All 7 charts still appear (only the fonts may look plainer) | | |
| MT05 | Charts are easy to read | Look at each chart on the Data & Findings page | No overlapping labels, all text readable | | |
| MT06 | Chart tooltips | Move the mouse over a bar | A small box shows the exact value | | |
| MT07 | Phone layout (browser tool) | In Chrome press F12, then Ctrl+Shift+M, pick "iPhone 12" | Menu turns into a "Menu" button; no sideways scrolling | | |
| MT08 | Real phone | After the site is on GitHub Pages, open the link on your phone | Pages, menu, charts and URL Checker all work | | |
| MT09 | URL Checker with a real link | Paste a genuine link from a real booking email | Shows the real domain; few or no warnings | | |
| MT10 | Keyboard only | Use only Tab and Enter to reach and use the URL Checker | You can type a link and press Check without a mouse | | |
| MT11 | Run the analysis | Double-click `run_all.bat` | Ends with "All steps finished" and 805,661 phishing / 98,544 legitimate URLs | | |
