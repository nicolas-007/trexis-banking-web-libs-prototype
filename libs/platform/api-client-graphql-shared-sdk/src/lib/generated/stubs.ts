// Temporary stubs for offline development
import { Injectable, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ListWorkspacesGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { listWorkspaces: { items: [], defaultId: null } } });
  }
}

@Injectable({ providedIn: 'root' })
export class ListEmployeeWorkspacesGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { listEmployeeWorkspaces: { items: [], defaultId: null } } });
  }
}

@Injectable({ providedIn: 'root' })
export class ListAccountsGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { listAccounts: [] } });
  }
}

@Injectable({ providedIn: 'root' })
export class GetAccountDetailsGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { getAccountDetails: null } });
  }
}

@Injectable({ providedIn: 'root' })
export class ListAccountTransactionsGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { listAccountTransactions: { transactions: [], nextCursor: null } } });
  }
}

@Injectable({ providedIn: 'root' })
export class ListAccountTransactionsSearchGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { listAccountTransactionsSearch: { transactions: [], nextCursor: null } } });
  }
}

@Injectable({ providedIn: 'root' })
export class GetAccountCardsGQL {
  fetch(variables?: any, options?: any): Observable<any> {
    return of({ data: { getAccountCards: [] } });
  }
}
