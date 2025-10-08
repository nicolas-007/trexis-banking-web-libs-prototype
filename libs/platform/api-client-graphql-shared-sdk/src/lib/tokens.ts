import { InjectionToken } from '@angular/core';
import type { GraphQLEndpoints, ExtraHeaders } from './platform';
import type { TypePolicies } from '@apollo/client/core';

export interface AuthTokenProvider {
  getAuthToken(): Promise<string | null> | string | null;
}

export type ExtraHeadersProvider =
  | (() => Promise<ExtraHeaders> | ExtraHeaders)
  | null;

export const GRAPHQL_ENDPOINTS = new InjectionToken<GraphQLEndpoints>(
  'TREXIS_GRAPHQL_ENDPOINTS'
);

export const GRAPHQL_CACHE_TYPE_POLICIES = new InjectionToken<TypePolicies>(
  'TREXIS_GRAPHQL_CACHE_TYPE_POLICIES'
);

export const AUTH_TOKEN_PROVIDER = new InjectionToken<AuthTokenProvider>(
  'TREXIS_AUTH_TOKEN_PROVIDER'
);

export const EXTRA_HEADERS_PROVIDER = new InjectionToken<ExtraHeadersProvider>(
  'TREXIS_EXTRA_HEADERS_PROVIDER'
);

export const CORRELATION_ID_FN = new InjectionToken<() => string>(
  'TREXIS_CORRELATION_ID_FN'
);



