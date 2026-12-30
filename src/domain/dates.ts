export const day = 86400000;
export const dateOf = (val: string) => new Date(`${val}T12:00:00`);
export const iso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export const today = () => iso(new Date());
export function shift(date: string, days: number) {
  const d = dateOf(date);
  d.setDate(d.getDate() + days);
  return iso(d);
}
export function months(date: string, count: number) {
  const d = dateOf(date),
    n = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + count);
  d.setDate(Math.min(n, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  return iso(d);
}
export const diff = (date: string) => Math.round((Date.parse(date) - Date.parse(today())) / day);
export const fmt = (
  val: string,
  opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric" },
) => new Intl.DateTimeFormat("pt-BR", opts).format(dateOf(val));
export const num = (n: number) => n.toLocaleString("pt-BR");
export const ageTitle = (m: number) =>
  m === 0 ? "Ao nascer" : m >= 48 ? `${m / 12} anos` : `${m} meses`;
export const short = (name: string) => name.split(" ")[0];
export const ago = (date: string) =>
  diff(date) === 0
    ? "Hoje"
    : diff(date) > 0
      ? `Em ${diff(date)} ${diff(date) === 1 ? "dia" : "dias"}`
      : `Há ${-diff(date)} ${diff(date) === -1 ? "dia" : "dias"}`;
export function age(birth: string) {
  const start = dateOf(birth),
    end = new Date();
  let m = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  if (months(birth, m) > today()) m--;
  if (m < 1) return `${Math.max(0, -diff(birth))} dias`;
  return [
    m >= 12 && `${Math.floor(m / 12)} ${m < 24 ? "ano" : "anos"}`,
    m % 12 > 0 && `${m % 12} ${m % 12 === 1 ? "mês" : "meses"}`,
  ]
    .filter(Boolean)
    .join(" e ");
}
