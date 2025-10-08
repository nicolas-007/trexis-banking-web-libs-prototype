export type AccountType = 'CHECKING' | 'SAVINGS' | 'CREDIT_CARD' | 'LOAN' | string;

export interface Account {
  id: string;
  title?: string;           // display name
  name?: string;            // alternative display name
  number?: string;          // account number (can be masked)
  maskedNumber?: string;    // masked version for display
  productType?: string;     // product type for grouping
  type?: AccountType;       // account type
  balances?: {
    available?: number;     // available balance
    current?: number;       // current balance
    ledger?: number;        // ledger balance
  };
  availableCredit?: number; // credit cards
  rewardPoints?: number;    // credit cards
  currency?: string;        // e.g., 'USD'
  showMessage?: boolean;
  message?: string;
}

export interface AccountSection {
  id: string;
  title: string;            // e.g., 'Cash Accounts', 'Credit Cards'
  total: number;            // sum of balances for the section
  currency?: string;        // common currency if applicable
  accounts: Account[];
}

// Additional types needed by the SDK
export interface SearchFilter {
  field: string;
  operator?: string;
  value?: any;
  query?: string;  // Used by filters.builder.ts
}

export interface TransactionsPage {
  items: Transaction[];
  nextCursor?: string;
  hasMore: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  category?: string;
  pending?: boolean;
}

export interface AccountAlert {
  id: string;
  accountId: string;
  type: string;
  threshold?: number;
  enabled: boolean;
  message?: string;
}

export interface AccountAlertInput {
  type: string;
  threshold?: number;
  enabled: boolean;
  message?: string;
}

export interface TimeSeriesPage {
  items: TimeSeriesPoint[];
  nextCursor?: string;
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  seriesDateTime: string;
  runningBalance: number;
}