/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PhoneFrame } from './components/phone/PhoneFrame';
import { LockScreen } from './components/phone/LockScreen';
import { HomeScreen } from './components/phone/HomeScreen';
import { AppWindow } from './components/phone/AppWindow';
import { useOSState } from './hooks/useOSState';
import { AnimatePresence } from 'motion/react';
import { APPS } from './constants';

// App Imports
import { ClockApp } from './components/apps/ClockApp';
import { MapsApp } from './components/apps/MapsApp';
import { NotepadApp } from './components/apps/NotepadApp';
import { ShooterGame } from './components/apps/ShooterGame';
import { CommunityApp } from './components/apps/CommunityApp';
import { MarketplaceApp } from './components/apps/MarketplaceApp';
import { SettingsApp } from './components/apps/SettingsApp';

export default function App() {
  const { state, unlock, lock, openApp, closeApp, setTheme } = useOSState();

  const renderAppContent = () => {
    switch (state.activeAppId) {
      case 'clock': return <ClockApp />;
      case 'maps': return <MapsApp />;
      case 'notepad': return <NotepadApp />;
      case 'shooter': return <ShooterGame />;
      case 'community': return <CommunityApp />;
      case 'marketplace': return <MarketplaceApp />;
      case 'settings': {
        return (
          <SettingsApp 
            currentTheme={state.currentTheme} 
            onThemeChange={setTheme} 
            onLock={lock}
          />
        );
      }
      default: return null;
    }
  };

  const activeAppConfig = APPS.find(a => a.id === state.activeAppId);

  // Fallback wallpapers since generation might have failed
  const getWallpaper = () => {
     if (state.currentTheme.id === 'default-warm') {
        return 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000';
     }
     return 'https://images.unsplash.com/photo-1614850715649-1d0106293bd1?auto=format&fit=crop&q=80&w=1000';
  }

  return (
    <PhoneFrame 
      wallpaper={getWallpaper()} 
      time={state.time} 
      battery={state.battery}
    >
      <AnimatePresence mode="wait">
        {state.isLocked ? (
          <LockScreen key="lock" time={state.time} onUnlock={unlock} />
        ) : (
          <HomeScreen 
            key="home" 
            installedApps={state.installedApps} 
            onOpenApp={openApp} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {state.activeAppId && activeAppConfig && (
          <AppWindow
            key={state.activeAppId}
            id={state.activeAppId}
            name={activeAppConfig.name}
            onClose={closeApp}
            accentColor={state.currentTheme.accentColor}
          >
            {renderAppContent()}
          </AppWindow>
        )}
      </AnimatePresence>

      {/* OS Toast / Global Overlays can go here */}
    </PhoneFrame>
  );
}
