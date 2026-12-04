# Wethu Mhlanga — Portfolio

Personal STAT/DS portfolio built with [Quarto](https://quarto.org/) and hosted on GitHub Pages.

- `index.qmd` — home page
- `about.qmd` — background, experience, skills, contact
- `projects.qmd` — projects page; add or edit projects in `projects.yml` (screenshots go in `images/projects/`)

## Build

```bash
quarto preview      # live preview at localhost
quarto render       # builds the site into docs/
```

GitHub Pages serves from the `main` branch, `/docs` folder. `docs/.nojekyll` must stay in place.
