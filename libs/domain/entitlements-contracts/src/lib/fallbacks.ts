import { PERMISSIONS } from './permissions';

/** Keep this type here so the contracts package stays framework-agnostic. */
export type ResolveEntitlements = (definition: string) => Promise<boolean>;

export interface EntitlementHomeRoute {
  perm: string;
  route: string;
}

/** Default ordering for “home” after login; override per host if needed. */
export const DEFAULT_ENTITLEMENT_HOME_ROUTES: EntitlementHomeRoute[] = [
  { perm: PERMISSIONS.canreadManageAccount, route: '/web-app/accounts' },
  { perm: PERMISSIONS.canreadMoveMoney, route: '/web-app/move-money' },
  { perm: PERMISSIONS.canreadSelfService, route: '/web-app/self-service' },
  { perm: PERMISSIONS.canreadManageProfile, route: '/web-app/user' },
  { perm: PERMISSIONS.canReadCommunication, route: '/web-app/communication' },
  { perm: PERMISSIONS.canreadManageRisk, route: '/web-app/risk' },
  { perm: PERMISSIONS.canreadAdministration, route: '/web-app/admin' },
];

/**
 * Returns the first route whose entitlement resolves to true.
 * If none match, returns `fallbackRoute` (defaults to /web-app/no-entitlements).
 */
export async function entitlementFallbacks(
  resolveEntitlements: ResolveEntitlements,
  routes: EntitlementHomeRoute[] = DEFAULT_ENTITLEMENT_HOME_ROUTES,
  fallbackRoute = '/web-app/no-entitlements'
): Promise<string> {
  for (const item of routes) {
    if (await resolveEntitlements(item.perm)) {
      return item.route;
    }
  }
  return fallbackRoute;
}


