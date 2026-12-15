const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatIST(date: Date): string {
  return `${fmt.format(date)} IST`;
}
