import { Injectable, InjectionToken, computed, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export type FeatureFlagKey = string & {};
export interface FeatureFlag {
  featureFlagName: string;
  enabled: boolean;
}

export interface FeatureFlagsApi {
  /** One-shot fetch of all flags */
  list(): Observable<FeatureFlag[]>;
  /** Live stream (optional). If omitted, you can add polling outside or re-call list() on demand. */
  changes$?: Observable<FeatureFlag[]>;
}

export const FEATURE_FLAGS_API = new InjectionToken<FeatureFlagsApi>('FEATURE_FLAGS_API');

export interface FeatureFlagsConfig {
  /** Optional: if you want to poll externally, you can set this and call list() periodically from the host. */
  pollIntervalMs?: number;
}

/**
 * Facade: single place to read flags as signals/observables/snapshot.
 * Hosts provide FEATURE_FLAGS_API; features consume this facade.
 */
@Injectable({ providedIn: 'root' })
export class FeatureFlagsFacade {
  private readonly api = inject(FEATURE_FLAGS_API, { optional: true });

  private _initialized = false;
  private readonly _ready = signal(false);
  private readonly _flags = signal<Record<string, boolean>>({});

  /** Public signals / observables */
  readonly ready = this._ready.asReadonly();
  readonly flags = this._flags.asReadonly();
  readonly ready$ = toObservable(this.ready);
  readonly flags$ = toObservable(this.flags);

  /** Idempotent initialization. Call once at bootstrap or via resolver. */
  init(): void {
    if (this._initialized) return;
    this._initialized = true;

    if (!this.api) {
      // No provider ⇒ considered ready with empty flags (defaults apply)
      this._ready.set(true);
      return;
    }

    // Initial fetch
    this.api
      .list()
      .pipe(
        tap(list => this.mergeFlags(list)),
        catchError(() => {
          this._ready.set(true);
          return of([]);
        })
      )
      .subscribe(() => this._ready.set(true));

    // Live stream (optional)
    if (this.api.changes$) {
      this.api.changes$.pipe(catchError(() => of([]))).subscribe(list => this.mergeFlags(list));
    }
  }

  /** Signal accessor for a single flag */
  isEnabledSignal(key: FeatureFlagKey, defaultValue = true) {
    return computed(() => {
      const v = this._flags()[key];
      return typeof v === 'boolean' ? v : defaultValue;
    });
  }

  /** Observable accessor for a single flag */
  isEnabled$(key: FeatureFlagKey, defaultValue = true): Observable<boolean> {
    return toObservable(this.isEnabledSignal(key, defaultValue));
  }

  /** Snapshot accessor (imperative contexts: guards, services) */
  isEnabledSnapshot(key: FeatureFlagKey, defaultValue = true): boolean {
    const v = this._flags()[key];
    return typeof v === 'boolean' ? v : defaultValue;
    }

  // Internal: merge updates
  private mergeFlags(list: FeatureFlag[]) {
    if (!Array.isArray(list)) return;
    const next = { ...this._flags() };
    for (const item of list) {
      if (item && item.featureFlagName) {
        next[item.featureFlagName] = !!item.enabled;
      }
    }
    this._flags.set(next);
  }
}


