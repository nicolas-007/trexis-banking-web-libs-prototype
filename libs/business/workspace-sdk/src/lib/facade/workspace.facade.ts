import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, shareReplay, tap } from 'rxjs';
import { WORKSPACE_API, WorkspaceApi } from '../ports/api';
import { WORKSPACE_STORAGE, WorkspaceStorage } from '../storage/workspace-storage.port';
import { pickInitialWorkspaceId, Workspace, WorkspaceList } from '@trexis/domain-workspace-sdk';

@Injectable({ providedIn: 'root' })
export class WorkspaceFacade {
  private readonly all$ = new BehaviorSubject<WorkspaceList>({ items: [], defaultId: null });
  private readonly selectedId$ = new BehaviorSubject<string | null>(null);

  constructor(
    @Inject(WORKSPACE_API) private readonly api: WorkspaceApi,
    @Inject(WORKSPACE_STORAGE) private readonly storage: WorkspaceStorage
  ) {
    // seed selected from storage so Shell can reflect immediately
    const seed = this.storage.get();
    this.selectedId$.next(seed);
  }

  /** Load from API and decide initial selection (persisted -> defaultId -> single). */
  init(): Observable<WorkspaceList> {
    return this.api.listAll().pipe(
      tap(list => {
        this.all$.next(list);
        const chosen = pickInitialWorkspaceId(list, this.storage.get());
        if (chosen) {
          this.select(chosen);
        } else {
          // no auto-selection; consumers can display a workspace selector screen
          this.selectedId$.next(null);
        }
      }),
      shareReplay(1)
    );
  }

  select(id: string): void {
    this.storage.set(id);
    this.selectedId$.next(id);
  }

  clear(): void {
    this.storage.clear();
    this.selectedId$.next(null);
  }

  selectedId(): Observable<string | null> {
    return this.selectedId$.asObservable();
  }

  workspaces(): Observable<Workspace[]> {
    return this.all$.pipe(map(x => x.items));
  }

  selected(): Observable<Workspace | null> {
    return this.all$.pipe(
      map(list => list.items.find((w: any) => w.id === this.selectedId$.value) ?? null)
    );
  }

  /** Synchronous check for guards & route resolvers */
  hasSelectedSync(): boolean {
    return !!(this.selectedId$.value ?? this.storage.get());
  }

  /** Promise that resolves with a selected id or rejects if none */
  async ensureSelected(): Promise<string> {
    const id = this.selectedId$.value ?? this.storage.get();
    if (!id) throw new Error('No workspace selected');
    return id;
  }
}
