/** Meia-noite do dia (fuso local do servidor) */
export function startOfDay(date: Date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Segunda-feira 00:00 da semana corrente */
export function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function toContactDate(iso: string | Date | null): string | null {
  if (!iso) return null;
  return iso instanceof Date ? iso.toISOString() : iso;
}
