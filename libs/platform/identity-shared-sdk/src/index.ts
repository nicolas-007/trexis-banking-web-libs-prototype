// Legacy identity provider (keep for backward compatibility)
export * from './lib/identity';

// New multi-IDP authentication system
export * from './lib/types';
export * from './lib/provide-identity';
export * from './lib/identity.facade';
export * from './lib/auth.guard';
export * from './lib/auth.interceptor';
export * from './lib/cookie-creds.interceptor';
export * from './lib/callback.component';
export * from './lib/pkce.util';