# erfanrasti.github.io

I share my personal website in this repo.

Live at **[erfanrasti.github.io](https://erfanrasti.github.io)**. It is a static site built with [Astro](https://astro.build) (no Hugo, no theme), with an Apple-inspired design written in plain CSS, and deployed to GitHub Pages by GitHub Actions. Site search uses [Pagefind](https://pagefind.app).

Earlier versions were based on the Hugo Blox [academic CV theme](https://github.com/HugoBlox/theme-academic-cv). Thanks to its authors.

## CV

- Full CV (2 pages): [`public/uploads/resume.pdf`](public/uploads/resume.pdf)
- One-page CV: [`public/uploads/resume-one-page.pdf`](public/uploads/resume-one-page.pdf)

### CV sync (automatic)

The CVs are not edited here. On every deploy, [`scripts/fetch-cv.mjs`](scripts/fetch-cv.mjs) downloads the newest
`Rasti_Erfan_CV_<Mon><YYYY>.pdf` and `Rasti_Erfan_CV_OnePage_<Mon><YYYY>.pdf` from the private
[`erfan-rasti-cv`](https://github.com/ErfanRasti/erfan-rasti-cv) repo (`resumes/`), copies them to
`public/uploads/`, and writes the month and page count to `src/data/cv.json` for the button labels.
If it can't reach that repo, it warns and the committed copies are used.

The deploy runs on every push to `main`, daily at 05:17 UTC, and on a `cv-updated` dispatch.

**One-time setup**

1. Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) with
   *Only select repositories* → `erfan-rasti-cv`, permission *Contents: Read-only*.
2. Save it as a secret of this repo:
   ```sh
   gh secret set CV_REPO_TOKEN --repo ErfanRasti/erfanrasti.github.io
   ```

**Optional: update the site the moment a new CV is pushed.** Add this workflow to the CV repo as
`.github/workflows/notify-site.yml`, with a secret `SITE_DISPATCH_TOKEN` there (fine-grained token on
`erfanrasti.github.io` with *Contents: Read and write*, which is what `repository_dispatch` needs):

```yaml
name: Notify website
on:
  push:
    branches: [main]
    paths: ['resumes/**']
jobs:
  dispatch:
    runs-on: ubuntu-latest
    steps:
      - run: gh api repos/ErfanRasti/erfanrasti.github.io/dispatches -f event_type=cv-updated
        env:
          GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}
```

Run it locally with `GH_TOKEN=$(gh auth token) pnpm fetch-cv`.

### Loading screen art

The first-visit loader draws two ASCII pictures from [`public/loader-art.json`](public/loader-art.json). To regenerate the portrait from a new photo:

```sh
ascii-image-converter photo.jpg -C -c -W 100 > me.ansi
node scripts/ascii-to-json.mjs me.ansi me
```

`node scripts/ascii-to-json.mjs logo.txt ers --color '#ff2a34'` replaces the single-color logo art the same way.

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
