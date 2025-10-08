import { Inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import {
  ListWorkspacesGQL,
  GetTotalWorkspaceBalancesGQL,
  ListEmployeeWorkspacesGQL
} from '@trexis/platform-api-client-graphql-shared-sdk';
import { WORKSPACE_API, WorkspaceApi } from '../ports/api';
import { WORKSPACE_CONFIG, WorkspaceConfig } from '../tokens/config';
import {
  mapEmployeeWorkspaces,
  mapUserWorkspaces,
  mapUserWorkspacesWithBalances,
  WorkspaceList
} from '@trexis/domain-workspace-sdk';

@Injectable()
export class GraphqlWorkspaceApi implements WorkspaceApi {
  constructor(
    @Inject(ListWorkspacesGQL) private readonly listWorkspacesGQL: ListWorkspacesGQL,
    @Inject(GetTotalWorkspaceBalancesGQL) private readonly getTotalWorkspaceBalancesGQL: GetTotalWorkspaceBalancesGQL,
    @Inject(ListEmployeeWorkspacesGQL) private readonly listEmployeeWorkspacesGQL: ListEmployeeWorkspacesGQL,
    @Inject(WORKSPACE_CONFIG) private readonly cfg: WorkspaceConfig
  ) {}

  listAll(): Observable<WorkspaceList> {
    const fetchPolicy = 'network-only' as const;

    if (this.cfg.isEmployeeApp) {
      return this.listEmployeeWorkspacesGQL
        .fetch({}, { fetchPolicy })
        .pipe(map((res: any) => mapEmployeeWorkspaces(res.data as any)));
    }

    // Use GetTotalWorkspaceBalancesGQL to get workspace data with balance information
    return this.getTotalWorkspaceBalancesGQL
      .fetch({}, { fetchPolicy })
      .pipe(map((res: any) => mapUserWorkspacesWithBalances(res.data as any)));
  }
}
