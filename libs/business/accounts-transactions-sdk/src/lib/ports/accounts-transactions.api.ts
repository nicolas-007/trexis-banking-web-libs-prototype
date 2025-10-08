import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Account, SearchFilter, TransactionsPage, AccountAlert, AccountAlertInput, TimeSeriesPage } from '@trexis/domain-accounts-transactions-models';

export interface AccountsTransactionsApi {
  listAccounts(params: { workspaceId: string }): Observable<Account[]>;
  getAccountDetails(params: { workspaceId: string; accountId: string }): Observable<Account>;
  listTransactions(params: { accountId: string; cursor?: string | null; pageSize?: number }): Observable<TransactionsPage>;
  searchTransactions(params: { accountId: string; filters: SearchFilter[]; cursor?: string | null; pageSize?: number }): Observable<TransactionsPage>;
  exportTransactionsCsv(params: { accountId: string; filters?: SearchFilter[] }): Observable<Blob>;
  listAccountTimeseries(params: { accountId: string; numberOfDays: number }): Observable<TimeSeriesPage>;
    // Additional endpoints needed by shell/features
    listWorkspaceContexts(): Observable<{ defaultId?: string | null; contexts: { id: string; name?: string | null; contextType?: string | null; }[] }>;
    listAccountCards(params: { accountId: string }): Observable<{ id: string; attributes: { name: string; value: string | boolean | number | null; }[]; status?: string | null; }[]>;
  updateUserCardStatus(params: { accountId: string; cardId: string; status: 'LOCK' | 'UNLOCK' | 'ACTIVATE' | 'DEACTIVATE' }): Observable<{ success: boolean }>;
  // Alerts
  listAccountAlerts?(params: { accountId: string }): Observable<AccountAlert[]>;
  createAccountAlert?(params: { accountId: string; alert: AccountAlertInput }): Observable<AccountAlert>;
  updateAccountAlert?(params: { accountId: string; alertId: string; alert: Partial<AccountAlertInput> }): Observable<AccountAlert>;
  deleteAccountAlert?(params: { accountId: string; alertId: string }): Observable<{ success: boolean }>;
}

export const ACCOUNTS_TRANSACTIONS_API =
  new InjectionToken<AccountsTransactionsApi>('ACCOUNTS_TRANSACTIONS_API');


