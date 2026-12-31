function setMeta(attr, key, value) {
  let m = document.querySelector(`meta[${attr}="${key}"]`);
  if (!m) {
    m = document.createElement("meta");
    m.setAttribute(attr, key);
    document.head.appendChild(m);
  }
  m.setAttribute("content", value);
}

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

  // Newest first, so "next" means the next older piece to read
  const ordered = articles.slice().sort((x, y) => (x.date < y.date ? 1 : -1));
  const idx = ordered.findIndex(x => x.slug === a.slug);
  const next = ordered[idx + 1] || null;

  document.title = a.title + " · Arise With Him";

  // Search and sharing details, unique to each article
  const pageUrl = "https://arisewithhim.github.io/article.html?slug=" + encodeURIComponent(a.slug);
  setMeta("name", "description", a.excerpt || "");
  setMeta("property", "og:title", a.title + " · Arise With Him");
  setMeta("property", "og:description", a.excerpt || "");
  setMeta("property", "og:url", pageUrl);
  let canon = document.querySelector('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement("link");
    canon.rel = "canonical";
    document.head.appendChild(canon);
  }
  canon.href = pageUrl;

  // Articles marked noindex stay readable but are kept out of search results
  if (a.noindex) {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
  }

  const tags = (a.tags || []).map(x => "#" + x).join(" ");
  const passages = (a.passages || []).join(", ");

  root.innerHTML = `
    <div class="progress" id="progress" aria-hidden="true"></div>
    ${a.image ? `<img class="hero" src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt || "")}" onerror="this.onerror=null;this.classList.add('is-placeholder');this.src='images/logo.png'">` : ""}
    <h1>${escapeHtml(a.title)}</h1>
    <p class="meta">${escapeHtml(formatDate(a.date))}${passages ? " · " + escapeHtml(passages) : ""}${tags ? " · " + escapeHtml(tags) : ""}<span id="readtime"></span></p>
    ${a.instagram ? `
    <section class="carousel" aria-label="Carousel on Instagram">
      <p class="carousel-label">Swipe through the carousel on Instagram</p>
      <blockquote class="instagram-media" data-instgrm-permalink="${escapeHtml(a.instagram)}" data-instgrm-version="14"></blockquote>
      <a class="carousel-open" href="${escapeHtml(a.instagram)}" target="_blank" rel="noopener">Open the carousel on Instagram &rarr;</a>
    </section>` : ""}
    <div class="body" id="body">${escapeHtml(t("loading"))}</div>
    ${next ? `
    <aside class="next" aria-label="Next reading">
      <p class="next-label">Next reading</p>
      <a class="next-link" href="article.html?slug=${encodeURIComponent(next.slug)}">
        <span class="next-title">${escapeHtml(next.title)}</span>
        <span class="next-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </aside>` : ""}
    <a class="back" href="articles.html" data-i18n="back">${escapeHtml(t("back"))}</a>`;

  // Load the article text (HTML from content/)
  try {
    const res = await fetch("content/" + encodeURIComponent(a.slug) + ".html", { cache: "no-cache" });
    if (!res.ok) throw new Error("missing");
    const html = await res.text();
    const body = document.getElementById("body");
    body.innerHTML = html;

    // Reading time at about 220 words a minute
    const words = (body.textContent || "").trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 220));
    document.getElementById("readtime").textContent = ` · ${mins} min read`;
  } catch (e) {
    document.getElementById("body").innerHTML = `<p>${escapeHtml(t("text_missing"))}</p>`;
  }

  // Instagram's embed script turns the blockquote into the live carousel
  if (a.instagram) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    document.body.appendChild(s);
  }

  // Thin progress line at the top of the page
  const bar = document.getElementById("progress");
  function updateProgress() {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();
