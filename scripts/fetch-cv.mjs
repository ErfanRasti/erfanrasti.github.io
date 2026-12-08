#!/usr/bin/env node
/**
 * Fetch the newest CVs from the private CV repository and drop them into the
 * site, so the "Download CV" buttons always serve the latest PDFs.
 *
 *   Source: github.com/ErfanRasti/erfan-rasti-cv → resumes/
 *     Rasti_Erfan_CV_<Mon><YYYY>.pdf          → public/uploads/resume.pdf
 *     Rasti_Erfan_CV_OnePage_<Mon><YYYY>.pdf  → public/uploads/resume-one-page.pdf
 *   Metadata (date label, page counts)        → src/data/cv.json
 *
 * Auth: a token with read access to the CV repo, from CV_REPO_TOKEN
 * (falls back to GH_TOKEN / GITHUB_TOKEN for local runs).
 * Without a token, or if anything fails, it keeps the committed copies and
 * exits 0, so a build never breaks because of this step.
 *
 * Usage:  CV_REPO_TOKEN=... node scripts/fetch-cv.mjs
 *         GH_TOKEN=$(gh auth token) pnpm fetch-cv
 */
import { appendFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = process.env.CV_REPO ?? 'ErfanRasti/erfan-rasti-cv';
const DIR = process.env.CV_REPO_DIR ?? 'resumes';
const REF = process.env.CV_REPO_REF ?? 'main';
const TOKEN = process.env.CV_REPO_TOKEN || process.env.GH_TOKEN || process.env.GITHUB_TOKEN;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PATTERNS = {
  full: /^Rasti_Erfan_CV_([A-Z][a-z]{2})(\d{4})\.pdf$/,
  onePage: /^Rasti_Erfan_CV_OnePage_([A-Z][a-z]{2})(\d{4})\.pdf$/,
};
const TARGETS = {
  full: 'public/uploads/resume.pdf',
  onePage: 'public/uploads/resume-one-page.pdf',
};

const log = (msg) => console.log(`[fetch-cv] ${msg}`);
const skip = (msg) => {
  // GitHub Actions renders this as a yellow annotation.
  console.log(`${process.env.GITHUB_ACTIONS ? '::warning::' : '[fetch-cv] '}${msg} — keeping the committed CV files.`);
  // Also say it on the run's summary page, so a green deploy can't hide it.
  if (process.env.GITHUB_STEP_SUMMARY) {
    const hint = /\b(401|403|404)\b/.test(msg)
      ? `\n\nThe token cannot read \`${REPO}\`. Give CV_REPO_TOKEN access to that repo (fine-grained token: Only select repositories, Contents: Read-only).`
      : '';
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ⚠️ CVs not updated\n\n${msg}. The site is serving the CV files committed in this repo.${hint}\n`);
  }
  process.exit(0);
};

async function gh(path, accept = 'application/vnd.github+json') {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: accept,
      Authorization: `Bearer ${TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'site-cv-sync',
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}`);
  return res;
}

/** Newest file matching a pattern, by the <Mon><YYYY> in its name. */
function newest(files, re) {
  return files
    .map((f) => {
      const m = f.name.match(re);
      if (!m) return null;
      const month = MONTHS.indexOf(m[1]);
      return month < 0 ? null : { ...f, label: `${m[1]} ${m[2]}`, sortKey: Number(m[2]) * 12 + month };
    })
    .filter(Boolean)
    .sort((a, b) => b.sortKey - a.sortKey)[0];
}

/** Rough PDF page count (counts /Type /Page objects, not /Pages). */
function countPages(buf) {
  const n = (buf.toString('latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
  return n > 0 ? n : null;
}

if (!TOKEN) skip('No CV_REPO_TOKEN (or GH_TOKEN) set');

try {
  const listing = await (await gh(`/repos/${REPO}/contents/${DIR}?ref=${REF}`)).json();
  const files = listing.filter((f) => f.type === 'file');
  const meta = { fetchedAt: new Date().toISOString(), source: `${REPO}/${DIR}@${REF}` };

  for (const [key, re] of Object.entries(PATTERNS)) {
    const file = newest(files, re);
    if (!file) skip(`No file matching ${re} in ${REPO}/${DIR}`);
    const buf = Buffer.from(await (await gh(`/repos/${REPO}/contents/${file.path}?ref=${REF}`, 'application/vnd.github.raw')).arrayBuffer());
    if (buf.subarray(0, 5).toString() !== '%PDF-') skip(`${file.name} is not a PDF`);

    const target = join(root, TARGETS[key]);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, buf);
    meta[key] = { file: file.name, label: file.label, pages: countPages(buf) };
    log(`${file.name} → ${TARGETS[key]} (${(buf.length / 1024).toFixed(0)} KB, ${meta[key].pages ?? '?'} pages)`);
  }

  await writeFile(join(root, 'src/data/cv.json'), `${JSON.stringify(meta, null, 2)}\n`);
  log(`Updated src/data/cv.json (CV dated ${meta.full.label})`);
} catch (err) {
  skip(`Could not fetch CVs from ${REPO}: ${err.message}`);
}
