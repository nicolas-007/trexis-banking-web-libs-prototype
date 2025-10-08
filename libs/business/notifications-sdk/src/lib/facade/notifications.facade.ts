import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NOTIFICATIONS_API, NotificationsApi } from '../ports/notifications.api';
import type {
  ListNotificationsQueryVariables,
  MarkReadUserNotificationsMutationVariables,
  Channel,
} from '../data-access/notifications.graphql.adapter';
import { BannerView } from '../models/notifications.models';

@Injectable({ providedIn: 'root' })
export class NotificationsFacade {
  private readonly api = inject(NOTIFICATIONS_API);

  list(variables: ListNotificationsQueryVariables): Observable<unknown> {
    return this.api.list(variables);
  }

  markRead(variables: MarkReadUserNotificationsMutationVariables): Observable<unknown> {
    return this.api.markRead(variables);
  }

  notifications$(): Observable<unknown> {
    return this.api.notifications$();
  }

  banner$(channel: Channel): Observable<BannerView[]> {
    return this.api.banner$(channel);
  }
}


