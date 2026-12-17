# Data sources

I keep every downloaded file in this `raw` folder exactly as it was downloaded.
I never edit these files. All cleaning happens in the notebooks, and the cleaned
files are saved in `data/clean`.

All three phishing and comparison files were downloaded on **16 December 2026**.

| File | Folder | Source | What it contains |
|---|---|---|---|
| `phishing_database_active_links.txt` | phishing | Phishing.Database (Mitchell Krog and contributors), GitHub: https://raw.githubusercontent.com/mitchellkrogza/Phishing.Database/master/phishing-links-ACTIVE.txt | 789,054 lines, one phishing link per line. This is a community-maintained list of active phishing links. |
| `openphish_feed.txt` | phishing | OpenPhish public feed, GitHub: https://raw.githubusercontent.com/openphish/public_feed/refs/heads/main/feed.txt | 300 lines, the latest phishing URLs found by OpenPhish. |
| `vrbancic_dataset_full.csv` | comparison | Vrbančič, Fister and Podgorelec (2020), GitHub: https://raw.githubusercontent.com/GregaVrbancic/Phishing-Dataset/master/dataset_full.csv | 88,647 websites with 111 measured features and a `phishing` label (1 = phishing, 0 = legitimate). It has no URL text, so I only use it to compare my results with published data. |
| *(you add this)* | legitimate | Dam and Tran (2025), Mendeley Data: https://data.mendeley.com/datasets/65z9twcx3r/1 | 111,660 URLs: 100,000 legitimate and 11,660 phishing, with a `label` column. |

## Notes and limitations

- Phishing.Database and OpenPhish are live lists, so the files change every day.
  The numbers in my analysis are a snapshot of 16 December 2026.
- Phishing.Database is maintained by a community, so a small number of entries
  may be wrong or may no longer be phishing.
- Some lines in Phishing.Database start with `ftp://`. These are not web pages,
  so the cleaning notebook removes them.
- **Safety:** these files contain real phishing links. I never open them in a
  browser. The notebooks only read the text.
