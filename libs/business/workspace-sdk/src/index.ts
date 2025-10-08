// DI & config
export * from './lib/tokens/config';
export * from './lib/providers';

// Facade
export * from './lib/facade/workspace.facade';

// Ports
export * from './lib/ports/api';
export * from './lib/storage/workspace-storage.port';
export { BrowserWorkspaceStorage } from './lib/storage/browser-storage.adapter';

// Guards - use the new routing guards, not the old ones
export { landingRedirectCanMatch, workspaceSelectedCanMatch } from './lib/routing/workspace.guards';
export { provideWorkspaceGuard, WORKSPACE_REDIRECT_URL } from './lib/guard/workspace.guard';

// Domain re-exports
export * from '@trexis/domain-workspace-sdk';
