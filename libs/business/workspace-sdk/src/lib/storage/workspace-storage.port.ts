import { Inject, Injectable, InjectionToken } from '@angular/core';
import { WORKSPACE_CONFIG, WorkspaceConfig } from '../tokens/config';

export interface WorkspaceStorage {
  get(): string | null;
  set(id: string): void;
  clear(): void;
}

export const WORKSPACE_STORAGE = new InjectionToken<WorkspaceStorage>('WORKSPACE_STORAGE');

@Injectable()
export class LocalStorageWorkspaceStorage implements WorkspaceStorage {
  private readonly key: string;
  constructor(@Inject(WORKSPACE_CONFIG) cfg: WorkspaceConfig) {
    this.key = cfg.storageKey ?? 'workspaceID';
  }
  get(): string | null { return localStorage.getItem(this.key); }
  set(id: string): void { localStorage.setItem(this.key, id); }
  clear(): void { localStorage.removeItem(this.key); }
}

type Mode = 'session' | 'local';
export function provideWorkspaceSessionStorage(opts: { key: string; mode?: Mode }) {
  const key = opts.key;
  const mode = opts.mode ?? 'session';
  return [{
    provide: WORKSPACE_STORAGE,
    useFactory: (): WorkspaceStorage => {
      const bag = mode === 'local' ? localStorage : sessionStorage;
      return {
        get: () => bag.getItem(key),
        set: (id: string) => bag.setItem(key, id),
        clear: () => bag.removeItem(key),
      };
    }
  }];
}
