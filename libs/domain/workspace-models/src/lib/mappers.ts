import { EmployeeWorkspacesResult, UserWorkspacesResult, Workspace, WorkspaceList } from './models';

function coerceName(item: { name?: string | null; displayName?: string | null }): string | null {
  return (item.name ?? item.displayName ?? null) ?? null;
}

function toWorkspace(item: { id: string } & Record<string, unknown>): Workspace {
  return {
    id: item.id,
    name: coerceName(item as any),
    metadata: item as Record<string, unknown>
  };
}

export function mapUserWorkspaces(result: UserWorkspacesResult): WorkspaceList {
  const list = result?.listWorkspaces;
  const items = (list?.workspaces ?? [])
    .filter((w): w is NonNullable<typeof w> => !!w)
    .map(w => toWorkspace(w!));

  return {
    defaultId: list?.defaultId ?? null,
    items
  };
}

export function mapUserWorkspacesWithBalances(result: any): WorkspaceList {
  const balanceData = result?.getTotalWorkspaceBalances;
  const items = (balanceData?.workspaces ?? [])
    .filter((w: any): w is NonNullable<typeof w> => !!w)
    .map((w: any) => {
      const workspace = toWorkspace(w);
      // Add balance information to metadata
      if (w.totalBalance) {
        workspace.metadata = {
          ...workspace.metadata,
          accountCount: w.totalBalance.count || 0,
          totalAmount: w.totalBalance.availableBalance || 0,
          currency: 'USD', // Default currency, could be dynamic
          asOfDateTime: w.totalBalance.asOfDateTime
        };
      }
      return workspace;
    });

  return {
    defaultId: null, // Balance query doesn't return defaultId, could be enhanced
    items
  };
}

export function mapEmployeeWorkspaces(result: EmployeeWorkspacesResult): WorkspaceList {
  const list = result?.listEmployeeWorkspaces;
  const items = (list?.workspaces ?? [])
    .filter((w): w is NonNullable<typeof w> => !!w)
    .map(w => toWorkspace(w!));

  return {
    defaultId: list?.defaultId ?? null,
    items
  };
}

/**
 * Choose an initial workspace id honoring:
 * 1) persisted id if it still exists
 * 2) server-provided defaultId if present
 * 3) the only available id if there is exactly one
 * 4) null otherwise, so a selector screen can be shown
 */
export function pickInitialWorkspaceId(list: WorkspaceList, persistedId?: string | null): string | null {
  if (persistedId && list.items.some(w => w.id === persistedId)) return persistedId;
  if (list.defaultId && list.items.some(w => w.id === list.defaultId)) return list.defaultId;
  if (list.items.length === 1) return list.items[0].id;
  return null;
}
