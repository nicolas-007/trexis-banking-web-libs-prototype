## treXis Foundation SDK

Publishable Angular library that centralizes platform primitives for treXis applications:

- REST gateway HTTP interceptor (adds Authorization/X-Session-ID)
- Entitlements (facade, structural directive, route guard)
- Feature Flags (framework-agnostic facade via DI token, structural directive, route guard, ready resolver)

Works with Angular standalone providers and is decoupled from app-level environment code.

### Package name
`@treXis/platform/foundation-sdk`

### Peer dependencies
- `@angular/core` (v16–v20)
- `@angular/common` (v16–v20)
- `rxjs` (v7)
- `@treXis/platform/api-client-graphql-shared-sdk` (for Entitlements and the example Feature Flags wiring)


## Installation and build

Build the library with Nx:

```bash
npx nx build foundation-sdk
```

If you consume the Entitlements facade, also build the GraphQL SDK in your workspace:

```bash
npx nx build api-client-graphql-shared-sdk
```


## Quick start (host app)

Add the providers in your application bootstrap (e.g., `main.ts`):

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import {
  provideFoundationSdk,
  provideFoundationGateway,
  EntitlementsFacade,
  FeatureFlagsFacade,
  FEATURE_FLAGS_API
} from '@treXis/platform/foundation-sdk';
import { map } from 'rxjs/operators';
import { GetTenantFeatureFlagsGQL, FeatureFlagChangedGQL } from '@treXis/platform/api-client-graphql-shared-sdk';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(withInterceptorsFromDi()),

    // Foundation SDK runtime config
    provideFoundationSdk({
      rest: {
        gatewayUrls: ['https://gateway.dev.treXis.cloud/'],
        excludedUrls: ['enrollment/accept-invite'],
        // Get tokens from IdentityFacade (in-memory, not localStorage)
        getAccessToken: () => inject(IdentityFacade).getAccessToken(),
        getSessionId: () => inject(IdentityFacade).getSessionId()
      },
      entitlements: {
        isEmployeeApp: false,
        pollIntervalMs: 30_000,
        accessDeniedRoute: '/access-denied'
      },
      featureFlags: { pollIntervalMs: 30 * 60 * 1000 }
    }),

    // REST gateway interceptor
    ...provideFoundationGateway(),

    // Feature Flags: host-provided API (uses GraphQL SDK here)
    {
      provide: FEATURE_FLAGS_API,
      useFactory: (list: GetTenantFeatureFlagsGQL, changed: FeatureFlagChangedGQL) => ({
        list: () => list.fetch().pipe(
          map((r: any) => (r?.data?.getTenantFeatureFlags?.featureFlags ?? []).filter(Boolean))
        ),
        changes$: changed.subscribe().pipe(
          map((r: any) => (r?.data?.featureFlagChanged ?? []).filter(Boolean))
        )
      }),
      deps: [GetTenantFeatureFlagsGQL, FeatureFlagChangedGQL]
    }
  ]
}).then((ref) => {
  // Optional: initialize facades at bootstrap
  ref.injector.get(EntitlementsFacade).init();
  ref.injector.get(FeatureFlagsFacade).init();
});
```


## REST gateway interceptor

The SDK includes an HTTP interceptor that adds `Authorization: Bearer <token>` and optional `X-Session-ID` headers for requests targeting configured gateway URLs.

Setup:
- Ensure your app uses `provideHttpClient(withInterceptorsFromDi())`
- Add `...provideFoundationGateway()` to register the interceptor
- Provide `provideFoundationSdk({ rest: { ... }})` with:
  - `gatewayUrls: string[]` – URLs to include headers for (prefix match)
  - `excludedUrls?: string[]` – request URL substrings to skip
  - `getAccessToken: () => string | null | undefined` – **Get from IdentityFacade, NOT localStorage**
  - `getSessionId?: () => string | null | undefined` – **Get from IdentityFacade, NOT localStorage**

**Important:** Tokens are stored **in-memory** by the Identity SDK for security. Access them via `IdentityFacade`:

```ts
import { IdentityFacade } from '@trexis/platform-identity-shared-sdk';

provideFoundationSdk({
  rest: {
    gatewayUrls: ['https://gateway.dev.treXis.cloud/'],
    getAccessToken: () => inject(IdentityFacade).getAccessToken(),
    getSessionId: () => inject(IdentityFacade).getSessionId()
  }
})
```


## Entitlements

Feature set:
- `EntitlementsFacade` – loads and transforms entitlements; exposes a `has()` API and signals
- `TrexEntitlementDirective` – structural directive `*trexEntitlement` for templates
- `EntitlementsGuard` – route guard supporting redirects

Initialization:

```ts
ref.injector.get(EntitlementsFacade).init();
```

Expression format for `has()` and the directive/guard:

```
<category>.<PRIVILEGE>.<type>.<value>
```

- Privileges supported: `READ`, `LIST`, `CREATE`, `UPDATE`, `DELETE`, `APPROVE`, `CANCEL`
- Whitespace is stripped from category/value/type before comparison
- You may combine conditions using `AND`/`OR` and negate with `!` when using `has()` (space‑separated tokens)

Programmatic check:

```ts
const allowed = await entitlementsFacade.has('ACCOUNTS.READ.CHECKING.1234');
```

Structural directive:

```html
<button *trexEntitlement="'ACCOUNTS.READ.CHECKING.1234'">View</button>
<div *trexEntitlement="'ADMIN.READ.USER.*'; else noAccess">...</div>
<ng-template #noAccess>Not allowed</ng-template>
```

Route guard:

```ts
import { EntitlementsGuard } from '@treXis/platform/foundation-sdk';

{
  path: 'admin',
  canActivate: [EntitlementsGuard],
  data: { entitlements: 'ADMIN.READ.USER.*', redirectTo: '/access-denied' }
}
```

Configuration options:
- `entitlements.isEmployeeApp?: boolean` – switch between user vs employee queries
- `entitlements.pollIntervalMs?: number` – polling interval used as a fallback when subscriptions fail
- `entitlements.accessDeniedRoute?: string` – default redirect for the guard when access is denied


## Feature Flags

Feature set:
- `FeatureFlagsFacade` – reads flags via a host‑provided `FEATURE_FLAGS_API` token; exposes signals, observable streams, and snapshot helpers
- `TrexFlagDirective` – structural directive `*trexFlag` for templates
- `FeatureFlagGuard` – route guard (supports single or multiple flags with `any`/`all`)
- `FeatureFlagReadyResolver` – waits for the initial flag load before route activation

Provide the API in the host (example using GraphQL SDK):

```ts
import { FEATURE_FLAGS_API } from '@treXis/platform/foundation-sdk';
import { GetTenantFeatureFlagsGQL, FeatureFlagChangedGQL } from '@treXis/platform/api-client-graphql-shared-sdk';
import { map } from 'rxjs/operators';

{
  provide: FEATURE_FLAGS_API,
  useFactory: (list: GetTenantFeatureFlagsGQL, changed: FeatureFlagChangedGQL) => ({
    list: () => list.fetch().pipe(
      map((r: any) => (r?.data?.getTenantFeatureFlags?.featureFlags ?? []).filter(Boolean))
    ),
    changes$: changed.subscribe().pipe(
      map((r: any) => (r?.data?.featureFlagChanged ?? []).filter(Boolean))
    )
  }),
  deps: [GetTenantFeatureFlagsGQL, FeatureFlagChangedGQL]
}
```

Initialize once (bootstrap or via the ready resolver):

```ts
ref.injector.get(FeatureFlagsFacade).init();
```

Structural directive:

```html
<section *trexFlag="'manage-accounts'"> ... </section>
<section *trexFlag="['a','b']; mode: 'any'"> ... </section>
<section *trexFlag="'!beta'"> ... </section>
```

Guard and resolver:

```ts
import { FeatureFlagGuard, FeatureFlagReadyResolver } from '@treXis/platform/foundation-sdk';

{
  path: '',
  resolve: { flagsReady: FeatureFlagReadyResolver },
  children: [
    {
      path: 'move-money',
      canActivate: [FeatureFlagGuard],
      data: {
        featureFlag: 'move-money-internal-transfer',
        redirectTo: '/feature-unavailable'
      },
      loadComponent: () => import('./move-money/feature.component').then(m => m.MoveMoneyComponent)
    }
  ]
}
```

Programmatic access:

```ts
// Signal
const canExport = featureFlagsFacade.isEnabledSignal('export-transactions', true);

// Observable
const canExport$ = featureFlagsFacade.isEnabled$('export-transactions', true);

// Snapshot (guards/services)
const canNow = featureFlagsFacade.isEnabledSnapshot('export-transactions', true);
```


## API surface

Exports from `@treXis/platform/foundation-sdk`:

- Configuration
  - `provideFoundationSdk(config)` – provide runtime config
  - `FOUNDATION_SDK_CONFIG` – DI token for the config

- REST Gateway
  - `provideFoundationGateway()` – registers the HTTP interceptor
  - `GatewayInterceptor` – interceptor class (provided via `provideFoundationGateway`)

- Entitlements
  - `EntitlementsFacade`
  - `TrexEntitlementDirective` (selector: `[trexEntitlement]`)
  - `EntitlementsGuard`

- Feature Flags
  - `FEATURE_FLAGS_API` – DI token to supply flag data from the host
  - `FeatureFlagsFacade`
  - `TrexFlagDirective` (selector: `[trexFlag]`)
  - `FeatureFlagGuard`
  - `FeatureFlagReadyResolver`


## Notes

- The Foundation SDK avoids direct references to application environments and cookies. All behavior is configured via DI.
- Entitlements rely on generated GraphQL services exposed by `@treXis/platform/api-client-graphql-shared-sdk`.
- The Feature Flags facade is framework-agnostic on the data side—wire any data source by providing `FEATURE_FLAGS_API` in your host.
- **Security:** Tokens are stored **in-memory only** by the Identity SDK, never in localStorage. Access them via `IdentityFacade.getAccessToken()` and `IdentityFacade.getSessionId()`.


## Testing

Run unit tests:

```bash
npx nx test foundation-sdk
```
