import { Provider } from '@angular/core';
import { NOTIFICATIONS_API } from './ports/notifications.api';
import { GraphqlNotificationsApi } from './data-access/notifications.graphql.adapter';

/**
 * Out-of-the-box provider that wires the SDK to the GraphQL adapter
 * from @trexis/platform/api-client-graphql-shared-sdk.
 */
export function provideNotificationsFromGraphql(): Provider[] {
  return [
    { provide: NOTIFICATIONS_API, useClass: GraphqlNotificationsApi },
  ];
}


