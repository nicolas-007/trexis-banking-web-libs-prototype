export * from './lib/platform';
export * from './lib/tokens';
export * from './lib/type-policies';
export * from './lib/error-link';
export * from './lib/client.factory';
export * from './lib/provide';

// Export GraphQL operations with namespacing to avoid conflicts
export * as UserGql from './lib/generated/user';
export * as EmployeeGql from './lib/generated/employee';

// Export specific types and services needed by foundation-sdk
export { 
  ListUserEntitlementsGQL,
  UserEntitlementChangedGQL,
  ListWorkspacesGQL,
  GetTotalWorkspaceBalancesGQL,
  ListAccountsGQL,
  GetAccountDetailsGQL,
  ListAccountTransactionsGQL,
  GetAccountCardsGQL,
} from './lib/generated/user';

export {
  ListEmployeeEntitlementsGQL,
  EmployeeEntitlementChangedGQL,
  ListEmployeeWorkspacesGQL,
} from './lib/generated/employee';

// Export types
export type { 
  ListUserEntitlementsQuery,
  ListWorkspacesQuery,
  ListWorkspacesQueryVariables,
  GetTotalWorkspaceBalancesQuery,
  GetTotalWorkspaceBalancesQueryVariables,
  ListAccountsQuery,
  ListAccountsQueryVariables,
  GetAccountDetailsQuery,
  GetAccountDetailsQueryVariables,
} from './lib/generated/user';

export type {
  ListEmployeeEntitlementsQuery,
  ListEmployeeWorkspacesQuery,
  ListEmployeeWorkspacesQueryVariables,
} from './lib/generated/employee';

// Note: Stubs removed - using real GraphQL queries
