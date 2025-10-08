export interface Workspace {
  id: string;
  name?: string | null;
  type?: 'TENANT' | 'EMPLOYEE' | string | null;
  primary?: boolean | null;
  metadata?: Record<string, unknown> | null;
}

export interface WorkspaceList {
  items: Workspace[];
  defaultId?: string | null;
}

/**
 * Minimal shapes to map GraphQL results into domain types without importing
 * generated SDK types. Adjust field names if your schema differs (e.g., displayName).
 */
export type UserWorkspacesResult = {
  listWorkspaces?: {
    defaultId?: string | null;
    workspaces?: Array<{ id: string; name?: string | null; displayName?: string | null } | null> | null;
  } | null;
};

export type EmployeeWorkspacesResult = {
  listEmployeeWorkspaces?: {
    defaultId?: string | null;
    workspaces?: Array<{ id: string; name?: string | null; displayName?: string | null } | null> | null;
  } | null;
};