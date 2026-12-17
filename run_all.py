"""
run_all.py

I wrote this script so the whole analysis can be run in one go, instead of
opening each notebook and clicking "Run All". It runs the five notebooks in
order and saves each one with its results, so I can open any notebook
afterwards and see every table and chart.

How to run it: double-click run_all.bat (Windows), or type
    python run_all.py
in a terminal opened in this folder.
"""

import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
NOTEBOOKS = [
    ("Step 3: inspect the data", "01_inspect_data.ipynb"),
    ("Step 4: clean the data", "02_clean_data.ipynb"),
    ("Step 5: find booking-related URLs", "03_booking_urls.ipynb"),
    ("Steps 6-7: measure features and compare", "04_feature_analysis.ipynb"),
    ("Step 8: export results for the website", "05_export_for_website.ipynb"),
]

# I hide harmless technical warnings (for example about how the notebook
# engine talks to itself on this computer), so the output is easy to read.
import os
import subprocess
import warnings

warnings.filterwarnings("ignore")
os.environ["PYTHONWARNINGS"] = "ignore"

# I check the libraries first. If any are missing, I install them into the
# same Python that is running this script, so the notebooks can always run.
NEEDED = {"nbformat": "nbformat", "nbconvert": "nbconvert", "ipykernel": "ipykernel",
          "pandas": "pandas", "tldextract": "tldextract", "matplotlib": "matplotlib"}
missing = []
for module, package in NEEDED.items():
    try:
        __import__(module)
    except ImportError:
        missing.append(package)
if missing:
    print("Installing missing libraries:", ", ".join(missing), "...")
    result = subprocess.run([sys.executable, "-m", "pip", "install", "-q", *missing])
    if result.returncode != 0:
        print("Could not install them. Please run this in a terminal, then try again:")
        print(f'    "{sys.executable}" -m pip install {" ".join(missing)}')
        sys.exit(1)

import nbformat
from nbconvert.preprocessors import ExecutePreprocessor

# I warn if the legitimate data has not been added, because the comparison needs it.
if not list((ROOT / "data" / "raw" / "legitimate").glob("*.csv")):
    print("WARNING: no legitimate CSV found in data/raw/legitimate.")
    print("Add the Dam and Tran (2025) file there first (see the note in that folder).")
    sys.exit(1)

print("Running all analysis notebooks. This takes a few minutes.\n")
for title, name in NOTEBOOKS:
    path = ROOT / "notebooks" / name
    print(f"{title} ({name}) ...", end=" ", flush=True)
    start = time.time()
    notebook = nbformat.read(path, as_version=4)
    # I start each notebook with this same Python, and only show real errors.
    runner = ExecutePreprocessor(timeout=3600, kernel_name="python3",
                                 extra_arguments=["--log-level=ERROR"])
    try:
        # I run each notebook from inside the notebooks folder, like VS Code does.
        runner.preprocess(notebook, {"metadata": {"path": str(path.parent)}})
    except Exception as error:
        nbformat.write(notebook, path)
        print("FAILED")
        print("\nThe error was:\n", str(error)[-1500:])
        print(f"\nOpen {name} in VS Code to see which cell failed, and send a screenshot to Claude.")
        sys.exit(1)
    nbformat.write(notebook, path)
    print(f"done ({time.time() - start:.0f} seconds)")

# I print the main numbers at the end so I can check them straight away.
import pandas as pd

log = pd.read_csv(ROOT / "data" / "clean" / "cleaning_log.csv")
last = log.iloc[-1]
print("\nAll steps finished.")
print(f"Clean data: {last['phishing_rows']:,} phishing and {last['legitimate_rows']:,} legitimate URLs.")
print("Open index.html to see the website with the new results.")
print("Open any notebook in VS Code to see its tables and charts.")
