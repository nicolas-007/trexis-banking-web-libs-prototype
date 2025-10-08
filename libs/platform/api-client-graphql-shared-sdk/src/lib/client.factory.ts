import { inject } from '@angular/core';
import { HttpLink } from 'apollo-angular/http';
import {
  ApolloClientOptions,
  InMemoryCache,
  ApolloLink,
  DefaultOptions,
  split,
  type TypePolicies,
} from '@apollo/client/core';
import { setContext } from '@apollo/client/link/context';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';

import {
  AUTH_TOKEN_PROVIDER,
  CORRELATION_ID_FN,
  EXTRA_HEADERS_PROVIDER,
  GRAPHQL_CACHE_TYPE_POLICIES,
} from './tokens';
import { getDefaultTypePolicies } from './type-policies';
import { createErrorLink, GraphQLErrorHook } from './error-link';

export interface BuildClientArgs {
  httpUri: string;
  wsUri?: string;
  withCredentials?: boolean;
  typePolicies?: TypePolicies;
  errorHook?: GraphQLErrorHook;
}

export function buildApolloClientOptions(args: BuildClientArgs): ApolloClientOptions<unknown> {
  const httpLink = inject(HttpLink);
  const authProvider = inject(AUTH_TOKEN_PROVIDER, { optional: true });
  const extraHeadersProvider = inject(EXTRA_HEADERS_PROVIDER, { optional: true });
  const correlationIdFn = inject(CORRELATION_ID_FN, { optional: true });
  const customPolicies = inject(GRAPHQL_CACHE_TYPE_POLICIES, { optional: true });
  const errorLink = createErrorLink(args.errorHook);

  const correlation = () =>
    (correlationIdFn ? correlationIdFn() : (globalThis.crypto?.randomUUID?.() ?? 'corr-' + Math.random().toString(36).slice(2)));

  const authLink = setContext(async (_, prevCtx) => {
    const headers: Record<string, string> = { ...(prevCtx?.['headers'] ?? {}) } as any;

    const token = (await (authProvider as any)?.getAuthToken?.()) ?? null;
    if (token) headers['Authorization'] = `Bearer ${token}`;

    headers['X-Correlation-ID'] = correlation();

    if (extraHeadersProvider) {
      const extra = await extraHeadersProvider();
      if (extra && typeof extra === 'object') {
        for (const [k, v] of Object.entries(extra)) headers[k] = v as string;
      }
    }

    return { headers } as any;
  });

  const http = httpLink.create({
    uri: args.httpUri,
    withCredentials: args.withCredentials ?? true,
  });

  let link: ApolloLink = ApolloLink.from([errorLink, authLink, http]);

  if (args.wsUri) {
    const wsLink = new GraphQLWsLink(
      createClient({
        url: args.wsUri,
        connectionParams: async () => {
          const token = (await (authProvider as any)?.getAuthToken?.()) ?? null;
          return token ? { Authorization: `Bearer ${token}` } : {};
        },
      })
    );

    link = split(
      ({ query }) => {
        const d = getMainDefinition(query);
        return d.kind === 'OperationDefinition' && d.operation === 'subscription';
      },
      wsLink,
      link
    );
  }

  const typePolicies: TypePolicies = {
    ...getDefaultTypePolicies(),
    ...(customPolicies ?? {}),
    ...(args.typePolicies ?? {}),
  };
  const cache = new InMemoryCache({ typePolicies });

  const defaultOptions: DefaultOptions = {
    watchQuery: { fetchPolicy: 'network-only' },
    query: { fetchPolicy: 'network-only' },
    mutate: { fetchPolicy: 'network-only' },
  };

  return { link, cache, defaultOptions } as ApolloClientOptions<unknown>;
}



