export enum UIAction {
  DISPLAY_MESSAGE = 'DISPLAY_MESSAGE',
  DISPLAY_ERROR_RETRY = 'DISPLAY_ERROR_RETRY',
  LOGOUT = 'LOGOUT',
  REDIRECT = 'REDIRECT',
}

export enum DisplayCode {
  MFA_REQUIRED = 'MFA_REQUIRED',
  TERMS_REQUIRED = 'TERMS_REQUIRED',
  APPROVAL_REQUIRED = 'APPROVAL_REQUIRED',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export enum HttpStatusCode {
  FORBIDDEN = 403,
  UNAUTHORIZED = 401,
}

export interface ErrorDisplayCodes {
  DEFAULT: string;
  LOGOUT: string;
  // arbitrary categories -> either string or map of codes->message
  [category: string]: string | Record<string, string>;
}


