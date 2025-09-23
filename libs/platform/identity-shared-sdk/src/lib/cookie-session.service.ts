import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

type RefreshOpts = { url: string; csrfHeaderName: string; skewSeconds: number };

@Injectable({ providedIn: 'root' })
export class CookieSessionService {
  private http = inject(HttpClient);
  private TKEY = 'trexis.csrfToken';
  private EKEY = 'trexis.csrfExpiresAt';
  private timer?: any;

  set(token: string, expiresInSec: number) {
    sessionStorage.setItem(this.TKEY, token);
    sessionStorage.setItem(this.EKEY, String(Date.now() + expiresInSec * 1000));
  }
  clear() {
    sessionStorage.removeItem(this.TKEY);
    sessionStorage.removeItem(this.EKEY);
    if (this.timer) clearTimeout(this.timer);
  }
  get token(): string | null { return sessionStorage.getItem(this.TKEY); }
  get expiresAt(): number { return Number(sessionStorage.getItem(this.EKEY) || '0'); }
  get isValid(): boolean { return !!this.token && Date.now() < this.expiresAt; }

  scheduleRefresh(opts: RefreshOpts) {
    if (!this.token || !this.expiresAt) return;
    if (this.timer) clearTimeout(this.timer);
    const delay = Math.max(0, this.expiresAt - Date.now() - (opts.skewSeconds ?? 30) * 1000);
    this.timer = setTimeout(() => this.refreshNow(opts), delay);
  }

  async refreshNow(opts: RefreshOpts) {
    const csrf = this.token;
    if (!csrf) return;

    const headers = new HttpHeaders({ [opts.csrfHeaderName]: csrf });
    try {
      const res = await this.http.post<{ csrfToken: string; expiresIn: number }>(
        opts.url, {}, { withCredentials: true, headers }
      ).toPromise();

      if (res?.csrfToken && res?.expiresIn) {
        this.set(res.csrfToken, res.expiresIn);
        this.scheduleRefresh(opts);
        console.info('[CookieSession] refreshed');
      } else {
        console.warn('[CookieSession] refresh response missing fields', res);
      }
    } catch (e) {
      console.error('[CookieSession] refresh failed', e);
    }
  }
}