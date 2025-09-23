import { InjectionToken, Provider } from '@angular/core';
import { AUTH_TOKEN_PROVIDER, AuthTokenProvider } from '@trexis/platform-identity-shared-sdk';

export interface GraphQLResult<T> { data: T; errors?: Array<{ message: string }>; }
export interface GraphQLClient {
  query<T>(p: { query: string; variables?: Record<string, unknown> }): Promise<GraphQLResult<T>>;
  mutate<T>(p: { mutation: string; variables?: Record<string, unknown> }): Promise<GraphQLResult<T>>;
}

export const GRAPHQL_CLIENT = new InjectionToken<GraphQLClient>('GRAPHQL_CLIENT');

export interface GraphQLClientOptions { endpoint: string; }

export function provideGraphQLClient(opts: GraphQLClientOptions): Provider {
  return {
    provide: GRAPHQL_CLIENT,
    deps: [AUTH_TOKEN_PROVIDER],
    useFactory: (auth?: AuthTokenProvider): GraphQLClient => {
      const getAuth = async () => (await auth?.getAccessToken()) ?? null;
      async function fake<T>(_k:'query'|'mutation', _doc:string, _vars?:Record<string,unknown>):Promise<GraphQLResult<T>>{
        console.warn('[MockGraphQL]', { endpoint: opts.endpoint, token: await getAuth() });
        return { data: {} as T };
      }
      return {
        query: ({ query, variables }) => fake('query', query, variables),
        mutate: ({ mutation, variables }) => fake('mutation', mutation, variables)
      };
    }
  };
}
