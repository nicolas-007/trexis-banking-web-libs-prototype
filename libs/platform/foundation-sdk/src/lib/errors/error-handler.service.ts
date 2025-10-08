import { inject, Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { EMPTY, Observable, from, throwError } from 'rxjs';
import { concatMap } from 'rxjs/operators';
import { AUTH_PORT, ERROR_DISPLAY_CODES, IDP_MODE, TOAST_PORT, ToastPort } from './error.tokens';
import { DisplayCode, HttpStatusCode, UIAction, ErrorDisplayCodes } from './errors.types';
import { TELEMETRY, TelemetryClient } from '../telemetry/telemetry.tokens';

interface ErrorMessageMetadata {
  [key: string]: string | number | boolean | null | undefined;
}

@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  private readonly toast = inject(TOAST_PORT, { optional: false }) as ToastPort;
  private readonly auth = inject(AUTH_PORT, { optional: false });
  private readonly router = inject(Router);
  private readonly telemetry = inject(TELEMETRY, { optional: true }) as TelemetryClient | null;
  private readonly displayCodes = inject(ERROR_DISPLAY_CODES) as ErrorDisplayCodes;
  private readonly idpMode = inject(IDP_MODE) as 'TRANSMIT' | 'OTHER';

  private shownLogoutToast = false;
  private suppressErrors = false;

  constructor() {
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        if (!this.router.url.includes('logout')) {
          this.suppressErrors = false;
          this.shownLogoutToast = false;
        }
      }
    });
  }

  private isOnLogoutRoute(): boolean {
    return this.router.url.includes('logout');
  }
  private get isTransmit(): boolean {
    return this.idpMode === 'TRANSMIT';
  }

  private startLogoutSuppression(windowMs = 4000): void {
    if (this.suppressErrors) return;
    this.suppressErrors = true;
    setTimeout(() => {
      this.suppressErrors = false;
      this.shownLogoutToast = false;
    }, windowMs);
  }

  private showLogoutToastOnce(): void {
    if (this.shownLogoutToast) return;
    this.shownLogoutToast = true;
    this.toast.showError(this.displayCodes.LOGOUT, { life: 5000 });
  }

  private logoutOnce(): void {
    this.startLogoutSuppression();
    this.auth.logout();
    this.showLogoutToastOnce();
  }

  handleErrors(errors: any[], retryFn?: () => Observable<any>): Observable<any> | void {
    for (const error of errors) {
      if (this.isTransmit && (this.suppressErrors || this.isOnLogoutRoute())) {
        return EMPTY;
      }
      const { extensions } = error || {};
      const { category, displayCode, uiAction, metadata } = extensions?.orchestrationErrorResponse || {};
      const status = extensions?.httpStatus as number | undefined;

      const isLogoutSignal =
        this.isTransmit &&
        (status === HttpStatusCode.UNAUTHORIZED ||
          status === 0 ||
          uiAction === UIAction.LOGOUT ||
          displayCode === 'LOGOUT' ||
          category === 'LOGOUT' ||
          metadata?.forceLogout === true ||
          this.shownLogoutToast);

      if (isLogoutSignal) {
        this.logoutOnce();
        return EMPTY;
      }

      // Fallback branches
      if (status === 500) {
        this.showGenericError(category, displayCode, uiAction, metadata, retryFn);
        this.telemetry?.logError(error, 2);
        return;
      }
      if (status === HttpStatusCode.FORBIDDEN) {
        // Delegate to HTTP handler to keep behavior consistent
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        return this.handleHttpError(error as any);
      }

      const result = this.handleErrorByUiAction(error, { category, displayCode, uiAction, metadata }, retryFn);
      if (result && typeof (result as any).subscribe === 'function') {
        return result;
      }
      if (
        displayCode !== DisplayCode.MFA_REQUIRED &&
        displayCode !== DisplayCode.APPROVAL_REQUIRED &&
        displayCode !== DisplayCode.TERMS_REQUIRED
      ) {
        this.telemetry?.logError(error);
      }
    }
  }

  private handleErrorByUiAction(
    _error: any,
    params: { category: string; displayCode: string; uiAction: string; metadata: ErrorMessageMetadata },
    retryFn?: () => Observable<any>
  ): Observable<any> | void {
    const { category, displayCode, uiAction, metadata } = params;
    switch (uiAction) {
      case UIAction.DISPLAY_MESSAGE:
        this.showGenericError(category, displayCode, uiAction, metadata, retryFn);
        break;
      case UIAction.LOGOUT:
        this.isTransmit ? this.logoutOnce() : this.auth.logout();
        break;
      case UIAction.REDIRECT:
        if (displayCode === DisplayCode.MFA_REQUIRED) {
          if (retryFn) {
            return from(this.auth.showMfa({})).pipe(
              concatMap((result) => {
                if (result?.success) {
                  return retryFn();
                } else {
                  this.showGenericError(category, displayCode, uiAction, metadata, retryFn);
                  return throwError(() => new Error('MFA failed'));
                }
              })
            );
          } else {
            void this.auth.showMfa({});
          }
        } else if (displayCode === DisplayCode.TERMS_REQUIRED) {
          void this.router.navigate(['/interstitial']);
        }
        break;
      default:
        this.showGenericError(category, displayCode, uiAction, metadata, retryFn);
        break;
    }
  }

  handleHttpError(error: any, retryFn?: () => Observable<any>): Observable<never> {
    const status = error?.status as number | undefined;
    if (this.isTransmit && (status === HttpStatusCode.FORBIDDEN || status === HttpStatusCode.UNAUTHORIZED || status === 0)) {
      this.logoutOnce();
      return throwError(() => new Error('Logout in progress'));
    }
    if (status === HttpStatusCode.FORBIDDEN || status === HttpStatusCode.UNAUTHORIZED) {
      this.auth.logout();
      this.toast.showError(this.displayCodes.LOGOUT, { life: 5000 });
      return throwError(() => new Error('Logout in progress'));
    }
    if (error?.error?.errors) {
      this.handleErrors(error.error.errors, retryFn);
    } else {
      this.showGenericError('DEFAULT', DisplayCode.UNKNOWN_ERROR, UIAction.DISPLAY_MESSAGE, {}, retryFn);
    }
    return throwError(() => error);
  }

  handleTransmitError(errorCode: string): void {
    const codes = this.displayCodes as Record<string, any>;
    let message = this.displayCodes.DEFAULT;
    const group = (codes['TRANSMIT_SECURITY'] ?? {}) as Record<string, string>;
    if (typeof errorCode === 'string' && errorCode.includes(' ')) {
      message = errorCode;
    } else if (group[errorCode?.toUpperCase?.() ?? '']) {
      message = group[errorCode.toUpperCase()];
    }
    this.toast.showError(message, { life: 5000 });
  }

  private showGenericError(
    category: string,
    displayCode: string,
    uiAction: string,
    metadata: ErrorMessageMetadata,
    retryFn?: () => Observable<any>
  ): void {
    if (this.isTransmit && (this.suppressErrors || this.isOnLogoutRoute() || this.shownLogoutToast)) {
      return;
    }
    const msg = this.resolveDisplayMessage(category, displayCode, metadata);
    const data =
      uiAction === UIAction.DISPLAY_ERROR_RETRY
        ? { buttonLabel: 'Retry', icon: 'pi pi-refresh', action: retryFn ?? (() => location.reload()) }
        : undefined;
    this.toast.showError(msg, { life: 5000, data });
  }

  private resolveDisplayMessage(category: string, displayCode: string, metadata: ErrorMessageMetadata): string {
    const dc = this.displayCodes;
    // category may map to a string or a map of display codes
    if (category && displayCode && typeof dc[category] === 'object') {
      const map = dc[category] as Record<string, string>;
      const template = map[displayCode];
      if (template) return this.replacePlaceholders(template, metadata);
    }
    // fallback to DEFAULT
    return dc.DEFAULT;
  }

  private replacePlaceholders(template: string, values: Record<string, any>): string {
    if (!values) return template;
    return Object.entries(values).reduce((acc, [k, v]) => {
      const val = String(v ?? '');
      return acc
        .replace(new RegExp(`\\$\\{${this.escapeRegex(k)}\\}`, 'g'), val)
        .replace(new RegExp(`{${this.escapeRegex(k)}}`, 'g'), val);
    }, template);
  }
  private escapeRegex(str: string) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  closeErrorMessage(): void {
    this.toast.clear();
  }
}


