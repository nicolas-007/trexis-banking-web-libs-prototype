import { InjectionToken, Provider } from '@angular/core';

export type AccessTokenProvider = () => string | null | undefined;
export type SessionIdProvider  = () => string | null | undefined;

export interface FoundationSdkConfig {
  rest?: {
    gatewayUrls: string[];                 // URLs that must receive Authorization headers
    excludedUrls?: string[];               // substrings to skip
    getAccessToken: AccessTokenProvider;   // where to read the bearer token
    getSessionId?: SessionIdProvider;      // optional session id header (X-Session-ID)
  };
  entitlements?: {
    isEmployeeApp?: boolean;               // switch queries/user vs employee
    pollIntervalMs?: number;               // fallback when subscriptions fail
    accessDeniedRoute?: string;            // default redirect when guard blocks navigation
  };
  featureFlags?: {
    pollIntervalMs?: number;               // fallback when subscriptions fail
  };
}

export const FOUNDATION_SDK_CONFIG = new InjectionToken<FoundationSdkConfig>('FOUNDATION_SDK_CONFIG');

export function provideFoundationSdk(config: FoundationSdkConfig): Provider[] {
  return [{ provide: FOUNDATION_SDK_CONFIG, useValue: config }];
}


