const POST_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function formatConceptPostDate(value: string) {
  const match = POST_DATE_PATTERN.exec(value);
  if (!match) throw new Error(`Invalid post date: ${value}`);
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  const valid =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
  if (!valid) throw new Error(`Invalid post date: ${value}`);
  return `${year} 年 ${month} 月 ${day} 日`;
}
