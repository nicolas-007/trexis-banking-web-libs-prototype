import { Provider } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { GatewayInterceptor } from './gateway.interceptor';

/** Registers the REST gateway interceptor (requires provideHttpClient(withInterceptorsFromDi())). */
export function provideFoundationGateway(): Provider[] {
  return [{ provide: HTTP_INTERCEPTORS, useClass: GatewayInterceptor, multi: true }];
}


