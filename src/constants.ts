import { AppConfig, Theme } from './types';

export const APPS: AppConfig[] = [
  { id: 'clock', name: 'Clock', icon: 'Clock', color: 'bg-blue-500' },
  { id: 'calendar', name: 'Calendar', icon: 'Calendar', color: 'bg-red-500' },
  { id: 'maps', name: 'Maps', icon: 'MapPin', color: 'bg-green-500' },
  { id: 'notepad', name: 'Notepad', icon: 'FileText', color: 'bg-yellow-500' },
  { id: 'shooter', name: 'Void Shooter', icon: 'Gamepad2', color: 'bg-purple-600' },
  { id: 'community', name: 'Connect', icon: 'Users', color: 'bg-indigo-500' },
  { id: 'marketplace', name: 'Market', icon: 'ShoppingBag', color: 'bg-pink-500' },
  { id: 'settings', name: 'Settings', icon: 'Settings', color: 'bg-gray-500' },
];

export const DEFAULT_THEMES: Theme[] = [
  {
    id: 'default-dark',
    name: 'Cyber Night',
    wallpaper: 'pixelos_wallpaper_1.png',
    accentColor: '#8b5cf6',
    glassOpacity: 0.15,
    fontScale: 1,
  },
  {
    id: 'default-warm',
    name: 'Organic Sunset',
    wallpaper: 'pixelos_wallpaper_2.png',
    accentColor: '#f97316',
    glassOpacity: 0.2,
    fontScale: 1,
  }
];
