import { useState, useEffect } from 'react';
import { OSState, AppID, Theme } from '../types';
import { DEFAULT_THEMES } from '../constants';

export function useOSState() {
  const [state, setState] = useState<OSState>(() => {
    const saved = localStorage.getItem('pixel_os_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        time: new Date(),
        history: parsed.history || [],
      };
    }
    return {
      isLocked: true,
      activeAppId: null,
      history: [],
      battery: 85,
      time: new Date(),
      currentTheme: DEFAULT_THEMES[0],
      installedApps: ['clock', 'calendar', 'maps', 'notepad', 'shooter', 'community', 'marketplace', 'settings'],
      user: {
        id: 'user-1',
        username: 'AuraUser',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aura',
        bio: 'PixelOS Explorer',
      },
    };
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setState(s => ({ ...s, time: new Date() }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('pixel_os_state', JSON.stringify({
      ...state,
      time: undefined, // Don't persist date object
    }));
  }, [state]);

  const unlock = () => setState(s => ({ ...s, isLocked: false }));
  const lock = () => setState(s => ({ ...s, isLocked: true, activeAppId: null }));
  
  const openApp = (id: AppID) => {
    setState(s => ({
      ...s,
      activeAppId: id,
      history: [id, ...s.history.filter(h => h !== id)].slice(0, 5),
    }));
  };

  const closeApp = () => setState(s => ({ ...s, activeAppId: null }));

  const setTheme = (theme: Theme) => setState(s => ({ ...s, currentTheme: theme }));

  return {
    state,
    unlock,
    lock,
    openApp,
    closeApp,
    setTheme,
  };
}
