/* ==========================================================================
   checker.js
   I wrote this URL Checker to turn my data analysis into a practical tool.
   It looks at the text of a link and lists the warning signs it shows.
   Every rule here matches a feature I measured in my Python analysis
   (analysis/url_tools.py), so the checker and the analysis agree.

   Privacy: everything runs in the user's browser. I never send the link
   anywhere and I never open it.
   ========================================================================== */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // Settings (the same lists I used in the Python analysis)
  // ---------------------------------------------------------------------------

  // I list the booking brands, with patterns that also catch tricks such as "b00king".
  const BRANDS = [
    { name: "Booking.com", pattern: /b[o0]{2}k[i1l]ng/, official: ["booking.com"] },
    { name: "Airbnb", pattern: /a[i1l]rbn[b8]/, official: ["airbnb.com", "airbnb.co.uk", "airbnb.ca", "airbnb.com.au"] },
    { name: "Expedia", pattern: /exped[i1l]a/, official: ["expedia.com", "expedia.co.uk"] },
    { name: "Hotels.com", pattern: /hotels[.\-]?com/, official: ["hotels.com"] },
    { name: "Agoda", pattern: /(^|[^a-z0-9])ag[o0]da([^a-z0-9]|$)/, official: ["agoda.com"] },
    { name: "Tripadvisor", pattern: /tr[i1l]padv[i1l]s[o0]r/, official: ["tripadvisor.com", "tripadvisor.co.uk"] },
    { name: "Trivago", pattern: /tr[i1l]vag[o0]/, official: ["trivago.com", "trivago.co.uk"] },
    { name: "Vrbo", pattern: /(^|[^a-z0-9])vrb[o0]([^a-z0-9]|$)/, official: ["vrbo.com"] },
    { name: "Hostelworld", pattern: /h[o0]stelw[o0]rld/, official: ["hostelworld.com"] },
  ];

  // I look for these suspicious words. I leave out "booking", because my brand check covers it.
  const KEYWORDS = ["login", "signin", "verify", "verification", "secure", "account", "update",
    "confirm", "payment", "password", "billing", "invoice", "wallet", "unlock", "reservation", "support", "bank"];

  // I flag these domain endings, because they were common in my phishing data but not in my legitimate data.
  const RISKY_ENDINGS = ["xyz", "top", "live", "homes", "online", "buzz", "cloud", "cc", "info", "icu", "click"];

  // I list two-part endings, so that for example "hotel.co.uk" gives the domain
  // "hotel.co.uk" and not "co.uk". I keep this list short; my Python analysis
  // uses the full Public Suffix List, which is too large for a web page.
  const TWO_PART_ENDINGS = ["co.uk", "org.uk", "ac.uk", "gov.uk", "com.au", "net.au", "co.nz", "co.in",
    "com.br", "com.tn", "com.tr", "com.mx", "co.jp", "com.cn", "com.pk", "co.za"];

  // ---------------------------------------------------------------------------
  // Reading the link
  // ---------------------------------------------------------------------------

  // I read the link with the browser's own URL reader. If the user left out
  // "http://", I add it only so the reader works, and I remember that.
  function parse(raw) {
    const text = raw.trim();
    const hasScheme = /^[a-z][a-z0-9+.\-]*:\/\//i.test(text);
    try {
      const url = new URL(hasScheme ? text : "http://" + text);
      if (url.protocol !== "http:" && url.protocol !== "https:") return null;
      if (!url.hostname || (!url.hostname.includes(".") && !isIp(url.hostname))) return null;
      return { text: text, url: url, hasScheme: hasScheme };
    } catch (e) {
      return null;
    }
  }

  function isIp(host) {
    return /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith("[");
  }

  // I find the "registered domain": the part someone actually owns.
  // For login.booking.com.secure-check.xyz this is secure-check.xyz.
  function registeredDomain(host) {
    if (isIp(host)) return host;
    const parts = host.replace(/\.$/, "").split(".");
    const lastTwo = parts.slice(-2).join(".");
    const take = TWO_PART_ENDINGS.indexOf(lastTwo) !== -1 ? 3 : 2;
    return parts.slice(-take).join(".");
  }

  function ending(domain) {
    const parts = domain.split(".");
    const lastTwo = parts.slice(-2).join(".");
    return TWO_PART_ENDINGS.indexOf(lastTwo) !== -1 ? lastTwo : parts[parts.length - 1];
  }

  // ---------------------------------------------------------------------------
  // The checks
  // ---------------------------------------------------------------------------

  function check(raw) {
    const p = parse(raw);
    if (!p) return null;

    const host = p.url.hostname.toLowerCase();
    const domain = registeredDomain(host);
    const tld = ending(domain);
    const full = p.text.toLowerCase();
    const beforeQuery = full.split("?")[0];
    const signs = [];

    // 1. A booking brand on a domain the brand does not own (high).
    BRANDS.forEach(function (b) {
      if (b.pattern.test(beforeQuery) && b.official.indexOf(domain) === -1) {
        signs.push({ level: "high", title: "Uses the " + b.name + " name on a domain it does not own",
          detail: "The link mentions " + b.name + ", but the real domain is " + domain + ". All 674 booking phishing links in my data did this." });
      }
    });

    // 2. IP address instead of a name (high).
    if (isIp(host)) {
      signs.push({ level: "high", title: "Uses an IP address instead of a name",
        detail: "Real booking sites use names, not numbers like 192.0.2.10." });
    }

    // 3. @ symbol (high). Anything before @ is ignored by the browser.
    if (p.text.indexOf("@") !== -1) {
      signs.push({ level: "high", title: "Contains an @ symbol",
        detail: "Text before an @ can make a link look like it goes somewhere it does not." });
    }

    // 4. Hyphen in the domain (medium).
    if (domain.indexOf("-") !== -1) {
      signs.push({ level: "medium", title: "Hyphen in the domain",
        detail: "Found in 66.5% of booking phishing domains, compared with 10.6% of legitimate ones." });
    }

    // 5. Digits in the domain (medium).
    if (!isIp(host) && /\d/.test(domain)) {
      signs.push({ level: "medium", title: "Numbers in the domain",
        detail: "Found in 49.7% of booking phishing domains, compared with 1.9% of legitimate ones." });
    }

    // 6. Suspicious words (medium).
    const found = KEYWORDS.filter(function (w) { return full.indexOf(w) !== -1; });
    if (found.length) {
      signs.push({ level: "medium", title: "Suspicious words: " + found.join(", "),
        detail: "Words like these appear in many phishing links but almost never in legitimate ones in my data." });
    }

    // 7. Punycode (medium): special letters that can look like normal ones.
    if (host.indexOf("xn--") !== -1) {
      signs.push({ level: "medium", title: "Uses special lookalike letters (punycode)",
        detail: "Some letters from other alphabets look like normal letters and can fake a brand name." });
    }

    // 8. Risky domain ending (low).
    if (RISKY_ENDINGS.indexOf(tld) !== -1) {
      signs.push({ level: "low", title: "Domain ending ." + tld + " is common in phishing",
        detail: "Cheap endings like this appeared often in my phishing data. Real businesses can use them too." });
    }

    // 9. Very long link (low).
    if (p.text.length > 75) {
      signs.push({ level: "low", title: "Very long link (" + p.text.length + " characters)",
        detail: "Phishing links in my data were about three times longer than legitimate ones on average." });
    }

    // 10. HTTPS (low if missing; never counted as proof of safety).
    if (p.hasScheme && p.url.protocol === "http:") {
      signs.push({ level: "low", title: "No HTTPS",
        detail: "The connection is not encrypted. Note that HTTPS alone does not prove a site is safe." });
    }

    return { parsed: p, host: host, domain: domain, signs: signs };
  }

  // I turn the signs into a simple score: high = 3, medium = 2, low = 1.
  function verdict(signs) {
    const score = signs.reduce(function (sum, s) {
      return sum + (s.level === "high" ? 3 : s.level === "medium" ? 2 : 1);
    }, 0);
    if (score >= 5) return { cls: "high", text: "Many warning signs: treat this link as dangerous" };
    if (score >= 2) return { cls: "medium", text: "Some warning signs: check very carefully before you click" };
    return { cls: "low", text: "No common warning signs found, but this does not prove the link is safe" };
  }

  // ---------------------------------------------------------------------------
  // Showing the result
  // ---------------------------------------------------------------------------

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function show(raw) {
    const box = document.getElementById("checker-result");
    if (!raw.trim()) {
      box.innerHTML = '<p class="data-caution">Please paste a link first.</p>';
      return;
    }
    const r = check(raw);
    if (!r) {
      box.innerHTML = '<p class="data-caution">This does not look like a web address. Please check it and try again.</p>';
      return;
    }
    const v = verdict(r.signs);
    const httpsNote = r.parsed.url.protocol === "https:" && r.parsed.hasScheme
      ? '<p class="data-note">This link uses HTTPS (the padlock). That only means the connection is encrypted: 77% of phishing links in my data used HTTPS too.</p>'
      : "";
    const list = r.signs.length
      ? "<ul class=\"sign-list\">" + r.signs.map(function (s) {
        return '<li class="sign ' + s.level + '"><span class="sign-level">' + s.level + "</span><strong>" +
          escapeHtml(s.title) + "</strong><br><span>" + escapeHtml(s.detail) + "</span></li>";
      }).join("") + "</ul>"
      : "";

    box.innerHTML =
      '<div class="result-card ' + v.cls + '">' +
        '<p class="result-verdict">' + escapeHtml(v.text) + "</p>" +
        '<p>The real domain of this link is <code class="real-domain">' + escapeHtml(r.domain) + "</code>. " +
        "This is the part that tells you who really owns the site.</p>" +
        list + httpsNote +
      "</div>";
  }

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("checker-form");
    const input = document.getElementById("url-input");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      show(input.value);
    });

    document.querySelectorAll(".chip.example").forEach(function (b) {
      b.addEventListener("click", function () {
        input.value = b.getAttribute("data-url");
        show(input.value);
      });
    });
  });
})();
