import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { BannerView } from '../models/notifications.models';

/**
 * Port interface consumed by the facade.
 * Keep it framework-agnostic and independent of concrete GraphQL types.
 * Variables/results are `unknown` by design; the GraphQL adapter narrows them.
 */
export interface NotificationsApi {
  list(variables: unknown): Observable<unknown>;
  markRead(variables: unknown): Observable<unknown>;
  notifications$(): Observable<unknown>;
  banner$(channel: unknown): Observable<BannerView[]>;
}

export const NOTIFICATIONS_API = new InjectionToken<NotificationsApi>('NOTIFICATIONS_API');


