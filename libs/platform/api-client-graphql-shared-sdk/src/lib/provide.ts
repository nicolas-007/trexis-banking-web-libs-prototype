import { Provider } from '@angular/core';
import { APOLLO_OPTIONS, APOLLO_NAMED_OPTIONS, provideApollo } from 'apollo-angular';
import { buildApolloClientOptions } from './client.factory';
import type { GraphQLEndpoints } from './platform';

export function provideTrexisGraphqlClients(
  endpointsOrFactory: GraphQLEndpoints | (() => GraphQLEndpoints),
  opts?: { withCredentials?: boolean }
): Provider[] {
  // Debug: detect duplicate library loads
  const __g = globalThis as any;
  __g.__TXB_GRAPHQL_SDK_LOADED = (__g.__TXB_GRAPHQL_SDK_LOADED ?? 0) + 1;
  // eslint-disable-next-line no-console
  console.log('[GQL-SDK] provideTrexisGraphqlClients init count=', __g.__TXB_GRAPHQL_SDK_LOADED);

  const userOptions = () => {
    const endpoints = typeof endpointsOrFactory === 'function' ? endpointsOrFactory() : endpointsOrFactory;
    return buildApolloClientOptions({
      httpUri: endpoints.userHttp,
      wsUri: endpoints.userWs,
      withCredentials: opts?.withCredentials ?? true,
    });
  };

  const employeeOptions = () => {
    const endpoints = typeof endpointsOrFactory === 'function' ? endpointsOrFactory() : endpointsOrFactory;
    return endpoints.employeeHttp
      ? buildApolloClientOptions({
          httpUri: endpoints.employeeHttp,
          wsUri: endpoints.employeeWs,
          withCredentials: opts?.withCredentials ?? true,
        })
      : null;
  };

  const providers: Provider[] = [
    // Register default Apollo options
    { provide: APOLLO_OPTIONS, useFactory: userOptions },
    // Ensure Apollo service is registered (standalone DI)
    provideApollo(userOptions),
  ];

  // Check if we need employee options (must evaluate factory at provider registration time for structure)
  const endpoints = typeof endpointsOrFactory === 'function' ? null : endpointsOrFactory;
  if (!endpoints || endpoints.employeeHttp) {
    // If factory, always add; if static, only add if employeeHttp present
    providers.push({
      provide: APOLLO_NAMED_OPTIONS,
      useFactory: () => {
        const opts = employeeOptions();
        return opts ? { employee: opts } : {};
      },
    });
  }

  return providers;
}



