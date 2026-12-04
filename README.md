# Wethu Mhlanga — Portfolio

Personal STAT/DS portfolio built with [Quarto](https://quarto.org/) and hosted on GitHub Pages.

- `index.qmd` — home page (trestles about template)
- `about.qmd` — background, experience, skills, contact
- `projects/<name>/index.qmd` — one folder per project (with `featured.png`)
- `posts/<name>/index.qmd` — one folder per blog post / learning guide

## Build

```bash
quarto preview      # live preview at localhost
quarto render       # builds the site into docs/
```

GitHub Pages serves from the `main` branch, `/docs` folder. `docs/.nojekyll` must stay in place.
