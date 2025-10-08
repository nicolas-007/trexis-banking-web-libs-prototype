import { Injectable, inject } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FOUNDATION_SDK_CONFIG } from '../config';

/**
 * Adds Authorization / X-Session-ID headers to REST calls that match configured gateway URLs.
 * Host must register: provideHttpClient(withInterceptorsFromDi()) and provideFoundationGateway().
 */
@Injectable()
export class GatewayInterceptor implements HttpInterceptor {
  private readonly cfg = inject(FOUNDATION_SDK_CONFIG, { optional: true });

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const restCfg = this.cfg?.rest;
    if (!restCfg) return next.handle(req);

    const { gatewayUrls, excludedUrls = [], getAccessToken, getSessionId } = restCfg;
    if (!gatewayUrls?.length || !getAccessToken) return next.handle(req);

    if (excludedUrls.some((frag) => frag && req.url.includes(frag))) {
      return next.handle(req);
    }
    const matchesGateway = gatewayUrls.some((u) => u && req.url.startsWith(u));
    if (!matchesGateway) return next.handle(req);

    const token = getAccessToken() ?? undefined;
    if (!token) return next.handle(req);

    const sessionId = getSessionId?.();
    const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
    if (sessionId) headers['X-Session-ID'] = sessionId;

    return next.handle(req.clone({ setHeaders: headers }));
  }
}


