import { Injectable, InjectionToken, Provider } from '@angular/core';

export interface AuthTokenProvider {
  getAccessToken(scopes?: string[]): Promise<string | null>;
  getIdToken?(): Promise<string | null>;
  onTokenChanged?(cb: (token: string | null) => void): () => void;
}

export const AUTH_TOKEN_PROVIDER = new InjectionToken<AuthTokenProvider>('AUTH_TOKEN_PROVIDER');

@Injectable({ providedIn: 'root' })
export class NoopAuthTokenProvider implements AuthTokenProvider {
  private token: string | null = 'dev-token';
  async getAccessToken() { return this.token; }
  async getIdToken() { return this.token; }
  onTokenChanged(cb: (t: string | null) => void) { cb(this.token); return () => void 0; }
}

export function provideNoopAuthTokenProvider(): Provider {
  return { provide: AUTH_TOKEN_PROVIDER, useExisting: NoopAuthTokenProvider };
}
