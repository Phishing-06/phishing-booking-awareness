/* ==========================================================================
   charts.js
   I use this file to turn my analysis results into charts, tables and
   headline numbers. The results come from data/results/website_data.js,
   which my Python notebook (05_export_for_website.ipynb) creates. This means
   every number on the website comes straight from my analysis, and I never
   type numbers in by hand.
   I only draw the parts that exist on the current page, so the same file
   works on the Home, Data & Findings, Scam Examples and URL Analysis pages.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.WEBSITE_DATA;

  // I give each group one fixed colour and use it on every chart, so a colour
  // always means the same group. I checked these three colours with a
  // colour-blindness checker so they can be told apart.
  const GROUPS = ["Legitimate", "All phishing", "Booking phishing"];
  const COLOURS = {
    "Legitimate": "#257de0",
    "All phishing": "#f47230",
    "Booking phishing": "#00b894",
  };
  const TEXT = "#222222";
  const MUTED = "#5b6270";
  const GRID = "#ebe9e2";

  // If the results file did not load, I show a clear message instead of empty boxes.
  if (!DATA) {
    document.querySelectorAll(".stat-grid, .chart-box, .table-wrap[id]").forEach(function (el) {
      el.innerHTML = '<p class="data-caution">The results file could not be loaded. Check that data/results/website_data.js exists.</p>';
    });
    return;
  }

  const S = DATA.summary;

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------

  // I format numbers the British way, for example 805661 becomes 805,661.
  function num(value, decimals) {
    if (value === null || value === undefined) return "–";
    return Number(value).toLocaleString("en-GB", {
      minimumFractionDigits: decimals || 0,
      maximumFractionDigits: decimals || 0,
    });
  }

  // I build an HTML table from a list of column headings and a list of rows.
  function tableHtml(headings, rows) {
    const head = "<thead><tr>" + headings.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead>";
    const body = "<tbody>" + rows.map(function (r) {
      return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody>";
    return "<table>" + head + body + "</table>";
  }

  // I put a table inside a "Show the numbers" box under a chart. This gives
  // screen-reader users and anyone who prefers numbers the same information.
  function addTableToggle(name, headings, rows) {
    const holder = document.querySelector('.table-toggle[data-table="' + name + '"]');
    if (!holder) return;
    holder.innerHTML = "<details><summary>Show the numbers as a table</summary><div class=\"table-wrap\">" +
      tableHtml(headings, rows) + "</div></details>";
  }

  function fillTable(id, headings, rows) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = tableHtml(headings, rows);
  }

  // I build the grey number tiles used on the Home and Data pages.
  function fillStats(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = items.map(function (item) {
      return '<div class="stat"><span class="stat-value">' + item.value + '</span>' +
        '<span class="stat-label">' + item.label + "</span></div>";
    }).join("");
  }

  // ---------------------------------------------------------------------------
  // Headline numbers (Home page and Data page)
  // ---------------------------------------------------------------------------

  const legit = S["Legitimate"];
  const phish = S["All phishing"];
  const booking = S["Booking phishing"];
  const lengthRatio = phish["Average URL length (characters)"] / legit["Average URL length (characters)"];

  const headline = [
    { value: num(lengthRatio, 1) + "×", label: "Phishing URLs are this many times longer than legitimate URLs on average" },
    { value: num(phish["% using HTTPS (where scheme shown)"], 0) + "%", label: "of phishing URLs use HTTPS, so the padlock does not prove a site is safe" },
    { value: num(booking["% with a hyphen in the domain"], 0) + "%", label: "of booking phishing domains contain a hyphen, for example reservation-2024airbnb" },
    { value: num(booking["Number of URLs"]), label: "phishing URLs copy a booking brand, mostly Booking.com and Airbnb" },
  ];
  fillStats("home-stats", headline);
  fillStats("key-stats", headline);

  const total = legit["Number of URLs"] + phish["Number of URLs"];
  document.querySelectorAll('[data-stat="total_clean"]').forEach(function (el) {
    el.textContent = num(total);
  });

  const note = document.getElementById("data-note");
  if (note) {
    note.textContent = num(total) + " cleaned URLs: " + num(legit["Number of URLs"]) + " legitimate and " +
      num(phish["Number of URLs"]) + " phishing. " + DATA.note;
  }

  // ---------------------------------------------------------------------------
  // Tables that do not need a chart
  // ---------------------------------------------------------------------------

  // URL Analysis page: how often each warning sign appears in each group.
  const signRows = [
    ["Average URL length (characters)", "Average URL length (characters)", 1, ""],
    ["Average domain length (characters)", "Average domain (host) length", 1, ""],
    ["Hyphen in the domain", "% with a hyphen in the domain", 1, "%"],
    ["Digits in the domain", "% with digits in the domain", 1, "%"],
    ["At least one suspicious keyword*", "% with at least one suspicious keyword", 1, "%"],
    ["Uses HTTPS (the padlock)", "% using HTTPS (where scheme shown)", 1, "%"],
    ["Uses an IP address instead of a name", "% using an IP address", 1, "%"],
    ["Contains an @ symbol", "% with an @ symbol", 1, "%"],
    ["Average number of subdomains", "Average number of subdomains", 2, ""],
  ];
  fillTable("signs-table", ["Warning sign"].concat(GROUPS), signRows.map(function (r) {
    return [r[0]].concat(GROUPS.map(function (g) { return num(S[g][r[1]], r[2]) + r[3]; }));
  }));
  const signsEl = document.getElementById("signs-table");
  if (signsEl) {
    signsEl.insertAdjacentHTML("beforeend",
      '<p class="data-note">* For booking phishing, this figure is higher than it should be, because the word "booking" was also used to find this group.</p>');
  }

  // Data page: comparison with Vrbančič et al. (2020).
  if (DATA.comparison) {
    const cols = Object.keys(DATA.comparison);
    const measures = Object.keys(DATA.comparison[cols[0]]);
    fillTable("compare-table", ["Measure"].concat(cols), measures.map(function (m) {
      return [m].concat(cols.map(function (c) { return num(DATA.comparison[c][m], 1); }));
    }));
  }

  // Data page: the cleaning log.
  fillTable("cleaning-table", ["Step", "Reason", "Phishing", "Legitimate", "Total"],
    DATA.cleaning_log.map(function (r) {
      return [r.step, r.reason, num(r.phishing_rows), num(r.legitimate_rows), num(r.total_rows)];
    }));

  // Scam Examples page: real, defanged phishing links.
  fillTable("examples-table", ["Brand copied", "Defanged link (cannot be clicked)"],
    DATA.examples.map(function (e) {
      const safe = String(e.safe_to_show).replace(/</g, "&lt;");
      return [e.brand, "<code>" + safe + "</code>"];
    }));

  // ---------------------------------------------------------------------------
  // Charts (Data & Findings page only)
  // ---------------------------------------------------------------------------

  if (typeof Chart === "undefined" || !document.getElementById("chart-brands")) return;

  Chart.defaults.font.family = '"Inter", "Segoe UI", Roboto, Arial, sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = MUTED;

  // Chart.js does not print the value on each bar by itself, so I wrote this
  // small plugin. It writes each value just past the end of its bar.
  const valueLabels = {
    id: "valueLabels",
    afterDatasetsDraw: function (chart, args, opts) {
      const ctx = chart.ctx;
      const horizontal = chart.options.indexAxis === "y";
      ctx.save();
      ctx.font = "600 11px " + Chart.defaults.font.family;
      ctx.fillStyle = TEXT;
      chart.data.datasets.forEach(function (ds, i) {
        const meta = chart.getDatasetMeta(i);
        if (meta.hidden) return;
        meta.data.forEach(function (bar, j) {
          const v = ds.data[j];
          if (v === null || v === undefined) return;
          const text = num(v, opts.decimals || 0) + (opts.suffix || "");
          if (horizontal) {
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(text, bar.x + 6, bar.y);
          } else {
            ctx.textAlign = "center";
            ctx.textBaseline = "bottom";
            ctx.fillText(text, bar.x, bar.y - 4);
          }
        });
      });
      ctx.restore();
    },
  };

  // I share these settings across every chart: thin bars with rounded ends,
  // a light grid, a tooltip on hover, and room for the value labels.
  function baseOptions(opts) {
    const horizontal = opts.horizontal;
    const valueAxis = {
      beginAtZero: true,
      grid: { color: GRID },
      border: { display: false },
      ticks: { callback: function (v) { return num(v) + (opts.suffix || ""); } },
    };
    if (opts.max) valueAxis.max = opts.max;
    const catAxis = { grid: { display: false }, border: { color: GRID }, ticks: { color: TEXT, padding: 6 } };
    return {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: horizontal ? "y" : "x",
      layout: { padding: horizontal ? { left: 8, right: 48 } : { left: 8, top: 22 } },
      scales: horizontal ? { x: valueAxis, y: catAxis } : { x: catAxis, y: valueAxis },
      plugins: {
        legend: { display: !!opts.legend, position: "top", align: "start",
          labels: { boxWidth: 12, boxHeight: 12, color: TEXT } },
        tooltip: {
          callbacks: {
            label: function (c) {
              return " " + (c.dataset.label || c.label) + ": " + num(c.raw, opts.decimals || 0) + (opts.suffix || "");
            },
          },
        },
        valueLabels: { suffix: opts.suffix, decimals: opts.decimals },
      },
    };
  }

  function bars(colour) {
    return { backgroundColor: colour, borderRadius: 4, borderSkipped: "start", maxBarThickness: 34, categoryPercentage: 0.7, barPercentage: 0.9 };
  }

  function groupDatasets(values) {
    return GROUPS.map(function (g) {
      return Object.assign({ label: g, data: values(g) }, bars(COLOURS[g]));
    });
  }

  // --- Figure 7: trend over time (published APWG figures) ---
  // My own URL lists have no dates, so I use the quarterly totals published by
  // the APWG (data/external/apwg_quarterly_phishing.js). I use the site's navy
  // colour, because this line is not one of my three groups.
  const trend = window.APWG_TRENDS;
  const trendCanvas = document.getElementById("chart-trend");
  if (trend && trendCanvas) {
    const values = trend.map(function (t) { return t.attacks; });
    const peak = values.indexOf(Math.max.apply(null, values));
    const low = values.indexOf(Math.min.apply(null, values));
    const last = values.length - 1;
    // I only label three points (the peak, the lowest and the latest), so the chart stays easy to read.
    const labelled = [peak, low, last];
    const trendLabels = {
      id: "trendLabels",
      afterDatasetsDraw: function (chart) {
        const ctx = chart.ctx;
        const points = chart.getDatasetMeta(0).data;
        ctx.save();
        ctx.font = "600 11px " + Chart.defaults.font.family;
        ctx.fillStyle = TEXT;
        labelled.forEach(function (i) {
          const pt = points[i];
          ctx.textAlign = i === last ? "right" : i === 0 ? "left" : "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(num(values[i] / 1e6, 2) + "m", pt.x, pt.y - 10);
        });
        ctx.restore();
      },
    };
    const NAVY = "#1b2a41";
    new Chart(trendCanvas, {
      type: "line",
      data: {
        labels: trend.map(function (t) { return t.quarter; }),
        datasets: [{
          label: "Phishing attacks",
          data: values,
          borderColor: NAVY,
          backgroundColor: NAVY,
          borderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBorderColor: "#ffffff",
          pointBorderWidth: 2,
          tension: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { left: 8, right: 8, top: 26 } },
        interaction: { mode: "index", intersect: false },
        scales: {
          x: { grid: { display: false }, border: { color: GRID }, ticks: { color: TEXT, maxRotation: 0, autoSkip: true } },
          y: {
            beginAtZero: true,
            grid: { color: GRID },
            border: { display: false },
            ticks: { callback: function (v) { return num(v / 1e6, 1) + "m"; } },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function (c) { return " " + num(c.raw) + " phishing attacks"; } } },
        },
      },
      plugins: [trendLabels],
    });
    addTableToggle("trend", ["Quarter", "Phishing attacks", "Source"], trend.map(function (t) {
      return [t.quarter, num(t.attacks), '<a href="' + t.url + '">' + t.source + "</a>"];
    }));
  }

  // --- Figure 1: booking brands ---
  const brands = DATA.booking_brands.phishing;
  const brandNames = Object.keys(brands).sort(function (a, b) { return brands[b] - brands[a]; });
  new Chart(document.getElementById("chart-brands"), {
    type: "bar",
    data: { labels: brandNames, datasets: [Object.assign({ label: "Phishing URLs", data: brandNames.map(function (b) { return brands[b]; }) }, bars(COLOURS["Booking phishing"]))] },
    options: baseOptions({ horizontal: true }),
    plugins: [valueLabels],
  });
  addTableToggle("brands", ["Brand", "Phishing URLs", "Share of booking phishing"], brandNames.map(function (b) {
    return [b, num(brands[b]), num(100 * brands[b] / booking["Number of URLs"], 1) + "%"];
  }));

  // --- Figure 2: length ---
  const lengthKeys = [["Full URL", "Average URL length (characters)"], ["Domain only", "Average domain (host) length"]];
  new Chart(document.getElementById("chart-length"), {
    type: "bar",
    data: { labels: lengthKeys.map(function (k) { return k[0]; }), datasets: groupDatasets(function (g) { return lengthKeys.map(function (k) { return S[g][k[1]]; }); }) },
    options: baseOptions({ legend: true, decimals: 1 }),
    plugins: [valueLabels],
  });
  addTableToggle("length", ["Average length (characters)"].concat(GROUPS), lengthKeys.map(function (k) {
    return [k[0]].concat(GROUPS.map(function (g) { return num(S[g][k[1]], 1); }));
  }));

  // --- Figure 3: HTTPS ---
  const https = DATA.https;
  new Chart(document.getElementById("chart-https"), {
    type: "bar",
    data: { labels: GROUPS, datasets: [Object.assign({ label: "Uses HTTPS", data: GROUPS.map(function (g) { return https[g]["HTTPS (%)"]; }) },
      bars(GROUPS.map(function (g) { return COLOURS[g]; })))] },
    options: baseOptions({ suffix: "%", decimals: 1, max: 100 }),
    plugins: [valueLabels],
  });
  addTableToggle("https", ["Group", "Uses HTTPS", "HTTP only", "URLs checked"], GROUPS.map(function (g) {
    return [g, num(https[g]["HTTPS (%)"], 1) + "%", num(https[g]["HTTP only (%)"], 1) + "%", num(https[g]["URLs with scheme shown"])];
  }));

  // --- Figure 4: keywords ---
  // I leave out "booking", because that word was used to find the booking group.
  const kw = DATA.keywords;
  const kwGroups = ["All phishing", "Booking phishing"];
  const words = Object.keys(kw["All phishing"])
    .filter(function (w) { return w !== "booking"; })
    .sort(function (a, b) {
      return Math.max(kw["All phishing"][b], kw["Booking phishing"][b]) - Math.max(kw["All phishing"][a], kw["Booking phishing"][a]);
    })
    .slice(0, 10);
  new Chart(document.getElementById("chart-keywords"), {
    type: "bar",
    data: { labels: words, datasets: kwGroups.map(function (g) {
      return Object.assign({ label: g, data: words.map(function (w) { return kw[g][w]; }) }, bars(COLOURS[g]));
    }) },
    options: baseOptions({ horizontal: true, legend: true, suffix: "%", decimals: 1 }),
    plugins: [valueLabels],
  });
  addTableToggle("keywords", ["Keyword"].concat(GROUPS), Object.keys(kw["All phishing"]).map(function (w) {
    return [w].concat(GROUPS.map(function (g) { return num(kw[g][w], 2) + "%"; }));
  }));

  // --- Figure 5: domain endings (with buttons to choose the group) ---
  const tlds = DATA.top_tlds;
  function topTlds(group) {
    return Object.keys(tlds[group])
      .filter(function (t) { return tlds[group][t] !== null; })
      .sort(function (a, b) { return tlds[group][b] - tlds[group][a]; })
      .slice(0, 10);
  }
  let tldGroup = "All phishing";
  const tldChart = new Chart(document.getElementById("chart-tlds"), {
    type: "bar",
    data: { labels: [], datasets: [Object.assign({ label: "Share of URLs", data: [] }, bars(COLOURS[tldGroup]))] },
    options: baseOptions({ horizontal: true, suffix: "%", decimals: 1 }),
    plugins: [valueLabels],
  });
  function showTlds(group) {
    const names = topTlds(group);
    tldChart.data.labels = names.map(function (t) { return "." + t; });
    tldChart.data.datasets[0].data = names.map(function (t) { return tlds[group][t]; });
    tldChart.data.datasets[0].backgroundColor = COLOURS[group];
    tldChart.data.datasets[0].label = group;
    tldChart.update();
    document.querySelectorAll(".chip[data-group]").forEach(function (b) {
      const on = b.getAttribute("data-group") === group;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
  }
  document.querySelectorAll(".chip[data-group]").forEach(function (b) {
    b.addEventListener("click", function () { showTlds(b.getAttribute("data-group")); });
  });
  showTlds(tldGroup);
  addTableToggle("tlds", ["Rank"].concat(GROUPS), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) {
    return [i + 1].concat(GROUPS.map(function (g) {
      const t = topTlds(g)[i];
      return t ? "." + t + " (" + num(tlds[g][t], 1) + "%)" : "–";
    }));
  }));

  // --- Figure 6: other warning signs ---
  const signKeys = [
    ["Hyphen in domain", "% with a hyphen in the domain"],
    ["Digits in domain", "% with digits in the domain"],
    ["IP address", "% using an IP address"],
    ["@ symbol", "% with an @ symbol"],
  ];
  new Chart(document.getElementById("chart-signs"), {
    type: "bar",
    data: { labels: signKeys.map(function (k) { return k[0]; }), datasets: groupDatasets(function (g) { return signKeys.map(function (k) { return S[g][k[1]]; }); }) },
    options: baseOptions({ legend: true, suffix: "%", decimals: 1 }),
    plugins: [valueLabels],
  });
  addTableToggle("signs", ["Warning sign"].concat(GROUPS), signKeys.map(function (k) {
    return [k[0]].concat(GROUPS.map(function (g) { return num(S[g][k[1]], 1) + "%"; }));
  }));
})();
