(async function () {
  const grid = document.getElementById("grid");
  const input = document.getElementById("q");
  const count = document.getElementById("count");
  const tagBox = document.getElementById("tag-chips");
  const sortSel = document.getElementById("sort");
  if (!grid || !input) return;

  let articles = [];
  try {
    articles = await loadArticles();
  } catch (e) {
    grid.innerHTML = `<p class="empty">${escapeHtml(t("load_error"))}</p>`;
    return;
  }

  // Read initial state from the URL: ?q=, ?tag=, ?sort=
  const params = new URLSearchParams(location.search);
  let tag = params.get("tag") || "ALL";
  let sort = params.get("sort") || "newest";
  if (params.get("q")) input.value = params.get("q");
  if (sortSel) sortSel.value = sort;

  // Tags, most used first
  const tagCounts = {};
  articles.forEach(a => (a.tags || []).forEach(x => { tagCounts[x] = (tagCounts[x] || 0) + 1; }));
  const tagList = Object.keys(tagCounts).sort((x, y) => tagCounts[y] - tagCounts[x] || x.localeCompare(y));

  function haystack(a) {
    return [a.title, a.excerpt, (a.tags || []).join(" "), (a.passages || []).join(" "), a.date]
      .join(" ")
      .toLowerCase();
  }

  function sorted(list) {
    const copy = list.slice();
    if (sort === "oldest") copy.sort((a, b) => (a.date > b.date ? 1 : -1));
    else if (sort === "title") copy.sort((a, b) => a.title.localeCompare(b.title));
    else copy.sort((a, b) => (a.date < b.date ? 1 : -1));
    return copy;
  }

  function buildTags() {
    if (!tagBox) return;
    tagBox.innerHTML = [`<button class="chip" type="button" data-tag="ALL">${escapeHtml(t("all"))}</button>`]
      .concat(tagList.map(x =>
        `<button class="chip" type="button" data-tag="${escapeHtml(x)}">#${escapeHtml(x)} <span class="chip-count">${tagCounts[x]}</span></button>`
      ))
      .join("");
  }

  function card(a) {
    const tags = (a.tags || []).map(x => "#" + x).join(" ");
    return `
      <article class="card">
        <img src="${escapeHtml(a.image)}" alt="" loading="lazy" onerror="this.removeAttribute('src')">
        <p class="meta">${escapeHtml(formatDate(a.date))}</p>
        <h2>${escapeHtml(a.title)}</h2>
        <p class="tags">${escapeHtml(tags)}</p>
        <a class="btn" href="article.html?slug=${encodeURIComponent(a.slug)}">${escapeHtml(t("read_more"))}</a>
      </article>`;
  }

  function render() {
    const q = input.value.trim().toLowerCase();
    let items = articles.filter(a => {
      const tagOK = tag === "ALL" || (a.tags || []).includes(tag);
      const qOK = !q || haystack(a).includes(q);
      return tagOK && qOK;
    });
    items = sorted(items);

    const filtered = tag !== "ALL" || q;
    count.textContent = filtered
      ? t("count_some", { n: items.length, total: articles.length })
      : t("count_all", { n: articles.length });

    grid.innerHTML = items.length
      ? items.map(card).join("")
      : `<p class="empty">${escapeHtml(t("no_matches"))} <button class="link-btn" type="button" id="reset">${escapeHtml(t("clear_filters"))}</button></p>`;

    buildTags();
    if (tagBox) {
      tagBox.querySelectorAll(".chip").forEach(b =>
        b.setAttribute("aria-pressed", b.dataset.tag === tag ? "true" : "false"));
    }

    // Keep the state in the URL so a filtered view can be shared
    const url = new URL(location.href);
    q ? url.searchParams.set("q", input.value.trim()) : url.searchParams.delete("q");
    tag !== "ALL" ? url.searchParams.set("tag", tag) : url.searchParams.delete("tag");
    sort !== "newest" ? url.searchParams.set("sort", sort) : url.searchParams.delete("sort");
    history.replaceState(null, "", url);

    const reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", resetAll);

    revealCards();
  }

  function resetAll() {
    input.value = "";
    tag = "ALL";
    sort = "newest";
    if (sortSel) sortSel.value = sort;
    render();
  }

  input.addEventListener("input", render);
  if (tagBox) tagBox.addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    tag = btn.dataset.tag;
    render();
  });
  if (sortSel) sortSel.addEventListener("change", () => {
    sort = sortSel.value;
    render();
  });
  document.addEventListener("awh:lang", render);

  // On the home page, reveal each card as it scrolls into view
  const onHome = document.body.classList.contains("home");
  function revealCards() {
    if (!onHome || !("IntersectionObserver" in window)) {
      grid.querySelectorAll(".card").forEach(c => c.classList.add("in"));
      return;
    }
    if (!revealCards.io) {
      revealCards.io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealCards.io.unobserve(e.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    }
    grid.querySelectorAll(".card:not(.in)").forEach(c => revealCards.io.observe(c));
  }

  render();
})();
