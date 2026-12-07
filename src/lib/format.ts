const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2023-09" → "Sep 2023" */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[(m ?? 1) - 1]} ${y}`;
}

/** Range label for timeline items; missing end means "Present". */
export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

export function isCurrent(end?: string): boolean {
  return !end;
}

export function year(date: Date): number {
  return date.getUTCFullYear();
}

export function isExternal(url: string): boolean {
  return /^https?:\/\//.test(url) || url.startsWith('mailto:');
}
