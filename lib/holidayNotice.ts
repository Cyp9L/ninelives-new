const HOLIDAY_NOTICE_TEXT = "L'association est actuellement en vacances, votre demande sera traitée à notre retour le 4 janvier. Nous vous souhaitons de belles fêtes de fin d'année !";

export function getHolidayNotice(now: Date = new Date()): string {
  const dateParts = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Paris',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const month = Number(dateParts.find(({ type }) => type === 'month')?.value);
  const day = Number(dateParts.find(({ type }) => type === 'day')?.value);
  const isHolidayPeriod = (month === 12 && day >= 23) || (month === 1 && day <= 4);

  if (!isHolidayPeriod) return '';

  return `<p style="text-align:center;font-weight: 900;margin:0 0 20px;border-style: solid;border-color: crimson;">${HOLIDAY_NOTICE_TEXT}</p>`;
}