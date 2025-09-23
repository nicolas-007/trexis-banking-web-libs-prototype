export type CurrencyCode = 'USD' | string;

export type AccountType = 'CHECKING' | 'SAVINGS' | 'CREDIT_CARD' | 'LOAN' | 'INVESTMENT';

export interface Account {
  id: string;
  number: string;
  name: string;
  balance: number;
  currency: CurrencyCode;
  type: AccountType;
  status?: 'ACTIVE' | 'BLOCKED' | 'CLOSED';
  lastUpdatedUtc?: string;
  
  // Credit card specific fields
  availableCredit?: number;
  creditLimit?: number;
  rewardPoints?: number;
  
  // Display options
  showMessage?: boolean;
  message?: string;
}

export interface AccountSection {
  id: string;
  title: string;
  total: number;
  currency: CurrencyCode;
  accounts: Account[];
}

export interface Paged<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
