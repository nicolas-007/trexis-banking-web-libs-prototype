import { HttpInterceptorFn } from '@angular/common/http';
import { from } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import type { IdentityClient } from './types';

export const identityAuthInterceptor: HttpInterceptorFn = (req, next) => {
  // Never touch the tenant file or static assets
  if (req.url.includes('/assets/tenant-config.json') || req.url.startsWith('data:')) {
    return next(req);
  }

  const id = (window as any).__trexis_identity_client__ as IdentityClient | undefined;
  if (!id) return next(req);

  // Do not auto-attach Bearer on the auth endpoints;
  // the CallbackComponent handles the special-case 401→Bearer retry itself.
  const isAuthEndpoint = /\/auth\/(callback|refresh)\b/.test(req.url);

  return from(id.initDone).pipe(
    switchMap(async () => {
      const apiBase   = id.apiBase?.() ?? id.getApiBase?.() ?? '';
      const authBase  = id.backendAuthBase?.() ?? apiBase;
      const transport = id.getActiveTransport?.() ?? 'oidc';
      const cfgAny    = (id as any).tenant?.idps?.[id.currentIdp?.()];
      const attachBearerToo = !!cfgAny?.cookie?.attachBearerToApi;

      console.log('🔄 [AuthInterceptor] Processing request:', req.url);
      console.log('🔄 [AuthInterceptor] Transport:', transport, 'Auth endpoint:', isAuthEndpoint);

      // add cookies for any gateway/API call
      const looksLikeApi =
        (apiBase && req.url.startsWith(apiBase)) ||
        (authBase && req.url.startsWith(authBase)) ||
        req.url.includes('/auth/');

      let nextReq = req;
      if (looksLikeApi) {
        nextReq = nextReq.clone({ withCredentials: true });
        console.log('🍪 [AuthInterceptor] Added withCredentials for API call');
      }

      // If we *have* a token, we can add Bearer (hybrid). Never add to auth endpoints here.
      if (!isAuthEndpoint) {
        const token = await id.getAccessToken();
        const shouldAttach =
          !!token &&
          (transport === 'oidc' || attachBearerToo); // in cookie mode, only if explicitly allowed

        if (shouldAttach) {
          nextReq = nextReq.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
          console.log('🎫 [AuthInterceptor] Added Bearer token');
        } else if (token && transport === 'cookie' && !attachBearerToo) {
          console.log('🍪 [AuthInterceptor] Cookie mode - skipping Bearer token (attachBearerToApi: false)');
        }
      } else {
        console.log('🔒 [AuthInterceptor] Auth endpoint - skipping Bearer token');
      }

      return next(nextReq);
    }),
    switchMap(x => x)
  );
};

// Backward compatibility
export const authInterceptor = identityAuthInterceptor;