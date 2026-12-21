# Arise With Him: site

A static site with no build step. It runs on GitHub Pages as it is.

## Deploy to GitHub Pages

1. Create a repository. For your main address, name it `arisewithhim.github.io`. Any other name works too, and the site will then be at `arisewithhim.github.io/<repo-name>/`.
2. Upload everything in this folder to the repository root, or push it with git.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. Wait a minute, then open the Pages address that GitHub shows.

The `.nojekyll` file tells GitHub to serve the files exactly as written.

## Preview on your computer

Browsers block the article list from loading straight from a file, so run a small local server from this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add an article

1. Add the picture to `images/` (for example `images/my-article.jpg`).
2. Add an entry to `data/articles.json`, with a unique `slug`, the `date` as `YYYY-MM-DD`, the `image` path, `tags`, and `passages`.
3. Write the text in `content/<slug>.md`, in Markdown.
4. Set `"featured": true` on up to five articles to show them in the home-page carousel.

## Bible coverage

Each article lists the chapters it preaches, one passage per chapter, in the form `Book Chapter`, for example `"Romans 8"` or `"1 John 2"`. The Bible-Article Map counts chapters, not verses:

- A chapter counts once, even if several articles preach it.
- Percentages are shown for the whole Bible, the Old Testament, the New Testament, and each book.
- A passage that is not recognised is listed under the table so you can correct it.

## Files

| Path | Purpose |
|---|---|
| `index.html` | Home page with the logo, buttons and featured carousel |
| `articles.html` | All articles, with search |
| `article.html` | One article: picture on top, text below |
| `bible.html` | Bible-Article Map, by book and by article |
| `about.html` | About page |
| `data/articles.json` | Article list, the single source for all pages |
| `content/*.md` | Article text |
| `images/` | Pictures and the logo (`images/logo.svg`) |
| `css/style.css`, `js/*.js` | Styling and behaviour |

Fonts come from Google Fonts, and the Markdown renderer from jsDelivr. Both load over the internet.
