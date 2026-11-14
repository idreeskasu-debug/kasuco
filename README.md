# Kasu & Co website

The portfolio site of Kasu & Co (Idrees Kasu, Mumbai): architecture, interiors, set design, visualisation and experiences.

It is a plain static site. There is no build step, no framework and nothing to install. Open `index.html` through any web server and it runs.

## Run it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-click also works for most of the site, but the Hyderabad Farmhouse presentation needs a server.

Add `#skip` to the address to skip the opening animation while you work, or `#2d` to force the non-WebGL renderer.

## Publish it

Any static host works. On GitHub Pages: push this folder to a repository, then in Settings, Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`. The empty `.nojekyll` file tells GitHub to serve the files as they are.

## Where things are

| Path | What it holds |
|---|---|
| `index.html` | The page markup: logo, corner text, the Index, project and image viewer shells |
| `css/site.css` | All styles. Colours and fonts are CSS variables at the top (`:root`) |
| `js/data.js` | **All content**: the list of works, every project page, dates and press links |
| `js/app.js` | Behaviour: the amoeba, the pen-drawn organelles, the Index, project pages, About and Contact |
| `img/` | Section thumbnails (`sets-1.webp` and so on) |
| `img/p/` | Project images, named `project-slug-NN.webp` |
| `hf/` | The self-contained animated Hyderabad Farmhouse presentation, embedded on its project page |

## Common edits

**Add a project.** In `js/data.js`:

1. Add a row to `WORKS`, keeping the rows in order of year, newest first:
   `[2026, 'Project name', 'a', 'One-line detail', 'icon-key', 'project-slug'],`
   Group letters: `s` set design, `a` architecture, `v` visualisation, `e` experiences.
2. Add a page under the same slug in `PROJECTS`:
   `"project-slug": { "f": [["Year", "2026"], ["Location", "Mumbai"]], "t": "", "l": "", "i": [] }`
3. Put the images in `img/p/` as WebP and list each one in `"i"` as
   `["project-slug-01.webp", width, height, "built", "Caption"]`.
   Kinds are `plan`, `section`, `elev`, `axo`, `3d`, `built`, `ill`, `detail` and `mood`.
4. Optional: add a date range in `SPAN` and magazine links in `PRESS`.

Reuse an existing icon key from another row, or draw a new one in the `ICON` block of `js/app.js`.

**Change project facts or dates.** Edit the `"f"` pairs of that project in `PROJECTS`, the detail text in its `WORKS` row, and its `SPAN` entry.

**Change the About or Contact page.** Search `js/app.js` for `const ABOUT` or `const CONTACT`. Both are HTML strings. The counts on the landing-page cards are in `const SECTIONS` in the same file.

**Change colours or type.** Edit the variables under `:root` at the top of `css/site.css`. The site is greyscale by design, and the typeface is Jost, loaded from Google Fonts in `index.html`.

**Change the amoeba.** The organelles and the small architectural pieces are drawn by functions named `m…` in `js/app.js` (for example `mPalm`, `mDome`). The list that places them starts at `const SECTIONS` and the `addOrg(...)` lines just below it.

## Rules for anyone editing, human or AI

- Do not invent project facts, clients, dates or credits. If something is unknown, leave it out or ask Idrees.
- Private client names are deliberately omitted from some projects. Do not add them back.
- Keep images as WebP, no wider than about 2000 px, so the site stays fast on phones.
- Keep `js/data.js` loading before `js/app.js` in `index.html`.
- After a change, load the site on a phone-sized window as well as a desktop one. The landing page, the Index, one project page, About and Contact should all open without errors in the browser console.
