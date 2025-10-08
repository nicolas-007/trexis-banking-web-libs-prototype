import { InjectionToken } from '@angular/core';

export interface TransactionsExportHttpConfig {
  baseUrl: string;
  buildPath?: (accountId: string) => string;
  headers?: (req: { accountId: string }) => Record<string, string>;
}

export const ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG =
  new InjectionToken<TransactionsExportHttpConfig>('ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG');


