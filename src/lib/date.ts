export function formatDate(value: string) {
  return value.replaceAll("-", ".");
}
export function daysUntil(date: string, today: string) {
  return Math.round(
    (Date.parse(`${date}T00:00:00+09:00`) -
      Date.parse(`${today}T00:00:00+09:00`)) /
      86400000,
  );
}
export function dday(days: number) {
  return days === 0 ? "D-Day" : days > 0 ? `D-${days}` : `D+${Math.abs(days)}`;
}
export function koreaToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(
    new Date(),
  );
}
