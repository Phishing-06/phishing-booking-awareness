"""
url_tools.py

I keep all my reusable functions for loading, cleaning and measuring URLs in
this one file. The notebooks import these functions, so the same rules are used
everywhere. If I add the optional URL Checker back later, it uses the same
rules in JavaScript (see extras/url-checker/), so it matches my analysis.
"""

import re
import ipaddress
from pathlib import Path
from urllib.parse import urlsplit

import pandas as pd
import tldextract

# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------

# I use tldextract's built-in copy of the Public Suffix List and turn off
# downloading. This means my results do not change if the online list changes,
# and the code also works without internet.
EXTRACT = tldextract.TLDExtract(suffix_list_urls=())

# These are the suspicious words I look for. I chose them from the warning
# signs described in the literature review (urgent account and payment words)
# and from words often seen in booking scams.
SUSPICIOUS_KEYWORDS = [
    "login", "signin", "verify", "verification", "secure", "account",
    "update", "confirm", "payment", "pay", "bank", "password", "support",
    "booking", "reservation", "invoice", "billing", "wallet", "unlock",
]

# These are the booking brands I search for. Each brand has a regular
# expression that also catches common tricks such as swapping "o" for "0".
# Short names (Agoda, Vrbo) must stand on their own, otherwise they match
# random letters inside long codes.
BOOKING_BRANDS = {
    "Booking.com": r"b[o0]{2}k[i1l]ng",
    "Airbnb": r"a[i1l]rbn[b8]",
    "Expedia": r"exped[i1l]a",
    "Hotels.com": r"hotels[\.\-]?com",
    "Agoda": r"(?<![a-z0-9])ag[o0]da(?![a-z0-9])",
    "Tripadvisor": r"tr[i1l]padv[i1l]s[o0]r",
    "Trivago": r"tr[i1l]vag[o0]",
    "Vrbo": r"(?<![a-z0-9])vrb[o0](?![a-z0-9])",
    "Hostelworld": r"h[o0]stelw[o0]rld",
}

# I list the real domains of the brands. If a URL mentions a brand but its
# real registered domain is NOT one of these, I treat it as pretending to be that brand.
OFFICIAL_DOMAINS = {
    "Booking.com": {"booking.com"},
    "Airbnb": {"airbnb.com", "airbnb.co.uk", "airbnb.ca", "airbnb.com.au"},
    "Expedia": {"expedia.com", "expedia.co.uk"},
    "Hotels.com": {"hotels.com"},
    "Agoda": {"agoda.com"},
    "Tripadvisor": {"tripadvisor.com", "tripadvisor.co.uk"},
    "Trivago": {"trivago.com", "trivago.co.uk"},
    "Vrbo": {"vrbo.com"},
    "Hostelworld": {"hostelworld.com"},
}


# ---------------------------------------------------------------------------
# Step 2 and 3: loading the raw files
# ---------------------------------------------------------------------------

def load_text_list(path, label, source):
    """I read a text file with one URL per line and return a table with
    three columns: url, label (1 = phishing, 0 = legitimate) and source."""
    with open(path, encoding="utf-8", errors="replace") as f:
        urls = [line.rstrip("\n") for line in f]
    return pd.DataFrame({"url": urls, "label": label, "source": source})


def find_column(columns, must_contain):
    """I look for a column whose name contains a word, ignoring capital
    letters. I use this because I do not want to guess exact column names."""
    for col in columns:
        if must_contain in col.lower():
            return col
    return None


def load_labelled_csv(path, source):
    """I read a CSV file that already has a URL column and a label column,
    such as the Dam and Tran (2025) dataset."""
    df = pd.read_csv(path, dtype=str, keep_default_na=False)
    url_col = "url" if "url" in df.columns else find_column(df.columns, "url")
    label_col = "label" if "label" in df.columns else find_column(df.columns, "label")
    if url_col is None or label_col is None:
        raise ValueError(
            f"I could not find the URL or label column in {path}. "
            f"The columns are: {list(df.columns)}"
        )
    out = pd.DataFrame({
        "url": df[url_col],
        "label": pd.to_numeric(df[label_col], errors="coerce"),
        "source": source,
    })
    # I drop rows where the label is not 0 or 1, because I cannot trust them.
    return out[out["label"].isin([0, 1])].astype({"label": int})


# ---------------------------------------------------------------------------
# Step 4: cleaning
# ---------------------------------------------------------------------------

def normalise_url(url):
    """I tidy up one URL so that the same link is always written the same way.
    I make the scheme and host lower case, because they are not case-sensitive,
    and I remove a single trailing slash on the home page. I leave the path
    alone, because paths can be case-sensitive."""
    url = url.strip()
    match = re.match(r"^([a-zA-Z][a-zA-Z0-9+.\-]*)://([^/?#]*)(.*)$", url)
    if not match:
        return url  # no scheme: I keep it as it is
    scheme, host, rest = match.groups()
    if rest == "/":
        rest = ""
    return f"{scheme.lower()}://{host.lower()}{rest}"


def has_scheme(url):
    """I return True if the URL starts with something like http:// or https://."""
    return re.match(r"^[a-zA-Z][a-zA-Z0-9+.\-]*://", url) is not None


def get_host(url):
    """I return the host name (for example www.booking.com) of a URL.
    If the URL has no scheme, I add http:// only so Python can read it.
    This does not change the stored URL."""
    try:
        parts = urlsplit(url if has_scheme(url) else "http://" + url)
        return (parts.hostname or "").lower()
    except ValueError:
        return ""


def is_usable_url(url):
    """I decide if a line is a usable web address. I reject it if it is
    empty, contains spaces, uses a scheme other than http or https, or has
    no proper host name."""
    if not url or " " in url:
        return False
    if has_scheme(url) and not url.lower().startswith(("http://", "https://")):
        return False
    host = get_host(url)
    if not host:
        return False
    return "." in host or is_ip(host)


def is_ip(host):
    """I return True if the host is an IP address (for example 192.168.0.1)
    instead of a name."""
    try:
        ipaddress.ip_address(host.strip("[]"))
        return True
    except ValueError:
        return False


# ---------------------------------------------------------------------------
# Step 5: booking brands
# ---------------------------------------------------------------------------

def find_brand(url):
    """I return the first booking brand mentioned in the URL's host or path,
    or None if there is no booking brand. I ignore the part after "?",
    because it is often a long random code that can match by accident."""
    text = url.lower().split("?", 1)[0]
    for brand, pattern in BOOKING_BRANDS.items():
        if re.search(pattern, text):
            return brand
    return None


# ---------------------------------------------------------------------------
# Step 6: measuring URL features
# ---------------------------------------------------------------------------

def host_parts(host):
    """I split a host name into subdomain, registered domain and ending.
    For example, login.booking.com.secure-check.xyz gives:
    subdomain = login.booking.com, domain = secure-check.xyz, tld = xyz."""
    if not host or is_ip(host):
        return {"subdomain": "", "registered_domain": host, "tld": ""}
    ext = EXTRACT(host)
    registered = ext.top_domain_under_public_suffix if hasattr(ext, "top_domain_under_public_suffix") else ext.registered_domain
    return {
        "subdomain": ext.subdomain,
        "registered_domain": registered or host,
        "tld": ext.suffix,
    }


def measure_features(df):
    """I add one column for every URL feature I want to study.
    The table must already have a 'url' column."""
    out = df.copy()
    urls = out["url"]

    # --- Length ---
    out["url_length"] = urls.str.len()
    out["host"] = urls.map(get_host)
    out["host_length"] = out["host"].str.len()

    # --- Domain ---
    # I work out the domain parts once per unique host, which is much faster
    # than doing it for every URL.
    unique_hosts = pd.Series(out["host"].unique())
    parts = pd.DataFrame(list(unique_hosts.map(host_parts)), index=unique_hosts)
    out = out.join(parts, on="host")
    out["num_subdomains"] = out["subdomain"].map(lambda s: 0 if s == "" else s.count(".") + 1)
    out["hyphens_in_host"] = out["host"].str.count("-")
    out["digits_in_host"] = out["host"].str.count(r"\d")
    out["uses_ip"] = out["host"].map(is_ip)

    # --- HTTPS ---
    # I only judge HTTPS when the URL shows its scheme. If the scheme is
    # missing, I record "unknown" (NaN) rather than guessing.
    out["scheme_known"] = urls.map(has_scheme)
    out["uses_https"] = urls.str.lower().str.startswith("https://").astype("boolean")
    out.loc[~out["scheme_known"], "uses_https"] = pd.NA

    # --- Other warning signs ---
    out["has_at_symbol"] = urls.str.contains("@", regex=False)
    lower = urls.str.lower()
    for word in SUSPICIOUS_KEYWORDS:
        out[f"kw_{word}"] = lower.str.contains(word, regex=False)
    kw_cols = [f"kw_{w}" for w in SUSPICIOUS_KEYWORDS]
    out["keyword_count"] = out[kw_cols].sum(axis=1)

    # --- Booking brands ---
    out["brand"] = urls.map(find_brand)
    out["is_booking_related"] = out["brand"].notna()
    out["brand_on_wrong_domain"] = [
        (b is not None) and (d not in OFFICIAL_DOMAINS.get(b, set()))
        for b, d in zip(out["brand"], out["registered_domain"])
    ]
    return out


def defang(url, max_length=90):
    """I make a URL safe to show on the website by breaking it, so it
    cannot be clicked: http becomes hxxp and every dot becomes [.]
    I also shorten very long URLs so they fit on the page."""
    safe = url.replace("http", "hxxp", 1).replace(".", "[.]")
    return safe if len(safe) <= max_length else safe[:max_length] + "..."
