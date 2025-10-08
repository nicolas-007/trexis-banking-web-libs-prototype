import { InjectionToken } from '@angular/core';

export interface AccountsTransactionsConfig {
  defaultPageSize?: number;
  /** default number of days when querying timeseries */
  timeseriesDays?: number;
  /** which balance to show by default in summary */
  defaultDisplayedBalanceField?: 'available' | 'current';
}

export const ACCOUNTS_TRANSACTIONS_CONFIG =
  new InjectionToken<AccountsTransactionsConfig>('ACCOUNTS_TRANSACTIONS_CONFIG');


