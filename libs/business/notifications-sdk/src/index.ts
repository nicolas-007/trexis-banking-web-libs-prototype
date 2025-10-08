export * from './lib/models/notifications.models';
export * from './lib/ports/notifications.api';
export * from './lib/facade/notifications.facade';
export * from './lib/providers';
// Re-export GraphQL types so consumers retain strong typing at app sites.
export type {
  ListNotificationsQueryVariables,
  MarkReadUserNotificationsMutationVariables,
  Channel,
} from './lib/data-access/notifications.graphql.adapter';

export * from './lib/notifications-sdk/notifications-sdk.component';
