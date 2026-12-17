# How to run the data analysis

Do these steps in order. After each step, send the results to Claude before moving on.

## What is already done for you

- **Step 1 (folders):** the project folders are set up.
- **Step 2 (download):** the phishing data and the comparison data are already in `data/raw` (downloaded on 16 December 2026). See `data/raw/SOURCES.md`.
- **Step 3 (inspect):** notebook `01_inspect_data.ipynb` is ready if you want to look at the raw data yourself.

## One thing you must add first

Download the **legitimate URLs** (Dam and Tran, 2025) and put the CSV file in `data/raw/legitimate`. The note in that folder explains how.

## The easy way: one double-click

1. Put the legitimate CSV in `data/raw/legitimate` (see above).
2. Double-click **`run_all.bat`** in this folder.
3. A black window opens and runs all five notebooks in order. It takes a few minutes.
4. When it says **"All steps finished"**, press any key to close it.
5. Open `index.html` to see the website, or open any notebook in VS Code to see its tables.

If something fails, the window says which notebook failed. Open that notebook in VS Code to see the error, and send a screenshot to Claude.

## The manual way (VS Code)

### Set up (once)

1. Install Python from python.org. During installation, tick **"Add python.exe to PATH"**.
2. Install VS Code, then install its **Python** and **Jupyter** extensions.
3. In VS Code, open this folder (**File → Open Folder**).
4. Open a terminal (**Terminal → New Terminal**) and type:

   ```
   pip install -r requirements.txt
   ```

### Run the notebooks

Open each notebook in VS Code and click **Run All** at the top. If VS Code asks you to pick a kernel, choose the Python version you installed.

| Step | Notebook | What it does | Send Claude |
|---|---|---|---|
| 3 | `01_inspect_data.ipynb` | Counts rows and checks for problems (optional) | The problem tables |
| 4 | `02_clean_data.ipynb` | Removes empty, broken and duplicate URLs, and saves clean data | The cleaning log |
| 5 | `03_booking_urls.ipynb` | Finds phishing URLs that copy booking brands | The brand table and the numbers |
| 6–7 | `04_feature_analysis.ipynb` | Measures length, domains, keywords and HTTPS, and compares with existing research | All the result tables |
| 8 | `05_export_for_website.ipynb` | Saves the results as `website_data.json` for the charts | Whether it worked |

Notebook 4 can take a few minutes, because there are about 790,000 URLs.

## Folder map

```
analysis/url_tools.py   All the cleaning and measuring functions (shared by every notebook)
notebooks/              The five notebooks, one per step
data/raw/               Downloaded files, never edited
data/clean/             Clean data and the cleaning log (made by notebook 2)
data/results/           Result tables and website_data.json (made by notebooks 3–5)
```

## Safety

The phishing files contain **real phishing links**. Never open them in a browser. The code only reads the text. On the website, examples are always shown "defanged" (for example `hxxps://booking[.]com-admln[.]xyz`) so they cannot be clicked.
