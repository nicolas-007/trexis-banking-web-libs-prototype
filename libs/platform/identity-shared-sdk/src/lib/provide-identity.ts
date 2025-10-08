import { inject, APP_INITIALIZER, EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  provideAuth,
  StsConfigLoader,
  OpenIdConfiguration,
  LogLevel,
  PublicEventsService,
  OidcSecurityService,
} from 'angular-auth-oidc-client';
import { map, catchError, tap, shareReplay } from 'rxjs/operators';
import { firstValueFrom, throwError } from 'rxjs';
import type { IdpName, TenantConfig } from './types';
import { IdentityFacade } from './identity.facade';

function toOpenIdConfig(idp: IdpName, base: NonNullable<TenantConfig['idps'][IdpName]>): OpenIdConfiguration {
  const origin = document.location.origin;
  const isTransmit = idp === 'transmit';

  const redirectUrl = String(base.redirectUri || '').replace('{{origin}}', origin);
  const postLogoutRedirectUri = String(base.postLogoutRedirectUri || base.redirectUri || '').replace('{{origin}}', origin);
  const scope = base.scope || 'openid profile email offline_access';

  return {
    configId: idp,
    authority: base.issuer,
    authWellknownUrlSuffix: isTransmit ? '/oidc/.well-known/openid-configuration' : '/.well-known/openid-configuration',
    redirectUrl,
    postLogoutRedirectUri,
    clientId: base.clientId,
    responseType: 'code',
    scope,

    useRefreshToken: true,
    silentRenew: true,
    renewTimeBeforeTokenExpiresInSeconds: 30,

    disableRefreshIdTokenAuthTimeValidation: idp === 'entra' || idp === 'entra_cookie',
    maxIdTokenIatOffsetAllowedInSeconds: (idp === 'entra' || idp === 'entra_cookie') ? 600 : 60,
    logLevel: (idp === 'entra' || idp === 'entra_cookie') ? LogLevel.Debug : LogLevel.Error,

    customParamsAuthRequest: base.customAuthParams,
    customParamsCodeRequest: base.customTokenParams,

    secureRoutes: base.apiBase ? [base.apiBase] : [],
  };
}

class MultiConfigLoader implements StsConfigLoader {
  constructor(private http: HttpClient, private url: string) {
  }
  private resolved(url: string): string { return new URL(url, document.baseURI).toString(); }

  loadConfigs() {
    const resolvedUrl = this.resolved(this.url);

    const obs = this.http.get<TenantConfig>(resolvedUrl).pipe(
      map(cfg => {
        if (!cfg?.idps) throw new Error(`Invalid tenant config at ${resolvedUrl}`);
            const ids: IdpName[] = ['okta', 'keycloak', 'entra', 'transmit']; // no 'entra_cookie' here
        const out = ids
          .map(id => cfg.idps[id] ? toOpenIdConfig(id, cfg.idps[id]!) : null)
          .filter((x): x is OpenIdConfiguration => !!x);
        return out;
      }),
      catchError(err => {
        return throwError(() => err);
      }),
      shareReplay(1)
    );

    return obs;
  }
}

export function provideIdentitySdk(opts: { configUrl: string; defaultIdp?: IdpName }): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideAuth({
      loader: {
        provide: StsConfigLoader,
        useFactory: () => new MultiConfigLoader(inject(HttpClient), opts.configUrl),
      },
    }),

    IdentityFacade,

    {
      provide: APP_INITIALIZER,
      multi: true,
      useFactory: () => {
        const http = inject(HttpClient);
        const facade = inject(IdentityFacade);
        const events = inject(PublicEventsService);
        const oidc = inject(OidcSecurityService);

        // Global accessibility for MFEs & interceptor
        (window as any).__trexis_identity_client__ = facade;

        // Set default IDP early
        if (opts.defaultIdp) {
          facade.withIdp(opts.defaultIdp);
          (window as any).__trexis_default_idp__ = opts.defaultIdp;
        }

        // Keep event bus alive
        events.registerForEvents().subscribe();

        // Load tenant config (for apiBase and cookie transport info)
        return async () => {
          // Clean any stale "authing" lock on a fresh boot
          sessionStorage.removeItem('__trexis_authing__');
          sessionStorage.removeItem('__trexis_authing_ts__');
          
          try {
            const cfg = await firstValueFrom(http.get<TenantConfig>(opts.configUrl));
            facade.setTenantConfig(cfg);
          } catch (e) {
          }

          try {
            // Only let the OIDC lib parse callbacks for BEARER configs
            if (facade.getActiveTransport?.() === 'cookie') {
              return;
            }
            const result = await firstValueFrom(oidc.checkAuthMultiple(window.location.href));
          } catch (e) {
          }
        };
      },
    },
  ]);
}