// Theme (light/dark), language (English/Malayalam) and shared translations.
// Loads before the page scripts, so t() is available to all of them.

const I18N = {
  en: {
    brand: "Arise With Him",
    home_1: "Arise",
    home_2: "With",
    home_3: "Him.",
    tagline: "Preaching the Risen Christ",
    read_now: "Read Now",
    about: "About",
    bible_map: "Bible-Article Map",
    nav_about: "About",
    nav_articles: "All Articles",
    nav_bible: "Bible",
    feed_title: "All Articles",
    search_label: "Search articles",
    search_placeholder: "Search by title, passage or tag",
    tags_label: "Filter by tag",
    all: "All",
    sort: "Sort",
    sort_newest: "Newest first",
    sort_oldest: "Oldest first",
    sort_title: "Title A to Z",
    count_all: "{n} articles",
    count_some: "{n} of {total} articles",
    no_matches: "No articles match these filters.",
    clear_filters: "Clear filters",
    read_more: "Read More",
    see_map: "See the Bible-Article Map",
    back: "← All articles",
    loading: "Loading…",
    not_found: "That article was not found.",
    text_missing: "The text for this article is not available yet.",
    load_error: "Articles could not be loaded.",
    footer: "© Arise With Him · Aaron Thomas",
    theme_dark: "Dark",
    theme_light: "Light",
    language: "Language",
    bible_title: "Bible-Article Map",
    bible_lede: "How much of the Bible has been preached so far. Coverage is counted by chapter: a chapter counts once, however many articles preach it.",
    stat_overall: "Of the whole Bible",
    stat_chapters_of: "chapters preached of {total}",
    stat_ot: "Old Testament",
    stat_nt: "New Testament",
    filter_bible: "Filter by book, passage or article",
    testament_label: "Testament",
    ot: "Old Testament",
    nt: "New Testament",
    view_label: "View",
    tab_book: "By book",
    tab_article: "By article",
    th_book: "Book",
    th_testament: "Testament",
    th_preached: "Preached",
    th_chapters: "Chapters",
    th_coverage: "Coverage",
    th_date: "Date",
    th_article: "Article",
    th_passages: "Passages",
    th_new: "New chapters",
    th_cumulative: "Bible covered so far",
    old: "Old",
    new: "New",
    no_books: "No books match this filter.",
    no_articles: "No articles match this filter.",
    order_note: "Articles are ordered by date, oldest first, so each row shows the running total.",
    unrecognised: "Not counted, passage not recognised: ",
    about_title: "About",
    about_p1: "[Write a few sentences about who you are and why you preach here.]",
    about_p2: "[Say what readers can expect: sermon-style devotions, Bible expositions, and the Liturgical Calendar.]",
    footer_note: "Sermon text is in the language it was written in.",
  },
  ml: {
    brand: "അറൈസ് വിഥ് ഹിം",
    home_1: "അറൈസ്",
    home_2: "വിഥ്",
    home_3: "ഹിം.",
    tagline: "ഉയിർത്തെഴുന്നേറ്റ ക്രിസ്തുവിനെ പ്രസംഗിക്കുന്നു",
    read_now: "ഇപ്പോൾ വായിക്കൂ",
    about: "ഞങ്ങളെക്കുറിച്ച്",
    bible_map: "ബൈബിൾ-ലേഖന ഭൂപടം",
    nav_about: "ഞങ്ങളെക്കുറിച്ച്",
    nav_articles: "എല്ലാ ലേഖനങ്ങളും",
    nav_bible: "ബൈബിൾ",
    feed_title: "എല്ലാ ലേഖനങ്ങളും",
    search_label: "ലേഖനങ്ങൾ തിരയുക",
    search_placeholder: "തലക്കെട്ട്, വാക്യം അല്ലെങ്കിൽ ടാഗ് കൊണ്ട് തിരയുക",
    tags_label: "ടാഗ് അനുസരിച്ച് ഫിൽറ്റർ ചെയ്യുക",
    all: "എല്ലാം",
    sort: "ക്രമീകരിക്കുക",
    sort_newest: "പുതിയത് ആദ്യം",
    sort_oldest: "പഴയത് ആദ്യം",
    sort_title: "തലക്കെട്ട് A മുതൽ Z വരെ",
    count_all: "{n} ലേഖനങ്ങൾ",
    count_some: "{total} ൽ {n} ലേഖനങ്ങൾ",
    no_matches: "ഈ ഫിൽറ്ററുകളുമായി യോജിക്കുന്ന ലേഖനങ്ങളില്ല.",
    clear_filters: "ഫിൽറ്ററുകൾ നീക്കുക",
    read_more: "കൂടുതൽ വായിക്കുക",
    see_map: "ബൈബിൾ-ലേഖന ഭൂപടം കാണുക",
    back: "← എല്ലാ ലേഖനങ്ങളും",
    loading: "ലോഡ് ചെയ്യുന്നു…",
    not_found: "ആ ലേഖനം കണ്ടെത്തിയില്ല.",
    text_missing: "ഈ ലേഖനത്തിന്റെ വാചകം ഇതുവരെ ലഭ്യമല്ല.",
    load_error: "ലേഖനങ്ങൾ ലോഡ് ചെയ്യാനായില്ല.",
    footer: "© Arise With Him · Aaron Thomas",
    theme_dark: "ഇരുണ്ടത്",
    theme_light: "വെളിച്ചം",
    language: "ഭാഷ",
    bible_title: "ബൈബിൾ-ലേഖന ഭൂപടം",
    bible_lede: "ഇതുവരെ പ്രസംഗിച്ച ബൈബിളിന്റെ അളവ്. ഓരോ അധ്യായവും ഒരു തവണ മാത്രം കണക്കാക്കുന്നു; എത്ര ലേഖനങ്ങളിൽ പ്രസംഗിച്ചാലും.",
    stat_overall: "ബൈബിൾ മുഴുവൻ",
    stat_chapters_of: "{total} അധ്യായങ്ങളിൽ പ്രസംഗിച്ചത്",
    stat_ot: "പഴയ നിയമം",
    stat_nt: "പുതിയ നിയമം",
    filter_bible: "പുസ്തകം, വാക്യം അല്ലെങ്കിൽ ലേഖനം കൊണ്ട് ഫിൽറ്റർ ചെയ്യുക",
    testament_label: "നിയമം",
    ot: "പഴയ നിയമം",
    nt: "പുതിയ നിയമം",
    view_label: "കാഴ്ച",
    tab_book: "പുസ്തകം അനുസരിച്ച്",
    tab_article: "ലേഖനം അനുസരിച്ച്",
    th_book: "പുസ്തകം",
    th_testament: "നിയമം",
    th_preached: "പ്രസംഗിച്ചത്",
    th_chapters: "അധ്യായങ്ങൾ",
    th_coverage: "കവറേജ്",
    th_date: "തീയതി",
    th_article: "ലേഖനം",
    th_passages: "വാക്യങ്ങൾ",
    th_new: "പുതിയ അധ്യായങ്ങൾ",
    th_cumulative: "ഇതുവരെ ഉൾപ്പെട്ട ബൈബിൾ",
    old: "പഴയ",
    new: "പുതിയ",
    no_books: "ഈ ഫിൽറ്ററുമായി യോജിക്കുന്ന പുസ്തകങ്ങളില്ല.",
    no_articles: "ഈ ഫിൽറ്ററുമായി യോജിക്കുന്ന ലേഖനങ്ങളില്ല.",
    order_note: "ലേഖനങ്ങൾ തീയതി അനുസരിച്ച്, പഴയത് ആദ്യം, ക്രമീകരിച്ചിരിക്കുന്നു.",
    unrecognised: "കണക്കാക്കിയില്ല, വാക്യം തിരിച്ചറിഞ്ഞില്ല: ",
    about_title: "ഞങ്ങളെക്കുറിച്ച്",
    about_p1: "[നിങ്ങൾ ആരാണെന്നും എന്തുകൊണ്ട് ഇവിടെ പ്രസംഗിക്കുന്നു എന്നും കുറച്ച് വാക്യങ്ങൾ എഴുതുക.]",
    about_p2: "[വായനക്കാർക്ക് എന്ത് പ്രതീക്ഷിക്കാം എന്ന് പറയുക.]",
    footer_note: "പ്രസംഗ വാചകം എഴുതിയ ഭാഷയിൽ തന്നെയാണ്.",
  },
};

function currentLang() {
  return "en";
}

function currentTheme() {
  return "light";
}

// t("count_some", { n: 3, total: 9 }) -> "9 ൽ 3 ലേഖനങ്ങൾ" in Malayalam
function t(key, vars) {
  const dict = I18N[currentLang()] || {};
  let s = dict[key] != null ? dict[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  if (vars) {
    for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  }
  return s;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el.dataset.i18nAttr.split(";").forEach(pair => {
      const i = pair.indexOf(":");
      if (i < 0) return;
      const attr = pair.slice(0, i).trim();
      const key = pair.slice(i + 1).trim();
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const dark = currentTheme() === "dark";
    themeBtn.textContent = dark ? t("theme_light") : t("theme_dark");
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  document.querySelectorAll("#prefs [data-lang]").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.lang === currentLang() ? "true" : "false");
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  try { localStorage.setItem("awh-theme", currentTheme()); } catch (e) {}
  applyI18n();
}

function setLang(lang) {
  const next = lang === "ml" ? "ml" : "en";
  document.documentElement.lang = next;
  document.documentElement.dir = "ltr";
  try { localStorage.setItem("awh-lang", next); } catch (e) {}
  applyI18n();
  document.dispatchEvent(new CustomEvent("awh:lang", { detail: next }));
}

(function init() {
  // English only, light theme: the language and dark-mode switches were removed.
  document.documentElement.lang = "en";
  document.documentElement.setAttribute("data-theme", "light");
  applyI18n();
})();
