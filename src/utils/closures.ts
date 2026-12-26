/* --- src/utils/closures.ts ---
 * Chiusure speciali del fornitore: giorni in cui non si consegna (gemello del
 * web apps/web/src/lib/orders/closures.ts; il checkout le ricontrolla).
 * Date civili "YYYY-MM-DD", estremi inclusi. Con `yearly` contano solo mese e
 * giorno, anche a cavallo di Capodanno (24.12 – 02.01). */

export interface SupplierClosure {
  label:  string;
  start:  string;
  end:    string;
  yearly: boolean;
}

/** Data locale → "YYYY-MM-DD" (niente toISOString: in CET cambia giorno). */
export function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function isSupplierClosed(closures: SupplierClosure[] | undefined, date: Date): boolean {
  const iso = toIsoDate(date);
  const md = iso.slice(5);
  return (closures ?? []).some((c) => {
    if (!c.yearly) return iso >= c.start && iso <= c.end;
    const from = c.start.slice(5);
    const to = c.end.slice(5);
    return from <= to ? md >= from && md <= to : md >= from || md <= to;
  });
}
