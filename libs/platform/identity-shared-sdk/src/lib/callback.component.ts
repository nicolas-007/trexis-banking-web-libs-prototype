import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { IdentityFacade } from './identity.facade';
import { clearAuthLock } from './auth.guard';
import { CookieSessionService } from './cookie-session.service';

@Component({
  standalone: true,
  selector: 'auth-callback',
  template: `
    <div style="margin:2rem">
      <p>Signing you in…</p>
      <p style="font-size:0.8em; color:#666;">Processing authentication callback...</p>
    </div>
  `
})
export class CallbackComponent implements OnInit {
  private router = inject(Router);
  private http   = inject(HttpClient);
  private id     = inject(IdentityFacade);
  private session = inject(CookieSessionService);

  async ngOnInit() {

    // Only run once per page-load (avoid re-using the code)
    const already = sessionStorage.getItem('__cookie_cb_done__');
    if (already === '1') {
      await this.finish('/');
      return;
    }

    // Parse query params from /auth/callback?code=...&state=...
    const url = new URL(window.location.href);
    const code  = url.searchParams.get('code');
    const state = url.searchParams.get('state');


    // If we're not in the cookie transport, just let the OIDC lib finish
    if (this.id.getActiveTransport() !== 'cookie') {
      await this.finish('/');
      return;
    }

    // Look up the IDP block so we can get redirectUri/clientId/apiBase
    const cfg = this.id.getTenantConfigFor('entra_cookie'); // maps to your cookie entry
    if (!cfg) {
      await this.finish('/');
      return;
    }


    // Get PKCE verifier from our custom storage
    const codeVerifier = sessionStorage.getItem('pkce_verifier_entra_cookie');
    const expectedState = sessionStorage.getItem('state_entra_cookie');

    if (!code || !codeVerifier) {
      await this.finish('/');
      return;
    }

    if (state !== expectedState) {
      await this.finish('/');
      return;
    }


    // Build URL-encoded body exactly like Azure's token endpoint expects
    const redirectUri = cfg.redirectUri.replace('{{origin}}', location.origin);
    const backendCallbackUrl = (cfg as any)?.session?.backendCallbackUrl || `${cfg.apiBase}/auth/callback`;

    const form = new HttpParams({
      fromObject: {
        provider: 'entra',                              // backend expects 'entra'
        grant_type: 'authorization_code',
        client_id: cfg.clientId,
        redirect_uri: redirectUri,                      // MUST match Azure app registration
        code_verifier: codeVerifier,
        code,
        ...(state ? { state } : {})                     // send state if you have it
      }
    });

    try {
      const response: any = await this.http.post(
        backendCallbackUrl,
        form.toString(),
        {
          headers: new HttpHeaders()
            .set('Content-Type', 'application/x-www-form-urlencoded')
            .set('X-Requested-With', 'XMLHttpRequest'),
          withCredentials: true // accept HttpOnly cookies
        }
      ).toPromise();


      // Mark done so we never reuse the code
      sessionStorage.setItem('__cookie_cb_done__', '1');

      // Store CSRF token if provided and schedule refresh using session service
      if (response && typeof response === 'object' && 'csrfToken' in response) {
        const sessCfg: any = (cfg as any)?.session || {};
        const expiresIn: number = (response.expiresIn as number) ?? (response.expires_in as number) ?? 3600;
        const refreshUrl: string = sessCfg.backendRefreshUrl || `${cfg.apiBase}/auth/refresh`;
        const csrfHeaderName: string = (sessCfg.csrfHeaderName || 'X-Csrf-Token');
        const skewSeconds: number = Number(sessCfg.skewSeconds ?? 30);

        this.session.set(response.csrfToken as string, expiresIn);
        this.session.scheduleRefresh({ url: refreshUrl, csrfHeaderName, skewSeconds });
        this.id.storeCsrf(response.csrfToken as string, expiresIn);
      }

      // Backend has stored access/refresh as HttpOnly cookies

      // If backend also returned tokens explicitly, set cookie names expected by refresh flow.
      // Only do this for entra_cookie transport.
      const accessToken = response?.accessToken || response?.access_token;
      const refreshToken = response?.refreshToken || response?.refresh_token;
      if (accessToken) {
        try {
          document.cookie = `txb_access_token=${encodeURIComponent(accessToken)}; Path=/; SameSite=None; Secure`;
        } catch (e) {
        }
      }
      if (refreshToken) {
        try {
          document.cookie = `refresh_token=${encodeURIComponent(refreshToken)}; Path=/; SameSite=None; Secure`;
        } catch (e) {
        }
      }

      await this.finish('/');
    } catch (err: any) {
      // Swallow errors and proceed; backend handled cookie issuance
      // Do NOT try to exchange the code with Azure here; it will consume the code
      await this.finish('/');
    }
  }

  private async finish(dest: string) {
    // Clear auth lock
    clearAuthLock();

    // Clean up session storage
    sessionStorage.removeItem('pkce_verifier_entra_cookie');
    sessionStorage.removeItem('state_entra_cookie');

    const to = sessionStorage.getItem('post_login_url') || dest;

    try {
      await this.router.navigateByUrl(to);
    } catch (error) {
      await this.router.navigateByUrl('/');
    }
  }
}
