# Put the legitimate URL file here

1. Open https://data.mendeley.com/datasets/65z9twcx3r/1 in your browser.
2. Click **Download All** (or download the CSV file on the page).
3. If it downloads as a zip, unzip it.
4. Copy the **.csv** file into this folder (`data/raw/legitimate`).
   You do not need to rename it.

The cleaning notebook looks for any `.csv` file in this folder. It finds the
column that holds the URLs (a column with "url" in its name) and the `label`
column (0 = legitimate, 1 = phishing) by itself.

If the notebook cannot find these columns, it stops and prints the column
names it found. Send me that message and I will adjust the code.
