import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import {
  ACCOUNTS_TRANSACTIONS_API,
  AccountsTransactionsApi,
} from '../ports/accounts-transactions.api';
import {
  Account,
  SearchFilter,
  TransactionsPage,
} from '@trexis/domain-accounts-transactions-models';
import { ACCOUNTS_TRANSACTIONS_CONFIG, AccountsTransactionsConfig } from '../config';

@Injectable({ providedIn: 'root' })
export class AccountsTransactionsFacade {
  private readonly api = inject(ACCOUNTS_TRANSACTIONS_API);
  private readonly cfg = inject(ACCOUNTS_TRANSACTIONS_CONFIG, { optional: true }) ?? {};

  readonly loading = signal<boolean>(false);
  readonly nextCursor = signal<string | null | undefined>(null);

  listAccounts(workspaceId: string): Observable<Account[]> {
    this.loading.set(true);
    return this.api.listAccounts({ workspaceId }).pipe(tap(() => this.loading.set(false)));
  }

  getAccountDetails(workspaceId: string, accountId: string): Observable<Account> {
    this.loading.set(true);
    return this.api.getAccountDetails({ workspaceId, accountId }).pipe(tap(() => this.loading.set(false)));
  }

  listTransactions(accountId: string, cursor: string | null = null, pageSize?: number): Observable<TransactionsPage> {
    this.loading.set(true);
    const limit = pageSize ?? this.cfg.defaultPageSize ?? 25;
    return this.api.listTransactions({ accountId, cursor, pageSize: limit }).pipe(
      tap((page) => {
        this.nextCursor.set(page.nextCursor ?? null);
        this.loading.set(false);
      })
    );
  }

  searchTransactions(accountId: string, filters: SearchFilter[], cursor: string | null = null, pageSize?: number): Observable<TransactionsPage> {
    this.loading.set(true);
    const limit = pageSize ?? this.cfg.defaultPageSize ?? 25;
    return this.api.searchTransactions({ accountId, filters, cursor, pageSize: limit }).pipe(
      tap((page) => {
        this.nextCursor.set(page.nextCursor ?? null);
        this.loading.set(false);
      })
    );
  }

  exportTransactionsCsv(accountId: string, filters: SearchFilter[] = []) {
    return this.api.exportTransactionsCsv({ accountId, filters });
  }

  // ---- Additional feature helpers
  listWorkspaceContexts() {
    return this.api.listWorkspaceContexts();
  }

  listAccountCards(accountId: string) {
    return this.api.listAccountCards({ accountId });
  }

  updateUserCardStatus(accountId: string, cardId: string, status: 'LOCK' | 'UNLOCK' | 'ACTIVATE' | 'DEACTIVATE') {
    return this.api.updateUserCardStatus({ accountId, cardId, status });
  }

  // ---- Account Summary helpers ----
  getAccountTimeseries(accountId: string, days?: number) {
    const numberOfDays = days ?? this.cfg.timeseriesDays ?? 30;
    this.loading.set(true);
    return this.api.listAccountTimeseries({ accountId, numberOfDays }).pipe(tap(() => this.loading.set(false)));
  }

  computeDisplayedBalance(account: Account, pref?: 'available' | 'current'): number {
    const choice = pref ?? this.cfg.defaultDisplayedBalanceField ?? 'available';
    const b = account?.balances;
    if (!b) return 0;
    return choice === 'current'
      ? Number(b.ledger ?? b.available ?? 0)
      : Number(b.available ?? b.ledger ?? 0);
  }

  buildTimeSeriesDataset(points: any[], opts?: { locale?: string; order?: 'asc' | 'desc' }) {
    const locale = opts?.locale ?? 'en-US';
    const order = opts?.order ?? 'asc';
    const sorted = [...points].sort((a, b) =>
      (new Date(a.seriesDateTime).getTime() - new Date(b.seriesDateTime).getTime()) * (order === 'asc' ? 1 : -1)
    );
    const labels = sorted.map(p =>
      new Date(p.seriesDateTime).toLocaleDateString(locale, { month: 'short', day: 'numeric' })
    );
    const data = sorted.map(p => p.runningBalance);
    return { labels, data };
  }

  // Alerts CRUD (exposed only if adapter implements them)
  listAccountAlerts(accountId: string) {
    return this.api.listAccountAlerts?.({ accountId });
  }
  createAccountAlert(accountId: string, alert: any) {
    return this.api.createAccountAlert?.({ accountId, alert });
  }
  updateAccountAlert(accountId: string, alertId: string, alert: any) {
    return this.api.updateAccountAlert?.({ accountId, alertId, alert });
  }
  deleteAccountAlert(accountId: string, alertId: string) {
    return this.api.deleteAccountAlert?.({ accountId, alertId });
  }
}


