# erfanrasti.github.io

I share my personal website in this repo.

Live at **[erfanrasti.github.io](https://erfanrasti.github.io)**. It is a static site built with [Astro](https://astro.build) (no Hugo, no theme), with an Apple-inspired design written in plain CSS, and deployed to GitHub Pages by GitHub Actions. Site search uses [Pagefind](https://pagefind.app).

Earlier versions were based on the Hugo Blox [academic CV theme](https://github.com/HugoBlox/theme-academic-cv). Thanks to its authors.

## CV

- Full CV (2 pages): [`public/uploads/resume.pdf`](public/uploads/resume.pdf)
- One-page CV: [`public/uploads/resume-one-page.pdf`](public/uploads/resume-one-page.pdf)

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/profile.ts` | Bio, links, education, experience, skills, awards, languages, highlights |
| `src/content/projects/*.md` | One Markdown file per project |
| `src/content/publications/*.md` | One Markdown file per publication |
| `src/content.config.ts` | Schemas for projects and publications |
| `src/pages/` | Routes: `/`, `/projects/`, `/publications/` and their detail pages |
| `src/components/`, `src/layouts/` | UI building blocks and the page shell |
| `src/styles/global.css` | The whole design system |
| `public/` | Static files served as-is (images, CVs, `.bib` citations, icons) |

To add a project, copy a file in `src/content/projects/`, edit the front matter, and drop its image into `public/images/projects/`.

## Local development

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev       # live preview at http://localhost:4321
pnpm build     # static site in dist/ (+ search index)
pnpm preview   # serve the built site
```
