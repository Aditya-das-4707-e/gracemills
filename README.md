# Grace Mills — Frontend

Static single-page site for Grace Mills cold-pressed oils. No build step,
no dependencies — plain HTML/CSS/JS.

## Run locally

```bash
python3 manage.py            # http://localhost:8000
python3 manage.py --port 3000
```

## Folder layout

```
public_html/          Site root (served by manage.py; deploy this folder)
  index.html          Page markup
  style.css           All styles
  script.js           Product data + rendering, modal, nav effects
  images/             Optimized images the site actually loads
                      (referenced as images/... from index.html & script.js)
  img/                Original master/source images (kept for re-use;
                      not referenced by the page directly)
    logo.png
    newlogo.png       Master logo (optimized web version: images/newlogo.png)
    favicon.jpg       Master icon source (optimized web version: images/favicon.png)
    oil.jpg           Hero photo master — "Olive Oil (Unsplash)" by Roberta Sorge,
                      CC0 public domain via Wikimedia Commons.
                      Optimized web versions: images/hero-oil.webp / .jpg
```

When replacing an image on the site, update the optimized file in
`images/` (and bump its `?v=` cache version in `index.html` if the
filename stays the same), and keep the new master in `img/`.
