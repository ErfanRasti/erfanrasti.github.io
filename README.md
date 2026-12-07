# erfanrasti.github.io
I share my personal website in this repo. Special thanks to [this](https://github.com/HugoBlox/theme-academic-cv).

Live at **[erfanrasti.github.io](https://erfanrasti.github.io)** — built with [Hugo](https://gohugo.io) and [Hugo Blox](https://hugoblox.com), deployed by GitHub Actions to GitHub Pages.

## CV

- Full CV (2 pages): [`static/uploads/resume.pdf`](static/uploads/resume.pdf)
- One-page CV: [`static/uploads/resume-one-page.pdf`](static/uploads/resume-one-page.pdf)

## Structure

| Path | What it holds |
| --- | --- |
| `content/authors/admin/_index.md` | Profile: bio, education, experience, skills, awards, languages |
| `content/_index.md` | Homepage sections (biography, impact stats, experience, skills, awards, …) |
| `content/projects/` | Project pages |
| `content/publications/` | Publications (journal, conference, in preparation) |
| `layouts/partials/hbx/blocks/` | Block overrides (multi-button CV downloads, impact cards) |
| `assets/css/custom.css` | Design layer: system typography, translucent navbar, press feedback, reduced-motion support |

## Local development

```sh
pnpm install
hugo server   # Hugo extended v0.150.1, as pinned in .github/workflows/deploy.yml
```
