(async function () {
  const $ = id => document.getElementById(id);
  const TOTAL = BOOKS.reduce((s, b) => s + b[2], 0);
  const TOTAL_OT = BOOKS.filter(b => b[1] === "OT").reduce((s, b) => s + b[2], 0);
  const TOTAL_NT = TOTAL - TOTAL_OT;

  let articles = [];
  try {
    articles = await loadArticles();
  } catch (e) {
    $("book-rows").innerHTML = `<tr><td colspan="5">${escapeHtml(t("load_error"))}</td></tr>`;
    return;
  }

  // Chronological pass: which chapters are covered, and how many each article adds
  const chron = articles.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
  const covered = new Set();
  const unrecognised = [];
  const rows = [];

  for (const a of chron) {
    let added = 0;
    for (const raw of a.passages || []) {
      const p = parsePassage(raw);
      if (!p) { unrecognised.push(`${a.title}: "${raw}"`); continue; }
      const key = p.book + "|" + p.chapter;
      if (!covered.has(key)) { covered.add(key); added++; }
    }
    rows.push({ a, passages: a.passages || [], added, total: covered.size });
  }

  // Per-book totals, in canonical order
  const bookRows = BOOKS.map(([name, testament, n]) => {
    let c = 0;
    for (let i = 1; i <= n; i++) if (covered.has(name + "|" + i)) c++;
    return { name, testament, n, c, pct: (c / n) * 100 };
  });

  const coveredTotal = covered.size;
  const coveredOT = bookRows.filter(b => b.testament === "OT").reduce((s, b) => s + b.c, 0);
  const coveredNT = bookRows.filter(b => b.testament === "NT").reduce((s, b) => s + b.c, 0);
  const pct = (x, total) => (total ? ((x / total) * 100).toFixed(1) : "0.0") + "%";

  let testament = "ALL";
  let view = "book";
  let query = "";

  function numberFormat(n) {
    return n.toLocaleString(currentLang() === "ml" ? "ml-IN" : "en-GB");
  }

  function bar(p) {
    const w = Math.min(100, p).toFixed(1);
    return `<div class="bar-cell"><div class="bar" aria-hidden="true"><span style="width:${w}%"></span></div><span class="pct">${p.toFixed(1)}%</span></div>`;
  }

  function renderStats() {
    $("s-overall").textContent = pct(coveredTotal, TOTAL);
    $("s-chapters").textContent = coveredTotal;
    $("s-chapters-label").textContent = t("stat_chapters_of", { total: numberFormat(TOTAL) });
    $("s-ot").textContent = pct(coveredOT, TOTAL_OT);
    $("s-nt").textContent = pct(coveredNT, TOTAL_NT);
  }

  function renderBooks() {
    const q = query.toLowerCase();
    const list = bookRows.filter(b =>
      (testament === "ALL" || b.testament === testament) &&
      (!q || b.name.toLowerCase().includes(q))
    );
    $("book-rows").innerHTML = list.length
      ? list.map(b => `
        <tr class="${b.c === 0 ? "unpreached" : ""}">
          <td>${escapeHtml(b.name)}</td>
          <td>${escapeHtml(t(b.testament === "OT" ? "old" : "new"))}</td>
          <td class="num">${numberFormat(b.c)}</td>
          <td class="num">${numberFormat(b.n)}</td>
          <td>${bar(b.pct)}</td>
        </tr>`).join("")
      : `<tr><td colspan="5">${escapeHtml(t("no_books"))}</td></tr>`;
  }

  function renderArticles() {
    const q = query.toLowerCase();
    const list = rows.filter(r => {
      const tOK = testament === "ALL" ||
        r.passages.some(raw => {
          const p = parsePassage(raw);
          return p && p.testament === testament;
        });
      const text = [r.a.title, r.passages.join(" "), r.a.date].join(" ").toLowerCase();
      return tOK && (!q || text.includes(q));
    });
    $("article-rows").innerHTML = list.length
      ? list.map(r => `
        <tr>
          <td>${escapeHtml(formatDate(r.a.date))}</td>
          <td><a href="article.html?slug=${encodeURIComponent(r.a.slug)}">${escapeHtml(r.a.title)}</a></td>
          <td>${escapeHtml(r.passages.join(", "))}</td>
          <td class="num">+${r.added}</td>
          <td>${bar((r.total / TOTAL) * 100)}</td>
        </tr>`).join("")
      : `<tr><td colspan="5">${escapeHtml(t("no_articles"))}</td></tr>`;
  }

  function render() {
    renderStats();
    renderBooks();
    renderArticles();
    $("unrecognised").textContent = unrecognised.length
      ? t("unrecognised") + unrecognised.join("; ")
      : "";
    document.querySelectorAll(".chip").forEach(b =>
      b.setAttribute("aria-pressed", b.dataset.t === testament ? "true" : "false"));
    document.querySelectorAll(".tab").forEach(tab =>
      tab.setAttribute("aria-selected", tab.dataset.view === view ? "true" : "false"));
    $("view-book").hidden = view !== "book";
    $("view-article").hidden = view !== "article";
  }

  $("q").addEventListener("input", e => { query = e.target.value.trim(); render(); });

  document.querySelectorAll(".chip").forEach(btn => btn.addEventListener("click", () => {
    testament = btn.dataset.t;
    render();
  }));

  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
    view = tab.dataset.view;
    render();
  }));

  document.addEventListener("awh:lang", render);
  render();
})();
