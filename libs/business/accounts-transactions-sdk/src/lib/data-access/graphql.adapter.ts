import { inject, Injectable, Inject, Optional } from '@angular/core';
import { map, Observable, throwError, of } from 'rxjs';
import {
  ACCOUNTS_TRANSACTIONS_API,
  AccountsTransactionsApi,
} from '../ports/accounts-transactions.api';
import {
  Account,
  SearchFilter,
  TransactionsPage,
  TimeSeriesPage,
} from '@trexis/domain-accounts-transactions-models';
// NOTE: Adjust generated class names to your actual codegen outputs
import {
  ListAccountsGQL,
  GetAccountDetailsGQL,
  ListAccountTransactionsGQL,
  ListWorkspacesGQL,
  GetAccountCardsGQL,
  // UpdateUserCardStatusGQL, // Not available in generated files
  // ListAccountTimeseriesGQL, // Not available in generated files
  // and their variable/result types if you want stronger typing here
} from '@trexis/platform-api-client-graphql-shared-sdk';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG, TransactionsExportHttpConfig } from '../tokens/export-http.config';

@Injectable({ providedIn: 'root' })
export class GraphqlAccountsTransactionsApi implements AccountsTransactionsApi {
  private readonly listAccountsGQL = inject(ListAccountsGQL, { optional: true });
  private readonly getAccountDetailsGQL = inject(GetAccountDetailsGQL, { optional: true });
  private readonly listAccountTransactionsGQL = inject(ListAccountTransactionsGQL, { optional: true });
  // No search/export in current codegen; add timeseries
  private readonly listWorkspacesGQL = inject(ListWorkspacesGQL, { optional: true });
  private readonly getAccountCardsGQL = inject(GetAccountCardsGQL, { optional: true });
  // Using null for services not available in generated files
  private readonly updateUserCardStatusGQL: any = null;
  private readonly listAccountTimeseriesGQL: any = null;

  constructor(
    @Optional() private http?: HttpClient,
    @Optional() @Inject(ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG)
    private exportCfg?: TransactionsExportHttpConfig
  ) {}

  listAccounts(params: { workspaceId: string }): Observable<Account[]> {
    const { workspaceId } = params;
    return this.listAccountsGQL?.fetch({
      workspaceID: workspaceId,
      fieldId: true,
      fieldTitle: true,
      fieldName: true,
      fieldType: true,
      fieldNumber: true,
      fieldDateOpened: true,
      fieldSource: true,
      fieldStatus: true,
      fieldAvailableBalance: true,
      fieldCurrentBalance: true,
      fieldProductId: true,
      fieldProductNumber: true,
      fieldProductType: true,
      fieldProductTypeName: true,
      fieldRoutingNumber: true,
      fieldRoutingType: true,
    }, { fetchPolicy: 'network-only' }).pipe(
      map((res: any) => {
        const rows = res?.data?.listAccounts ?? res?.data?.accounts ?? [];
        return (Array.isArray(rows) ? rows : []).map((row: any) => this.mapAccount(row));
      })
    ) ?? of([]);
  }

  getAccountDetails(params: { workspaceId: string; accountId: string }): Observable<Account> {
    return this.getAccountDetailsGQL?.fetch({ workspaceID: params.workspaceId, accountID: params.accountId }, { fetchPolicy: 'network-only' }).pipe(
      map((res: any) => this.mapAccount(res?.data?.getAccountDetails))
    ) ?? throwError(() => new Error('Account details service not available'));
  }

  listTransactions(params: { accountId: string; cursor?: string | null; pageSize?: number }): Observable<TransactionsPage> {
    const { accountId, cursor } = params;
    const fetchResult = this.listAccountTransactionsGQL?.fetch({ accountID: accountId, cursor,
      fieldTotalItems: true,
      fieldNextCursor: true,
      fieldId: true,
      fieldAccountId: true,
      fieldStatus: true,
      fieldDescription: true,
      fieldExecutedAmount: true,
      fieldRunningBalance: true,
      fieldExecutedCurrencyCode: true,
      fieldDirection: true,
      fieldType: true,
      fieldIconReference: false,
      fieldCreatedDate: true,
      fieldPostedDate: true,
      fieldExecutedDate: true,
      fieldMemo: true,
      fieldMainCategory: true,
    }, { fetchPolicy: 'network-only' });

    return fetchResult?.pipe(
      map((res: any) => {
        const list = res?.data?.listAccountTransactions
          ?? res?.data?.listAccountTransactionsSearch
          ?? res?.data?.searchAccountTransactions
          ?? res?.data?.transactions;
        const rawItems = list?.items ?? list?.transactions ?? [];
        const items = (Array.isArray(rawItems) ? rawItems : []).map((t: any) => this.mapTransactionStrict(t));
        const next = list?.nextCursor ?? list?.cursor ?? undefined;
        return { items: items, nextCursor: next, hasMore: !!next };
      })
    ) ?? of({ items: [], nextCursor: undefined, hasMore: false });
  }

  searchTransactions(): Observable<TransactionsPage> { return new Observable((s)=>{ s.next({ items: [], nextCursor: undefined, hasMore: false }); s.complete(); }); }

  exportTransactionsCsv(params: { accountId: string; filters?: SearchFilter[] }): Observable<Blob> {
    if (!this.http || !this.exportCfg) {
      return throwError(() => new Error('CSV export is not configured.'));
    }
    const { baseUrl, buildPath, headers } = this.exportCfg;
    const path = buildPath?.(params.accountId) ?? `account/${params.accountId}/download-transactions`;
    const url = joinUrl(baseUrl, path);
    const hdrs = new HttpHeaders(headers?.({ accountId: params.accountId }) ?? {});
    const body = params.filters ?? [];
    return this.http.post(url, body, { headers: hdrs, responseType: 'blob' as const }).pipe(
      map(blob => (blob instanceof Blob ? blob : new Blob([blob as any], { type: 'text/csv' })))
    );
  }

  listWorkspaceContexts(): Observable<{ defaultId?: string | null; contexts: { id: string; name?: string | null; contextType?: string | null; }[] }> {
    if (!this.listWorkspacesGQL) return new Observable((sub) => { sub.next({ defaultId: null, contexts: [] }); sub.complete(); });
    return this.listWorkspacesGQL.fetch({}, { fetchPolicy: 'network-only' }).pipe(
      map((res: any) => {
        const ws = res?.data?.listWorkspaces ?? res?.data?.workspaces ?? {};
        const contexts = ws?.contexts ?? [];
        return {
          defaultId: ws?.defaultId ?? null,
          contexts: (Array.isArray(contexts) ? contexts : []).map((c: any) => ({
            id: this.asString(c.id ?? c.contextId ?? '' , '')!,
            name: this.asString(c.name ?? null, null),
            contextType: this.asString(c.contextType ?? c.type ?? null, null),
          })),
        };
      })
    );
  }

  listAccountCards(params: { accountId: string }): Observable<{ id: string; attributes: { name: string; value: string | boolean | number | null; }[]; status?: string | null; }[]> {
    if (!this.getAccountCardsGQL) return new Observable((sub) => { sub.next([]); sub.complete(); });
    return this.getAccountCardsGQL.fetch({ accountId: params.accountId }, { fetchPolicy: 'network-only' }).pipe(
      map((res: any) => {
        const rows = res?.data?.getAccountCards ?? res?.data?.listAccountCards ?? [];
        return (Array.isArray(rows) ? rows : []).map((r: any) => ({
          id: this.asString(r.id ?? '', '')!,
          status: this.asString(r.status ?? null, null),
          attributes: (Array.isArray(r.attributes) ? r.attributes : []).map((a: any) => ({
            name: this.asString(a?.name ?? '', '')!,
            value: a?.value ?? null,
          })),
        }));
      })
    );
  }

  updateUserCardStatus(params: { accountId: string; cardId: string; status: 'LOCK' | 'UNLOCK' | 'ACTIVATE' | 'DEACTIVATE' }): Observable<{ success: boolean }> {
    if (!this.updateUserCardStatusGQL) return new Observable((sub) => { sub.next({ success: false }); sub.complete(); });
    // generated shows UpdateUserCardStatusGQL as Query; adapt variables to current codegen signature if different
    return this.updateUserCardStatusGQL.fetch({ accountId: params.accountId, cardId: params.cardId, cardAction: params.status as any }, { fetchPolicy: 'network-only' }).pipe(
      map((res: any) => {
        const ok = res?.data?.updateUserCardStatus?.success ?? res?.data?.updateUserCardStatus ?? false;
        return { success: !!ok };
      })
    );
  }

  listAccountTimeseries(params: { accountId: string; numberOfDays: number }) : Observable<TimeSeriesPage> {
    if (!this.listAccountTimeseriesGQL) return new Observable((sub) => { sub.next({ items: [], nextCursor: undefined }); sub.complete(); });
    return this.listAccountTimeseriesGQL.fetch({ accountID: params.accountId, numberOfDays: params.numberOfDays }, { fetchPolicy: 'network-only' }).pipe(
      map((res: any): TimeSeriesPage => {
        const rows = res?.data?.listAccountTimeseries?.timeseries ?? [];
        return {
          items: (Array.isArray(rows) ? rows : []).filter((r: any) => r?.runningBalance !== null && r?.runningBalance !== undefined)
            .map((r: any) => ({
              date: r.seriesDateTime ?? r.date ?? '',
              value: Number(r.runningBalance ?? 0),
              seriesDateTime: r.seriesDateTime ?? r.date ?? '',
              runningBalance: Number(r.runningBalance ?? 0)
            })),
          nextCursor: undefined
        };
      })
    );
  }

  // --------- mappers (local to adapter; keep models transport-agnostic) ----------
  private mapAccount(row: any): Account {
    if (!row) return { id: '', title: undefined, productType: undefined, balances: undefined, maskedNumber: undefined };
    return {
      id: this.asString(row.id ?? row.accountID ?? row.accountId ?? '') ?? '',
      title: this.asString(row.title ?? row.name ?? null) ?? undefined,
      productType: this.asString(row.product?.type ?? row.productType ?? row.type ?? null) ?? undefined,
      maskedNumber: this.asString(row.number ?? row.maskedNumber ?? row.numberMasked ?? row.last4 ?? null) ?? undefined,
      balances: row.balances
        ? {
            available: this.toNumber(row.balances.availableBalance ?? row.balances.available, null) ?? undefined,
            current: this.toNumber(row.balances.currentBalance ?? row.balances.current, null) ?? undefined,
            ledger: this.toNumber(row.balances.ledgerBalance ?? row.balances.ledger, null) ?? undefined,
          }
        : undefined,
    };
  }

  private mapTransactionStrict(t: any) {
    const status = this.asString(t.status, '')?.toUpperCase();
    const pending = t.pending ?? (status ? status === 'PENDING' : false);
    const date = this.asString(
      t.postedAt ?? t.executedAt ?? t.executedDate ?? t.createdDate ?? null,
      null
    ) ?? '';
    return {
      id: this.asString(t.id ?? t.transactionId ?? '', '')!,
      amount: this.toNumber(t.amount ?? t.executedAmount, 0) ?? 0,
      description: this.asString(t.memo ?? t.description ?? null, null) ?? '',
      date,
      category: this.asString(t.mainCategory ?? t.category ?? null, null) ?? undefined,
      pending,
    };
  }

  private toNumber(input: any, fallback: number | null = 0): number | null {
    if (input === null || input === undefined) return fallback;
    const n = Number(input);
    return Number.isFinite(n) ? n : fallback;
  }

  private asString(input: any, fallback: string | null = null): string | null {
    if (input === null || input === undefined) return fallback;
    try { return String(input); } catch { return fallback; }
  }
}

function joinUrl(base: string, path: string): string {
  const a = base.endsWith('/') ? base.slice(0, -1) : base;
  const b = path.startsWith('/') ? path.slice(1) : path;
  return `${a}/${b}`;
}


