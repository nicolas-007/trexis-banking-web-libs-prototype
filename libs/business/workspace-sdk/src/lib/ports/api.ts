import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { WorkspaceList } from '@trexis/domain-workspace-sdk';

export interface WorkspaceApi {
  listAll(): Observable<WorkspaceList>;
}

export const WORKSPACE_API = new InjectionToken<WorkspaceApi>('WORKSPACE_API');
