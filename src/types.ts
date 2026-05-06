export type AppID = 'clock' | 'calendar' | 'maps' | 'notepad' | 'shooter' | 'community' | 'marketplace' | 'settings';

export interface AppConfig {
  id: AppID;
  name: string;
  icon: string;
  color: string;
}

export interface UserProfile {
  id: string;
  username: string;
  avatar: string;
  bio: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  content: string;
  likes: number;
  type: 'text' | 'app' | 'theme';
  metadata?: any;
  timestamp: number;
}

export interface Theme {
  id: string;
  name: string;
  wallpaper: string;
  accentColor: string;
  glassOpacity: number;
  fontScale: number;
  author?: string;
  price?: number;
}

export interface OSState {
  isLocked: boolean;
  activeAppId: AppID | null;
  history: AppID[];
  battery: number;
  time: Date;
  currentTheme: Theme;
  installedApps: AppID[];
  user: UserProfile | null;
}
