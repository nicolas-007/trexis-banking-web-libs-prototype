import { inject } from '@angular/core';
import {
  CanActivateFn,
  CanMatchFn,
  Router,
  UrlSegment,
  Route,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
} from '@angular/router';
import { IdentityFacade } from './identity.facade';

const AUTH_LOCK_KEY = '__trexis_authing__';
const AUTH_LOCK_TS  = '__trexis_authing_ts__';
const AUTH_LOCK_MS  = 90_000; // prevent loops for 90s

function setLock() {
  sessionStorage.setItem(AUTH_LOCK_KEY, '1');
  sessionStorage.setItem(AUTH_LOCK_TS, String(Date.now()));
}

function clearLock() {
  sessionStorage.removeItem(AUTH_LOCK_KEY);
  sessionStorage.removeItem(AUTH_LOCK_TS);
}

function lockActive(): boolean {
  const v = sessionStorage.getItem(AUTH_LOCK_KEY);
  const ts = Number(sessionStorage.getItem(AUTH_LOCK_TS) || '0');
  return v === '1' && Date.now() - ts < AUTH_LOCK_MS;
}

function pathFromSegments(segments: UrlSegment[]): string {
  const p = '/' + segments.map(s => s.path).join('/');
  const q = window.location.search || '';
  return p + q;
}

/**
 * Common decision: returns true to allow, false to block.
 * Triggers login when needed (single-flight guarded by lock).
 * Supports HYBRID authentication - admits user if EITHER Bearer OR Cookie session is valid.
 */
async function decideAndMaybeLogin(destUrl: string): Promise<boolean> {
  const id = inject(IdentityFacade);


  // Ensure the identity layer has finished bootstrapping
  await id.initDone;

  // Allow the callback route to pass freely (shouldn't be guarded, but safe)
  if (destUrl.startsWith('/auth/callback')) {
    return true;
  }

  // HYBRID CHECK: Admit user if EITHER Bearer session OR cookie session is valid

  // 1) Check if we already have a Bearer session (Okta/Keycloak/etc.)
  const bearerValid = await id.isAuthenticated();
  if (bearerValid) {
    return true;
  }

  // 2) If this IDP is cookie-based and the cookie session is valid, let them in
  const transport = id.getActiveTransport?.() ?? 'oidc';
  if (transport === 'cookie' && id.cookieSessionValid) {
    const cookieValid = await id.cookieSessionValid();
    if (cookieValid) {
      return true;
    }
  }

  // 3) Neither Bearer nor Cookie session is valid - trigger login
  
  if (!lockActive()) {
    setLock();
    await id.login({ redirectPath: destUrl });
  } else {
  }
  return false;
}

/** canMatch guard for route groups */
export const authCanMatch: CanMatchFn = async (route: Route, segments: UrlSegment[]) => {
  const dest = pathFromSegments(segments) || '/';
  return decideAndMaybeLogin(dest);
};

/** canActivate guard for specific routes */
export const authCanActivate: CanActivateFn = async (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const dest = state?.url || '/';
  return decideAndMaybeLogin(dest);
};

// Optional helper for callback/explicit logout flows to clear the lock.
export function clearAuthLock() {
  clearLock();
}

// Backward compatibility exports
export const authGuard = authCanMatch;