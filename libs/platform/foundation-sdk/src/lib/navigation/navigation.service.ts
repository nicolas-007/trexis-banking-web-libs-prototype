import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter, pairwise, startWith } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private _previousUrl: string | null = null;
  private _currentUrl: string | null = null;

  constructor(private readonly router: Router) {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        startWith({ urlAfterRedirects: this.router.url } as NavigationEnd),
        pairwise()
      )
      .subscribe(([prev, curr]: [NavigationEnd, NavigationEnd]) => {
        if (prev.urlAfterRedirects !== curr.urlAfterRedirects) {
          this._previousUrl = prev.urlAfterRedirects;
        }
        this._currentUrl = curr.urlAfterRedirects;
      });
  }

  get previousUrl(): string | null {
    return this._previousUrl;
  }
  get currentUrl(): string | null {
    return this._currentUrl;
  }
}


