const MONTHS_PER_YEAR = 12;

/** Hides a year label that would run into "NOW" at the end of the line. */
const LAST_LABEL_PERCENT = 88;

/** "2026-06" -> months since year 0 */
function toMonths(yearMonth: string) {
  const [year, month] = yearMonth.split("-").map(Number);
  return year * MONTHS_PER_YEAR + month - 1;
}

/** Today in the same unit, including the part of the month that has passed. */
function todayInMonths(now: Date) {
  return now.getUTCFullYear() * MONTHS_PER_YEAR + now.getUTCMonth() + (now.getUTCDate() - 1) / 31;
}

/**
 * Turns dates into positions on the career line, from 0 to 100 percent.
 *
 * Time in the current role is drawn `currentWeight` times wider than the time
 * before it. The year labels use the same scale, so they still line up with
 * the bars, and the current role takes a larger share every month.
 */
export function createCareerScale(options: {
  firstYear: number;
  currentStart: string;
  currentWeight: number;
  now: Date;
}) {
  const start = options.firstYear * MONTHS_PER_YEAR;
  const current = toMonths(options.currentStart);

  const width = (month: number) =>
    Math.min(month, current) - start + Math.max(0, month - current) * options.currentWeight;

  const total = width(todayInMonths(options.now));
  const percent = (month: number) => (width(month) / total) * 100;

  const years: { label: string; left: number }[] = [];
  for (let year = options.firstYear; year <= options.now.getUTCFullYear(); year++) {
    const left = percent(year * MONTHS_PER_YEAR);
    if (left <= LAST_LABEL_PERCENT) years.push({ label: String(year), left });
  }

  return { at: (yearMonth: string) => percent(toMonths(yearMonth)), years };
}
