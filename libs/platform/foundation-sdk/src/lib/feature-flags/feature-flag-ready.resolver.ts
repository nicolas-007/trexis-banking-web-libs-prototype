import { Injectable, inject } from '@angular/core';
import { Resolve } from '@angular/router';
import { FeatureFlagsFacade } from './feature-flags.facade';
import { toObservable } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { filter, first, map, tap } from 'rxjs/operators';

/**
 * Ensures feature flags are initialized and the first load is complete
 * before activating a route.
 */
@Injectable({ providedIn: 'root' })
export class FeatureFlagReadyResolver implements Resolve<boolean> {
  private readonly facade = inject(FeatureFlagsFacade);

  resolve(): Observable<boolean> {
    // Idempotent; safe to call multiple times
    this.facade.init();
    return toObservable(this.facade.ready).pipe(
      tap(), // no-op, keeps pipe explicit
      filter(Boolean),
      first(),
      map(() => true)
    );
  }
}


