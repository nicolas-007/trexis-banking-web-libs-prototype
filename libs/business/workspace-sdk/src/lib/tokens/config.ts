import { InjectionToken } from '@angular/core';

export interface WorkspaceConfig {
  /** true => use employee endpoint, false => user endpoint */
  isEmployeeApp?: boolean;
  /** localStorage key to persist workspace id */
  storageKey?: string; // default: 'workspaceID'
}

export const WORKSPACE_CONFIG = new InjectionToken<WorkspaceConfig>('WORKSPACE_CONFIG');