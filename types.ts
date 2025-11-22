export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  downloadUrl: string;
  description: string;
  year: string;
  rating: string;
}

export type ViewMode = 'home' | 'admin';

export interface AlertState {
  type: 'success' | 'error' | 'info';
  message: string;
}
