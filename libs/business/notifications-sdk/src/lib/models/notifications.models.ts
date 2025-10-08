// Minimal headless models for the SDK (UI can extend as needed)
export interface NotificationItem {
  id?: string | null;
  title?: string | null;
  body?: string | null;
  createdAt?: string | null;
  read?: boolean | null;
  [key: string]: any;
}

export interface BannerView {
  id?: string | null;
  message?: string | null;
  read: boolean; // Local client-only property
  [key: string]: any;
}


