import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlTree } from '@angular/router';
import { WORKSPACE_STORAGE, WorkspaceStorage } from '../storage/workspace-storage.port';

/** Block feature routes unless a workspace is selected → redirect to /workspaces */
export const workspaceSelectedCanMatch: CanMatchFn = () => {
  const storage = inject(WORKSPACE_STORAGE);
  const router = inject(Router);
  const id = storage.get(); // e.g. sessionStorage('workspaceID')
  return id ? true : router.createUrlTree(['/workspaces']);
};

/** Dynamic landing: '' → /accounts if selected; otherwise → /workspaces */
export const landingRedirectCanMatch: CanMatchFn = () => {
  const storage = inject(WORKSPACE_STORAGE);
  const router = inject(Router);
  const id = storage.get();
  const target = id ? ['/accounts'] : ['/workspaces'];
  return router.createUrlTree(target);
};

