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
  UrlTree
} from '@angular/router';
import { FeatureFlagsFacade } from './feature-flags.facade';

type Mode = 'all' | 'any';

@Injectable({ providedIn: 'root' })
export class FeatureFlagGuard implements CanActivate, CanLoad, CanActivateChild {
  private readonly facade = inject(FeatureFlagsFacade);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, _state: RouterStateSnapshot): boolean | UrlTree {
    return this.resolve(route.data || {});
  }

  canActivateChild(route: ActivatedRouteSnapshot, _state: RouterStateSnapshot): boolean | UrlTree {
    return this.resolve(route.data || {});
  }

  canLoad(route: Route, _segments: UrlSegment[]): boolean | UrlTree {
    return this.resolve(route.data || {});
  }

  private resolve(data: Record<string, any>): boolean | UrlTree {
    const flags: string[] = Array.isArray(data?.['featureFlags'])
      ? data['featureFlags']
      : data?.['featureFlag']
      ? [data['featureFlag']]
      : [];

    const mode: Mode = (data?.['mode'] as Mode) || 'all';
    const redirectTo: string | undefined = data?.['redirectTo'];

    if (flags.length === 0) return true;

    const values = flags.map(f => {
      const inverted = f.startsWith('!');
      const name = inverted ? f.substring(1) : f;
      const enabled = this.facade.isEnabledSnapshot(name, true);
      return inverted ? !enabled : enabled;
    });

    const ok = mode === 'any' ? values.some(Boolean) : values.every(Boolean);
    return ok ? true : redirectTo ? this.router.parseUrl(redirectTo) : false;
  }
}


