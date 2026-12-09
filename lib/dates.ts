const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Parses "May 2023" (or "Present") into a month index: year * 12 + month. */
export function monthIndex(label: string, now = new Date()): number {
  if (label.trim().toLowerCase() === 'present') return now.getFullYear() * 12 + now.getMonth();
  const [m, y] = label.trim().split(/\s+/);
  const month = MONTHS.indexOf(m.slice(0, 3));
  if (month === -1 || !y) throw new Error(`Unparseable date: ${label}`);
  return Number(y) * 12 + month;
}

/** "1 yr 2 mos" style duration between two month labels. */
export function duration(start: string, end: string, now = new Date()): string {
  const months = Math.max(1, monthIndex(end, now) - monthIndex(start, now));
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
  return parts.join(' ');
}
