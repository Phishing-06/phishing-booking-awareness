# URL Checker (parked)

My supervisor and I agreed on 17 December 2026 to remove the optional URL
Checker from the website for now. I keep the working code here so I can add it
back at the end of the project if it is needed.

These files are not linked from the website and are not part of the tests.

## How I would add it back

1. Move `checker.html` back to the main project folder.
2. Move `checker.js` back into the `js/` folder.
3. Add `<li><a href="checker.html">URL Checker</a></li>` to the menu in every page.
4. Update the footer version and re-add the checker tests to `testing/run_functional_tests.py`.

The checker uses the same warning signs as my analysis in `analysis/url_tools.py`,
and its styles are still in sections 9 and 14 of `css/style.css`.
