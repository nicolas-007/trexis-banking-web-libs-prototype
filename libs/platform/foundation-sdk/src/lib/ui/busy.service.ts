import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BusyService {
  private readonly _busy$ = new BehaviorSubject<boolean>(false);

  setBusy(value: boolean, autoClearMs = 0): void {
    this._busy$.next(value);
    if (value && autoClearMs > 0) {
      setTimeout(() => this._busy$.next(false), autoClearMs);
    }
  }

  get busy$(): Observable<boolean> {
    return this._busy$.asObservable();
  }
}


