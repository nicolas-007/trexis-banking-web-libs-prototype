import { SearchFilter } from '@trexis/domain-accounts-transactions-models';

// Define FilterData interface locally since it's not exported from domain models
export interface FilterData {
  type?: string;
  periodType?: string | number;
  fromDateToDate?: string;
  executedAmount?: string;
  checkNumber?: string;
  description?: string;
}

export function buildSearchFiltersFromUi(ui: FilterData, opts?: { currencySymbol?: string }): SearchFilter[] {
  const out: SearchFilter[] = [];
  if (!ui) return out;

  if (truthy(ui.type)) out.push({ field: 'type', query: String(ui.type) });

  if (truthy(ui.periodType) && /^\d+$/.test(String(ui.periodType))) {
    const days = Number(ui.periodType);
    const { fromIso, toIso } = daysToIsoRange(days);
    out.push({ field: 'fromDate', query: fromIso });
    out.push({ field: 'toDate', query: toIso });
  }

  if (truthy(ui.fromDateToDate) && typeof ui.fromDateToDate === 'string' && ui.fromDateToDate.includes('-')) {
    const [rawFrom, rawTo] = ui.fromDateToDate.split('-');
    const from = new Date(rawFrom.trim());
    const to = new Date(rawTo.trim());
    out.push({ field: 'fromDate', query: startOfDayIso(from) });
    out.push({ field: 'toDate', query: endOfDayIso(to) });
  }

  if (truthy(ui.executedAmount) && typeof ui.executedAmount === 'string') {
    const cleaned = stripMoney(ui.executedAmount, opts?.currencySymbol);
    if (cleaned.includes('-')) {
      const [a, b] = cleaned.split('-').map(s => s.trim());
      const from = Number(a);
      const to = Number(b);
      if (Number.isFinite(from)) out.push({ field: 'fromAmount', query: String(from) });
      if (Number.isFinite(to)) out.push({ field: 'toAmount', query: String(to) });
    } else if (cleaned.startsWith('>')) {
      const val = Number(cleaned.slice(1).trim());
      if (Number.isFinite(val)) out.push({ field: 'fromAmount', query: String(val) });
    } else if (cleaned.startsWith('<')) {
      const val = Number(cleaned.slice(1).trim());
      if (Number.isFinite(val)) out.push({ field: 'toAmount', query: String(val) });
    }
  }

  if (truthy(ui.checkNumber) && typeof ui.checkNumber === 'string') {
    const s = ui.checkNumber.replace(/\s+/g, ' ').trim();
    if (s.includes('-')) {
      const [a, b] = s.split('-').map((x: string) => x.trim());
      if (a) out.push({ field: 'fromCheckNumber', query: a });
      if (b) out.push({ field: 'toCheckNumber', query: b });
    } else if (s.startsWith('>') || s.startsWith('<')) {
      out.push({ field: 'checkNumber', query: s.slice(1).trim() });
    }
  }

  if (truthy(ui.description)) {
    out.push({ field: 'keywords', query: String(ui.description).trim() });
  }

  return out;
}

function truthy(v: any): boolean { return v !== undefined && v !== null && v !== ''; }
function stripMoney(s: string, symbol?: string): string {
  let r = s;
  if (symbol) r = r.replace(new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '');
  return r.replace(/\$/g, '').replace(/,/g, '').trim();
}
function startOfDayIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}T00:00:00Z`;
}
function endOfDayIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}T23:59:59Z`;
}
function daysToIsoRange(days: number): { fromIso: string; toIso: string } {
  const to = new Date();
  const from = new Date(to.getTime() - days * 24 * 60 * 60 * 1000);
  return { fromIso: startOfDayIso(from), toIso: endOfDayIso(to) };
}


