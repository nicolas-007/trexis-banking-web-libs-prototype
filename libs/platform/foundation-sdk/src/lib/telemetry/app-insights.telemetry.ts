import { Provider } from '@angular/core';
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { TELEMETRY, TelemetryClient, AppInsightsConfig } from './telemetry.tokens';

export function provideAppInsightsTelemetry(cfg: AppInsightsConfig): Provider[] {
  return [
    {
      provide: TELEMETRY,
      useFactory: (): TelemetryClient => {
        const appInsights = new ApplicationInsights({
          config: {
            instrumentationKey: cfg.instrumentationKey,
            enableAutoRouteTracking: cfg.enableAutoRouteTracking ?? true,
            disableFetchTracking: cfg.disableFetchTracking ?? false,
            disableAjaxTracking: cfg.disableAjaxTracking ?? false,
          },
        });
        appInsights.loadAppInsights();
        return {
          logError: (error: unknown, severity = 3) =>
            appInsights.trackException({ exception: error as any, severityLevel: severity }),
          logEvent: (name: string, properties?: Record<string, any>) =>
            appInsights.trackEvent({ name }, properties),
        };
      },
    },
  ];
}


