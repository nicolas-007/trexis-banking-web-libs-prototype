import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Helper interceptor: add withCredentials for the gateway host
 * This ensures cookies are always sent to the gateway regardless of transport mode
 */
export const cookieCredsInterceptor: HttpInterceptorFn = (req, next) => {
  const isGateway = req.url.startsWith('https://gateway.dev.trexis.cloud');
  return next(isGateway ? req.clone({ withCredentials: true }) : req);
};


