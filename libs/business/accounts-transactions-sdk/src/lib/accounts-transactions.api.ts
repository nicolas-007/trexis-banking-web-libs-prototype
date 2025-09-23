import { Inject, Injectable, Provider } from '@angular/core';
import type { Account, AccountSection } from '@trexis/platform-data-model-shared-sdk';
import {
  GRAPHQL_CLIENT,
  GraphQLClient,
  provideGraphQLClient
} from '@trexis/platform-api-client-graphql-shared-sdk';
import { provideNoopAuthTokenProvider } from '@trexis/platform-identity-shared-sdk';

@Injectable()  // ⬅️ was: providedIn: 'root'
export class AccountsTransactionsApi {
  constructor(@Inject(GRAPHQL_CLIENT) private readonly gql: GraphQLClient) {}

  async listAccounts(): Promise<Account[]> {
    await this.gql.query<{ accounts: Account[] }>({ query: 'query { accounts { id } }' });
    return [
      { id: '1', name: 'Business Checking', number: '1234', balance: 12890.22, currency: 'USD', type: 'CHECKING' },
      { id: '2', name: 'Business Savings',  number: '7788', balance: 512345.00, currency: 'USD', type: 'SAVINGS' },
    ];
  }

  async listAccountSections(): Promise<AccountSection[]> {
    await this.gql.query<{ accountSections: AccountSection[] }>({ query: 'query { accountSections { id } }' });
    
    const checkingAccounts: Account[] = [
      { 
        id: '1', 
        name: 'Joint Checking', 
        number: '9534', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CHECKING',
        showMessage: true,
        message: 'This is a sample message'
      },
      { 
        id: '2', 
        name: 'Joint Checking', 
        number: '9534', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CHECKING' 
      },
      { 
        id: '3', 
        name: 'Joint Checking', 
        number: '9534', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CHECKING' 
      },
      { 
        id: '4', 
        name: 'Joint Checking', 
        number: '9534', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CHECKING' 
      }
    ];

    const creditCardAccounts: Account[] = [
      { 
        id: '5', 
        name: 'Business Platinum', 
        number: '1123', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CREDIT_CARD',
        availableCredit: 23456.78,
        creditLimit: 50000.00,
        rewardPoints: 1234
      },
      { 
        id: '6', 
        name: 'Business Platinum', 
        number: '1123', 
        balance: 23456.78, 
        currency: 'USD', 
        type: 'CREDIT_CARD',
        availableCredit: 23456.78,
        creditLimit: 50000.00,
        rewardPoints: 1234
      }
    ];

    const checkingTotal = checkingAccounts.reduce((sum, acc) => sum + acc.balance, 0);
    const creditTotal = creditCardAccounts.reduce((sum, acc) => sum + acc.balance, 0);

    return [
      {
        id: 'checking-savings',
        title: 'Checking & Savings',
        total: checkingTotal,
        currency: 'USD',
        accounts: checkingAccounts
      },
      {
        id: 'credit-cards',
        title: 'Credit Cards',
        total: creditTotal,
        currency: 'USD',
        accounts: creditCardAccounts
      }
    ];
  }
}

/** Provide the API service **and** its platform deps in the same injector. */
export function provideAccountsTransactionsSdk(opts: { endpoint?: string } = {}): Provider[] {
  return [
    AccountsTransactionsApi, // ⬅️ add the service here
    provideNoopAuthTokenProvider(),
    provideGraphQLClient({ endpoint: opts.endpoint ?? '/graphql' }),
  ];
}
