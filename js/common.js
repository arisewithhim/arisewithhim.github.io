// Shared helpers. No build step, no framework: works on GitHub Pages as-is.

// The 66 books of the Protestant canon, with testament and number of chapters.
// Chapters are the unit used for coverage (1,189 in total).
const BOOKS = [
  ["Genesis", "OT", 50], ["Exodus", "OT", 40], ["Leviticus", "OT", 27], ["Numbers", "OT", 36],
  ["Deuteronomy", "OT", 34], ["Joshua", "OT", 24], ["Judges", "OT", 21], ["Ruth", "OT", 4],
  ["1 Samuel", "OT", 31], ["2 Samuel", "OT", 24], ["1 Kings", "OT", 22], ["2 Kings", "OT", 25],
  ["1 Chronicles", "OT", 29], ["2 Chronicles", "OT", 36], ["Ezra", "OT", 10], ["Nehemiah", "OT", 13],
  ["Esther", "OT", 10], ["Job", "OT", 42], ["Psalms", "OT", 150], ["Proverbs", "OT", 31],
  ["Ecclesiastes", "OT", 12], ["Song of Songs", "OT", 8], ["Isaiah", "OT", 66], ["Jeremiah", "OT", 52],
  ["Lamentations", "OT", 5], ["Ezekiel", "OT", 48], ["Daniel", "OT", 12], ["Hosea", "OT", 14],
  ["Joel", "OT", 3], ["Amos", "OT", 9], ["Obadiah", "OT", 1], ["Jonah", "OT", 4],
  ["Micah", "OT", 7], ["Nahum", "OT", 3], ["Habakkuk", "OT", 3], ["Zephaniah", "OT", 3],
  ["Haggai", "OT", 2], ["Zechariah", "OT", 14], ["Malachi", "OT", 4],
  ["Matthew", "NT", 28], ["Mark", "NT", 16], ["Luke", "NT", 24], ["John", "NT", 21],
  ["Acts", "NT", 28], ["Romans", "NT", 16], ["1 Corinthians", "NT", 16], ["2 Corinthians", "NT", 13],
  ["Galatians", "NT", 6], ["Ephesians", "NT", 6], ["Philippians", "NT", 4], ["Colossians", "NT", 4],
  ["1 Thessalonians", "NT", 5], ["2 Thessalonians", "NT", 3], ["1 Timothy", "NT", 6], ["2 Timothy", "NT", 4],
  ["Titus", "NT", 3], ["Philemon", "NT", 1], ["Hebrews", "NT", 13], ["James", "NT", 5],
  ["1 Peter", "NT", 5], ["2 Peter", "NT", 3], ["1 John", "NT", 5], ["2 John", "NT", 1],
  ["3 John", "NT", 1], ["Jude", "NT", 1], ["Revelation", "NT", 22]
];

const BOOK_BY_LOWER = Object.fromEntries(BOOKS.map(b => [b[0].toLowerCase(), b]));
BOOK_BY_LOWER["psalm"] = BOOK_BY_LOWER["psalms"];
BOOK_BY_LOWER["revelations"] = BOOK_BY_LOWER["revelation"];

// Parses "John 14" or "1 John 2" into { book, chapter, testament, total }.
// Returns null if the book or chapter is not recognised.
function parsePassage(raw) {
  const m = String(raw || "").trim().match(/^(.+?)\s+(\d+)/);
  if (!m) return null;
  const book = BOOK_BY_LOWER[m[1].trim().toLowerCase()];
  const chapter = Number(m[2]);
  if (!book || chapter < 1 || chapter > book[2]) return null;
  return { book: book[0], chapter, testament: book[1], total: book[2] };
}

// Loads the article list from data/articles.json. Works on GitHub Pages.
// (When previewing locally, run a small server such as `python3 -m http.server`,
// because browsers block fetch() from file:// pages.)
async function loadArticles() {
  const res = await fetch("data/articles.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("Could not load data/articles.json");
  const data = await res.json();
  return data.articles.slice();
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  const locale = currentLang() === "ml" ? "ml-IN" : "en-GB";
  return d.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
}
