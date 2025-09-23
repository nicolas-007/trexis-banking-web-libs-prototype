import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  OidcSecurityService,
  PublicEventsService,
  EventTypes,
} from 'angular-auth-oidc-client';
import { firstValueFrom, map, filter, shareReplay, take } from 'rxjs';
import type { IdpName, IdentityClient, TenantConfig, AuthTransport } from './types';
import { createPkcePair } from './pkce.util';
import { CookieSessionService } from './cookie-session.service';

@Injectable({ providedIn: 'root' })
export class IdentityFacade implements IdentityClient {
  private readonly oidc = inject(OidcSecurityService);
  private readonly events = inject(PublicEventsService);
  private readonly http = inject(HttpClient);
  private readonly session = inject(CookieSessionService);

  private activeIdp: IdpName = 'okta';
  private transport: AuthTransport = 'oidc';
  private tenant?: TenantConfig;
  private initResolved = false;

  private resolve!: () => void;
  public initDone = new Promise<void>((r) => (this.resolve = () => {
    if (!this.initResolved) {
      this.initResolved = true;
      r();
    }
  }));

  constructor() {
    console.log('🏠 [IdentityFacade] constructor called');
    
    // Global for MFEs and interceptor (no DI cycle)
    (window as any).__trexis_identity_client__ = this;
    console.log('🌐 [IdentityFacade] Made available globally');

    const configuredIdp = (window as any).__trexis_default_idp__;
    if (configuredIdp) {
      this.withIdp(configuredIdp);
    }

    // Resolve init for bearer when AAOC finishes;
    // Callback for cookie is independent (handled by CallbackComponent)
    this.events.registerForEvents().pipe(
      filter(e =>
        e.type === EventTypes.CheckingAuthFinished ||
        e.type === EventTypes.NewAuthenticationResult
      ),
      take(1),
      shareReplay(1),
    ).subscribe(() => {
      console.log('🎉 [IdentityFacade] Auth initialization complete (OIDC events)');
      this.markInitDone('oidc-events');
    });
  }

  /** ---- NEW ---- */
  private markInitDone(reason: string) {
    if (!this.initResolved) {
      console.log('ℹ️ [IdentityFacade] markInitDone ->', reason);
      this.resolve();
    }
  }

  /** called from APP_INITIALIZER */
  setTenantConfig(cfg: TenantConfig): void {
    this.tenant = cfg;
    // Determine transport from config
    this.transport = this.determineTransport(this.activeIdp);
    console.info('✅ [IdentityFacade] Tenant config set for IDP:', this.activeIdp, 'transport:', this.transport);

    // In COOKIE mode we do NOT run OIDC callback parsing, so resolve init now
    if (this.transport === 'cookie') {
      this.markInitDone('cookie-transport');
    }
  }

  withIdp(idp: IdpName): IdentityClient {
    const prev = this.activeIdp;
    this.activeIdp = idp;
    this.transport = this.determineTransport(idp);
    console.log('🔄 [IdentityFacade] withIdp() called - changing to', idp, 'from', prev, 'transport:', this.transport);
    return this;
  }

  private determineTransport(idp: IdpName): AuthTransport {
    const cfg = this.tenant?.idps?.[idp];
    if (!cfg) {
      // Fallback logic for when tenant config isn't loaded yet
      return idp === 'entra_cookie' ? 'cookie' : 'oidc';
    }
    
    // New structure: check transport field directly
    if (cfg.transport === 'cookie') return 'cookie';
    if (cfg.transport === 'oidc') return 'oidc';
    
    // Legacy structure: check session.transport
    if ((cfg as any).session?.transport === 'cookie') return 'cookie';
    
    // Default to oidc for token-based IDPs
    return 'oidc';
  }

  currentIdp(): IdpName { 
    return this.activeIdp; 
  }

  getActiveTransport(): AuthTransport { 
    return this.transport; 
  }

  getApiBase(): string | undefined {
    return this.tenant?.idps?.[this.activeIdp]?.apiBase;
  }

  getTenantConfigFor(idp: IdpName) {
    // return the raw JSON block you loaded earlier for this idp
    return this.tenant?.idps?.[idp] ?? null;
  }

  // New hybrid interface methods
  apiBase(): string | undefined {
    return this.getApiBase();
  }

  backendAuthBase(): string | undefined {
    return this.getApiBase(); // Same as apiBase for now
  }

  getCsrfToken(): string | null {
    return this.getCsrf();
  }

  setCsrfToken(t: string | null): void {
    if (t) {
      localStorage.setItem('csrfToken', t);
    } else {
      localStorage.removeItem('csrfToken');
    }
  }

  private idpCfg(idp: IdpName) {
    if (!this.tenant?.idps?.[idp]) throw new Error(`Tenant config missing for ${idp}`);
    return this.tenant.idps[idp]!;
  }

  async login(opts?: { redirectPath?: string; prompt?: 'login'|'none'|'consent'|'select_account' }): Promise<void> {
    console.log('🔐 [IdentityFacade] login() called with activeIdp:', this.activeIdp, 'transport:', this.transport);
    
    if (opts?.redirectPath) sessionStorage.setItem('post_login_url', opts.redirectPath);

    if (this.transport === 'cookie') {
      return this.cookieLogin(opts);
    }

    const customParams: Record<string,string> = {};
    if (opts?.prompt) customParams['prompt'] = opts.prompt;
    this.oidc.authorize(this.activeIdp, { customParams });
  }

  /** Cookie login = build Azure authorize URL + PKCE by ourselves */
  private async cookieLogin(opts?: { prompt?: 'login'|'none'|'consent'|'select_account' }) {
    console.log('🍪 [IdentityFacade] Starting cookie login with PKCE');
    
    const cfg = this.idpCfg('entra_cookie');
    const origin = document.location.origin;
    const redirectUri = (cfg.redirectUri || '').replace('{{origin}}', origin);
    const scope = cfg.scope || 'openid profile email offline_access';
    const tenantAuthorize = cfg.issuer.replace(/\/v2\.0\/?$/, '') + '/oauth2/v2.0/authorize';

    // PKCE
    const { verifier, challenge } = await createPkcePair();
    sessionStorage.setItem('pkce_verifier_entra_cookie', verifier);
    const state = crypto.randomUUID().replace(/-/g, '');
    sessionStorage.setItem('state_entra_cookie', state);

    console.log('🔐 [IdentityFacade] Generated PKCE challenge and state');

    const qp = new URLSearchParams({
      client_id: cfg.clientId,
      response_type: 'code',
      redirect_uri: redirectUri,
      scope,
      code_challenge: challenge,
      code_challenge_method: 'S256',
      state,
      nonce: crypto.randomUUID().replace(/-/g, ''),
    });
    if (opts?.prompt) qp.set('prompt', opts.prompt);

    const url = `${tenantAuthorize}?${qp.toString()}`;
    console.log('🚀 [IdentityFacade] Redirecting to Azure:', url);
    window.location.assign(url);
  }

  async logout(): Promise<void> {
    console.log('🚪 [IdentityFacade] logout() called for transport:', this.transport);
    
    if (this.transport === 'cookie') {
      // best-effort: clear CSRF and tell backend to clear cookies
      const csrf = localStorage.getItem('csrfToken');
      try {
        const apiBase = this.getApiBase();
        if (apiBase) {
           await firstValueFrom(this.http.post(apiBase + '/auth/logout', null, {
             headers: csrf ? { 'X-Csrf-Token': csrf } : undefined,
             withCredentials: true,
           }));
        }
      } catch (e) {
        console.warn('⚠️ [IdentityFacade] Backend logout failed:', e);
      }
      localStorage.removeItem('csrfToken');
      sessionStorage.removeItem('pkce_verifier_entra_cookie');
      sessionStorage.removeItem('state_entra_cookie');
      return;
    }
    
    try { 
      await firstValueFrom(this.oidc.logoffAndRevokeTokens(this.activeIdp)); 
    } catch (e) {
      console.warn('⚠️ [IdentityFacade] OIDC logout failed:', e);
    }
  }

  async isAuthenticated(): Promise<boolean> {
    if (this.transport === 'cookie') {
      // If we have a valid session CSRF from the callback, consider authenticated without hitting backend immediately
      if (this.session.isValid) return true;
      return await this.cookieSessionValid();
    }
    return firstValueFrom(this.oidc.isAuthenticated(this.activeIdp));
  }

  async getAccessToken(): Promise<string|null> {
    if (this.transport === 'cookie') return null;
    try { return await firstValueFrom(this.oidc.getAccessToken(this.activeIdp)); }
    catch { return null; }
  }

  async getIdToken(): Promise<string|null> {
    if (this.transport === 'cookie') return null;
    try { return await firstValueFrom(this.oidc.getIdToken(this.activeIdp)); }
    catch { return null; }
  }

  async getUser<T extends object = any>(): Promise<T|null> {
    if (this.transport === 'cookie') return null;
    return firstValueFrom(this.oidc.getUserData(this.activeIdp).pipe(map(u => (u as T) ?? null)));
  }

  /** Validate/refresh cookie session */
  async cookieSessionValid(): Promise<boolean> {
    try {
      const apiBase = this.getApiBase();
      if (!apiBase) return false;

      // If we have a scheduled/valid session, do not call backend here
      if (this.session.isValid) return true;

      // Fallback: use stored CSRF if present and validate once
      const csrf = localStorage.getItem('csrfToken');
      if (!csrf) return false;

      await firstValueFrom(this.http.post(apiBase + '/auth/refresh', null, {
        headers: { 'X-Csrf-Token': csrf },
        withCredentials: true,
      }));
      return true;
    } catch {
      return false;
    }
  }

  onAuthStateChanged(cb: (e: { idp: IdpName; authenticated: boolean }) => void): () => void {
    const sub = this.events.registerForEvents().subscribe(async e => {
      if (
        e.type === EventTypes.NewAuthenticationResult ||
        e.type === EventTypes.TokenExpired ||
        e.type === EventTypes.IdTokenExpired
      ) cb({ idp: this.activeIdp, authenticated: await this.isAuthenticated() });
    });
    return () => sub.unsubscribe();
  }

  // Legacy methods for backward compatibility
  storeCsrf(token: string, expiresInSec: number): void {
    localStorage.setItem('csrfToken', token);
    console.log('✅ [IdentityFacade] CSRF token stored, expires in:', expiresInSec, 'seconds');
  }

  getCsrf(): string | null { 
    return localStorage.getItem('csrfToken'); 
  }

  clearLocalTokens(): void {
    // This is handled by the pure cookie flow - no local tokens to clear
    console.log('🧹 [IdentityFacade] clearLocalTokens called (no-op for cookie transport)');
  }

  startCookieRefreshTimer(): void {
    // This is handled by cookieSessionValid() calls from the guard
    console.log('⏰ [IdentityFacade] startCookieRefreshTimer called (handled by guard refresh calls)');
  }
}