const POST_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export interface ConceptPostDate {
  dateTime: string;
  label: string;
}

export interface ConceptPostDateDisplay {
  dateTime?: string;
  label: string;
}

export function parseConceptPostDate(value: string): ConceptPostDate | null {
  const match = POST_DATE_PATTERN.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  const valid =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
  if (!valid) return null;
  return {
    dateTime: value,
    label: `${year} 年 ${month} 月 ${day} 日`,
  };
}

export function getConceptPostDate(value: string): ConceptPostDateDisplay {
  return parseConceptPostDate(value) ?? { label: value };
}
