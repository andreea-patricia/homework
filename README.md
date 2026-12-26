# Homework

Revision sheets and practice for the Year 10 tuition course. Plain HTML, CSS and JavaScript. There is nothing to install and no build step to view the site.

## What is here

| File | What it is |
| --- | --- |
| `index.html` | home page |
| `physics.html`, `biology.html`, `chemistry.html` | the revision sheets, with diagrams and a self-test |
| `practice.html` | practice questions (physics, biology, chemistry) |
| `practice-core.js`, `bank-*.js`, `practice.js` | the question banks and the practice engine |
| `search.html`, `search.js`, `search-index.js` | site search |
| `build-search.py` | rebuilds `search-index.js` |
| `style.css` | all the styling |

## View it on your computer

Open `index.html` in a browser. To test with a local server instead: `python3 -m http.server` and go to http://localhost:8000.

## Put it online (GitHub Pages)

1. Push the files to the `main` branch.
2. On GitHub: Settings, then Pages, then "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
3. The site appears at `https://andreea-patricia.github.io/homework/` after a minute or two.

## Update it from the terminal

First time only:

```
git clone https://github.com/andreea-patricia/homework.git
cd homework
```

Each time you change something:

```
git pull                  # get the latest version first
python3 build-search.py   # only needed if you changed a sheet
git add .
git status                # check what is about to be saved
git commit -m "Describe what you changed"
git push
```

If `git push` asks you to log in, use a personal access token (GitHub, Settings, Developer settings) as the password, or sign in with the GitHub CLI: `gh auth login`.

## Add or change things

- **A new sheet:** copy `biology.html`, change the content, and keep each section as `<h2 id="some-id">`. Add it to `index.html` and to `PAGES` in `build-search.py`, then run `python3 build-search.py`.
- **A practice question:** add a line to the `MCQS` list in the right `bank-*.js` file. The first option is the correct one. It is shuffled on screen.
- **A new number question:** copy a generator function (for example `ke` in `bank-physics.js`), change it, and add it to the `topics` list at the bottom of the file.

## Diagrams

The diagrams are original drawings (inline SVG) in black, grey and white. Each sheet ends with a "Diagram notes and sources" section listing what they were checked against and what could not be confirmed.

## Font

The page text uses Newsreader (a free serif from Google Fonts), which is similar in feel to Claude's response font. Claude's own font is not available to use on other sites. If you are offline the page falls back to Georgia.
