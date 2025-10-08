import { inject, InjectionToken } from '@angular/core';
import { CanMatchFn, CanActivateFn, Router, UrlTree } from '@angular/router';
import { WorkspaceFacade } from '../facade/workspace.facade';

/** Where to go if no workspace is selected */
export const WORKSPACE_REDIRECT_URL = new InjectionToken<string>('WORKSPACE_REDIRECT_URL');

export function provideWorkspaceGuard(options?: { redirectUrl?: string }) {
  return [
    { provide: WORKSPACE_REDIRECT_URL, useValue: options?.redirectUrl ?? '/workspaces' },
  ];
}

function allowIfSelectedRedirectOtherwise(): boolean | UrlTree {
  const facade = inject(WorkspaceFacade);
  const router = inject(Router);
  const redirect = inject(WORKSPACE_REDIRECT_URL);

  // fast synchronous check (no subscriptions needed)
  const hasSelected = facade.hasSelectedSync();
  return hasSelected || router.parseUrl(redirect);
}

export const workspaceSelectedCanMatch: CanMatchFn = () => allowIfSelectedRedirectOtherwise();
export const workspaceSelectedCanActivate: CanActivateFn = () => allowIfSelectedRedirectOtherwise();

