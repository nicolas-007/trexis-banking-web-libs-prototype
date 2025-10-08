import { Injectable, inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  CanLoad,
  Route,
  Router,
  RouterStateSnapshot,
  UrlSegment,
  UrlTree,
} from '@angular/router';
import { EntitlementsFacade } from './entitlements.facade';
import { FOUNDATION_SDK_CONFIG } from '../config';

@Injectable({ providedIn: 'root' })
export class EntitlementsGuard implements CanActivate, CanActivateChild, CanLoad {
  private readonly facade = inject(EntitlementsFacade);
  private readonly router = inject(Router);
  private readonly cfg = inject(FOUNDATION_SDK_CONFIG);

  private getDefaultDenied(): string {
    return this.cfg?.entitlements?.accessDeniedRoute ?? '/access-denied';
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const need = route.data?.['entitlements'] as string | undefined;
    const redirectTo = (route.data?.['redirectTo'] as string | undefined) ?? this.getDefaultDenied();
    return this.resolve(need, redirectTo);
  }

  canActivateChild(child: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const need = child.data?.['entitlements'] as string | undefined;
    const redirectTo = (child.data?.['redirectTo'] as string | undefined) ?? this.getDefaultDenied();
    return this.resolve(need, redirectTo);
  }

  canLoad(route: Route, segments: UrlSegment[]) {
    const need = route.data?.['entitlements'] as string | undefined;
    const redirectTo = (route.data?.['redirectTo'] as string | undefined) ?? this.getDefaultDenied();
    return this.resolve(need, redirectTo);
  }

  private async resolve(need: string | undefined, redirectTo: string): Promise<boolean | UrlTree> {
    if (!need) return true;
    const allowed = await this.facade.has(need);
    return allowed ? true : this.router.parseUrl(redirectTo);
  }
}


