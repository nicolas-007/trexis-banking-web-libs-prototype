import { ApolloLink } from '@apollo/client/core';
import { onError } from '@apollo/client/link/error';

export type GraphQLErrorHook = (errors: {
  graphQLErrors?: readonly any[];
  networkError?: any;
  operationName?: string;
}) => void;

export function createErrorLink(hook?: GraphQLErrorHook): ApolloLink {
  return onError(({ graphQLErrors, networkError, operation }) => {
    if (hook) {
      hook({
        graphQLErrors,
        networkError,
        operationName: operation?.operationName,
      });
    }
  });
}



