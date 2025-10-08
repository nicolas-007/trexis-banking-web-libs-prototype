import { InjectionToken } from '@angular/core';
import { ErrorDisplayCodes } from './errors.types';

export type IdpMode = 'TRANSMIT' | 'OTHER';

export const ERROR_DISPLAY_CODES = new InjectionToken<ErrorDisplayCodes>('ERROR_DISPLAY_CODES');
export const IDP_MODE = new InjectionToken<IdpMode>('IDP_MODE');

export interface AuthPort {
  logout(): void;
  showMfa(options?: any): Promise<{ success: boolean }>; 
}
export const AUTH_PORT = new InjectionToken<AuthPort>('AUTH_PORT');

export interface ToastPort {
  showError(message: string, opts?: { life?: number; data?: any }): void;
  clear(): void;
}
export const TOAST_PORT = new InjectionToken<ToastPort>('TOAST_PORT');


