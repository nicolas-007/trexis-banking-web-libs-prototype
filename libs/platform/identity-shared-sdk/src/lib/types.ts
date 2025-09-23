export type IdpName = 'okta' | 'keycloak' | 'entra' | 'entra_cookie' | 'transmit';
export type AuthTransport = 'oidc' | 'cookie';            // (you can add 'auto' later if you like)

export type IdpConfig = {
  issuer: string;
  clientId: string;
  redirectUri: string;
  postLogoutRedirectUri?: string;
  scope?: string;
  customAuthParams?: Record<string, string>;
  customTokenParams?: Record<string, string>;
  apiBase?: string;

  // choose how this IDP should work
  transport?: AuthTransport; // 'oidc' (default) or 'cookie'

  // cookie-specific knobs
  cookie?: {
    callbackPath?: string;            // default: '/auth/callback'
    refreshPath?: string;             // default: '/auth/refresh'
    attachBearerToApi?: boolean;      // if a Bearer token exists, also send it with cookies (default false)
  };
};

// 👇 Back-compat for files that import `IdpJson`
export type IdpJson = IdpConfig;

export type TenantConfig = {
  tenant?: string;
  defaultIdp: IdpName;
  idps: Partial<Record<IdpName, IdpConfig>>;
};

export interface IdentityClient {
  initDone: Promise<void>;
  withIdp(idp: IdpName): IdentityClient;
  currentIdp(): IdpName;

  login(opts?: { redirectPath?: string; prompt?: 'login'|'none'|'consent'|'select_account' }): Promise<void>;
  logout(): Promise<void>;

  isAuthenticated(): Promise<boolean>;      // Bearer session (SPA tokens)
  getAccessToken(): Promise<string|null>;
  getIdToken(): Promise<string|null>;
  getUser<T extends object = any>(): Promise<T|null>;

  // transport helpers
  getActiveTransport(): AuthTransport;
  apiBase?(): string | undefined;
  backendAuthBase?(): string | undefined;
  cookieSessionValid?(): Promise<boolean>;  // <-- async
  getCsrfToken?(): string | null;
  setCsrfToken?(t: string | null): void;

  onAuthStateChanged(cb: (e: { idp: IdpName; authenticated: boolean }) => void): () => void;

  // Legacy helpers for backward compatibility
  setTenantConfig(cfg: TenantConfig): void;
  getApiBase(): string | undefined;
  getTenantConfigFor(idp: IdpName): IdpConfig | null;
  storeCsrf(token: string, expiresInSec: number): void;
  getCsrf(): string | null;
  clearLocalTokens(): void;
  startCookieRefreshTimer(): void;
}