# Homework

Revision sheets and practice questions. Plain HTML, CSS and JavaScript, no build step.

## Pages

- `index.html` lists all the sheets and practice pages
- `physics.html` is the physics revision sheet
- `practice.html` is the physics practice mode (`practice.js` makes the questions)
- `style.css` is shared by every page

## View it

Open `index.html` in a browser, or turn on GitHub Pages:
Settings > Pages > Build and deployment > Deploy from a branch > `main` / `(root)`.
The site will then be at `https://andreea-patricia.github.io/homework/`.

## Add a new sheet

1. Copy `physics.html` to a new file, for example `biology.html`, and replace the content.
2. Add a card for it in `index.html`:

```html
<a class="card" href="biology.html">
  <strong>Biology revision sheet</strong>
  <span>One line about what is in it.</span>
</a>
```

## Add new practice questions

In `practice.js`, a question is a small function that picks random numbers and returns the prompt, the answer and the working. Copy an existing one such as `ke()` and add it to a list in `POOLS`. Multiple choice questions go in the `MCQS` list (the first option is always the right one; they are shuffled on screen).
