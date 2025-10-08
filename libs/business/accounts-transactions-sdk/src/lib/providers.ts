import { Provider } from '@angular/core';
import { ACCOUNTS_TRANSACTIONS_API } from './ports/accounts-transactions.api';
import { GraphqlAccountsTransactionsApi } from './data-access/graphql.adapter';
import { ACCOUNTS_TRANSACTIONS_CONFIG, AccountsTransactionsConfig } from './config';
import { ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG, TransactionsExportHttpConfig } from './tokens/export-http.config';

// Debug instrumentation to detect duplicate library instances and token identity
const __g = globalThis as any;
__g.__TXB_AT_SDK_LOADED_COUNT = (__g.__TXB_AT_SDK_LOADED_COUNT ?? 0) + 1;
if (!__g.__TXB_AT_TOKEN) {
  __g.__TXB_AT_TOKEN = ACCOUNTS_TRANSACTIONS_API;
  // eslint-disable-next-line no-console
  console.log('[AT-SDK] Global token initialized; loadedCount=', __g.__TXB_AT_SDK_LOADED_COUNT);
} else {
  const same = __g.__TXB_AT_TOKEN === ACCOUNTS_TRANSACTIONS_API;
  // eslint-disable-next-line no-console
  console.log('[AT-SDK] Token identity match with global:', same, 'loadedCount=', __g.__TXB_AT_SDK_LOADED_COUNT);
}

export function provideAccountsTransactionsFromGraphql(opts: { config?: AccountsTransactionsConfig; exportHttp?: TransactionsExportHttpConfig } = {}): Provider[] {
  // eslint-disable-next-line no-console
  console.log('[AT-SDK] provideAccountsTransactionsFromGraphql called with config:', opts?.config ?? {});
  const providers: Provider[] = [
    { provide: ACCOUNTS_TRANSACTIONS_CONFIG, useValue: opts.config ?? {} },
    { provide: ACCOUNTS_TRANSACTIONS_API, useClass: GraphqlAccountsTransactionsApi },
  ];
  if (opts.exportHttp) {
    providers.push({ provide: ACCOUNTS_TRANSACTIONS_HTTP_EXPORT_CONFIG, useValue: opts.exportHttp });
  }
  return providers;
}

// Alias for compatibility
export const provideAccountsTransactionsSdk = provideAccountsTransactionsFromGraphql;


