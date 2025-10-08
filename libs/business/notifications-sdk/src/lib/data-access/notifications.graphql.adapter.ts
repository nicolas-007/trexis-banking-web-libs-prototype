import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
// Temporary stub types and services for notifications (not yet generated)
export interface ListNotificationsQueryVariables {
  [key: string]: any;
}

export interface MarkReadUserNotificationsMutationVariables {
  [key: string]: any;
}

export interface Channel {
  [key: string]: any;
}

class StubGraphQLService {
  fetch(variables?: any, options?: any): any {
    return new Observable(obs => obs.next({ data: null }));
  }
  mutate(variables?: any, options?: any): any {
    return new Observable(obs => obs.next({ data: null }));
  }
  subscribe(variables?: any): any {
    return new Observable(obs => obs.next({ data: null }));
  }
}
import { NotificationsApi } from '../ports/notifications.api';
import { BannerView } from '../models/notifications.models';

/**
 * Concrete adapter backed by the GraphQL SDK.
 * NOTE: This file depends on @trexis/platform/api-client-graphql-shared-sdk
 * which is declared as a peerDependency.
 */
@Injectable()
export class GraphqlNotificationsApi implements NotificationsApi {
  // Using stub services since notification GraphQL operations are not yet generated
  private readonly listNotificationsGQL = new StubGraphQLService();
  private readonly userNotificationsGQL = new StubGraphQLService();
  private readonly markReadUserNotificationsGQL = new StubGraphQLService();
  private readonly viewBannerGQL = new StubGraphQLService();

  list(variables: ListNotificationsQueryVariables): Observable<unknown> {
    return this.listNotificationsGQL.fetch(variables, { fetchPolicy: 'network-only' });
  }

  markRead(variables: MarkReadUserNotificationsMutationVariables): Observable<unknown> {
    return this.markReadUserNotificationsGQL.mutate(variables);
  }

  notifications$(): Observable<unknown> {
    return this.userNotificationsGQL.subscribe({});
  }

  banner$(channel: Channel): Observable<BannerView[]> {
    return this.viewBannerGQL
      .fetch({ channel }, { fetchPolicy: 'network-only' })
      .pipe(
        map((res: any) => {
          const raw = res?.data?.viewBanner ?? [];
          return raw.map((b: any) => ({ ...b, read: false }) as BannerView);
        })
      );
  }
}


