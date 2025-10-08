import { InjectionToken } from '@angular/core';

export interface TelemetryClient {
  logError(error: unknown, severity?: number): void;
  logEvent(name: string, properties?: Record<string, any>): void;
}

export const TELEMETRY = new InjectionToken<TelemetryClient>('TELEMETRY');

export interface AppInsightsConfig {
  instrumentationKey: string;
  enableAutoRouteTracking?: boolean;
  disableFetchTracking?: boolean;
  disableAjaxTracking?: boolean;
}


