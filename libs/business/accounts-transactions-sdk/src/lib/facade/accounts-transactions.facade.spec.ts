import { TestBed } from '@angular/core/testing';
import { AccountsTransactionsFacade } from './accounts-transactions.facade';
import { ACCOUNTS_TRANSACTIONS_API, AccountsTransactionsApi } from '../ports/accounts-transactions.api';
import { of } from 'rxjs';

describe('AccountsTransactionsFacade', () => {
  it('calls API and updates loading/cursor signals', (done) => {
    const apiMock: AccountsTransactionsApi = {
      listAccounts: jest.fn().mockReturnValue(of([])),
      getAccountDetails: jest.fn().mockReturnValue(of({ id: 'X' } as any)),
      listTransactions: jest.fn().mockReturnValue(of({ items: [], nextCursor: 'C' })),
      searchTransactions: jest.fn().mockReturnValue(of({ items: [], nextCursor: null })),
      exportTransactionsCsv: jest.fn().mockReturnValue(of(new Blob())),
    };
    TestBed.configureTestingModule({
      providers: [{ provide: ACCOUNTS_TRANSACTIONS_API, useValue: apiMock }],
    });
    const facade = TestBed.inject(AccountsTransactionsFacade);
    expect(facade.loading()).toBe(false);
    facade.listTransactions('A').subscribe((page) => {
      expect(page.nextCursor).toBe('C');
      expect(facade.nextCursor()).toBe('C');
      done();
    });
  });
});


