/**
 * Links to the CV PDFs with a fingerprint of their contents (?v=<hash>), read
 * at build time. A new CV gets a new URL, so no browser or cache keeps serving
 * an old copy; an unchanged CV keeps its URL and stays cacheable.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const link = (path: string) => {
  const hash = createHash('sha256').update(readFileSync(join(process.cwd(), 'public', path))).digest('hex');
  return `${path}?v=${hash.slice(0, 10)}`;
};

export const cvLinks = {
  full: link('/uploads/resume.pdf'),
  onePage: link('/uploads/resume-one-page.pdf'),
};
