import { Inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { WORKSPACE_STORAGE, WorkspaceStorage } from './workspace-storage.port';

export type WorkspaceStorageMode = 'session' | 'local';

export interface WorkspaceStorageConfig {
  /** Key used to persist the selected workspace id */
  key: string;           // default: 'workspaceID'
  /** sessionStorage vs localStorage */
  mode: WorkspaceStorageMode; // default: 'session'
}

export const WORKSPACE_STORAGE_CONFIG =
  new InjectionToken<WorkspaceStorageConfig>('WORKSPACE_STORAGE_CONFIG');

const DEFAULTS: WorkspaceStorageConfig = { key: 'workspaceID', mode: 'session' };

@Injectable()
export class BrowserWorkspaceStorage implements WorkspaceStorage {
  private cfg: WorkspaceStorageConfig;

  constructor(@Optional() @Inject(WORKSPACE_STORAGE_CONFIG) cfg?: WorkspaceStorageConfig) {
    this.cfg = { ...DEFAULTS, ...(cfg ?? {}) };
  }

  private get store(): Storage | null {
    if (typeof window === 'undefined') return null;
    return this.cfg.mode === 'session' ? window.sessionStorage : window.localStorage;
  }

  get(): string | null {
    const s = this.store;
    if (!s) return null;
    const v = s.getItem(this.cfg.key);
    return v && v !== 'null' && v !== 'undefined' ? v : null;
  }

  set(id: string): void {
    const s = this.store;
    if (!s) return;
    s.setItem(this.cfg.key, id);
  }

  clear(): void {
    const s = this.store;
    if (!s) return;
    s.removeItem(this.cfg.key);
  }
}

export function provideWorkspaceSessionStorage(config?: Partial<WorkspaceStorageConfig>) {
  return [
    { provide: WORKSPACE_STORAGE_CONFIG, useValue: { ...DEFAULTS, ...(config ?? {}) } },
    { provide: WORKSPACE_STORAGE, useClass: BrowserWorkspaceStorage },
  ];
}

