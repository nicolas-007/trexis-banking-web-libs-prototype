import { Provider } from '@angular/core';
import { WORKSPACE_CONFIG, WorkspaceConfig } from './tokens/config';
import { WORKSPACE_API } from './ports/api';
import { GraphqlWorkspaceApi } from './adapters/graphql.workspace-adapter';
import { LocalStorageWorkspaceStorage, WORKSPACE_STORAGE } from './storage/workspace-storage.port';

export function provideWorkspaceFromGraphql(
  config: Partial<WorkspaceConfig> = {}
): Provider[] {
  return [
    { provide: WORKSPACE_CONFIG, useValue: { storageKey: 'workspaceID', isEmployeeApp: false, ...config } },
    { provide: WORKSPACE_API, useClass: GraphqlWorkspaceApi },
    { provide: WORKSPACE_STORAGE, useClass: LocalStorageWorkspaceStorage },
  ];
}