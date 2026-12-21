(async function () {
  const root = document.getElementById("article");
  const slug = new URLSearchParams(location.search).get("slug");

  let articles = [];
  try {
    articles = await loadArticles();
  } catch (e) {
    root.innerHTML = `<p>${escapeHtml(t("load_error"))}</p>`;
    return;
  }

  const a = articles.find(x => x.slug === slug);
  if (!a) {
    root.innerHTML = `<p>${escapeHtml(t("not_found"))} <a href="articles.html" data-i18n="back">${escapeHtml(t("back"))}</a></p>`;
    return;
  }

  document.title = a.title + " · Arise With Him";
  const tags = (a.tags || []).map(x => "#" + x).join(" ");
  const passages = (a.passages || []).join(", ");

  root.innerHTML = `
    <img class="hero" src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt || "")}"
         onerror="this.removeAttribute('src')">
    <h1>${escapeHtml(a.title)}</h1>
    <p class="meta">${escapeHtml(formatDate(a.date))}${passages ? " · " + escapeHtml(passages) : ""}${tags ? " · " + escapeHtml(tags) : ""}</p>
    <div class="body" id="body">${escapeHtml(t("loading"))}</div>
    <a class="back" href="articles.html" data-i18n="back">${escapeHtml(t("back"))}</a>`;

  // The article text is HTML from content/, in the language it was written in
  try {
    const res = await fetch("content/" + encodeURIComponent(a.slug) + ".html", { cache: "no-cache" });
    if (!res.ok) throw new Error("missing");
    const html = await res.text();
    document.getElementById("body").innerHTML = html;
  } catch (e) {
    document.getElementById("body").innerHTML = `<p>${escapeHtml(t("text_missing"))}</p>`;
  }
})();
