import React from 'react';
import * as Icons from 'lucide-react';
import { DEFAULT_THEMES } from '../../constants';
import { Theme } from '../../types';

interface SettingsAppProps {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  onLock: () => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({ currentTheme, onThemeChange, onLock }) => {
  return (
    <div className="p-6 space-y-8 text-white">
      <h2 className="text-2xl font-bold">Settings</h2>

      <section className="space-y-4">
        <h3 className="text-xs uppercase tracking-widest text-white/40 font-bold">Personalization</h3>
        <div className="grid grid-cols-2 gap-4">
          {DEFAULT_THEMES.map(theme => (
            <button
              key={theme.id}
              onClick={() => onThemeChange(theme)}
              className={`relative aspect-[9/16] rounded-2xl overflow-hidden border-2 transition-all ${
                currentTheme.id === theme.id ? 'border-purple-500 scale-95 shadow-lg shadow-purple-500/20' : 'border-white/10 opacity-70'
              }`}
            >
              <img src={theme.wallpaper} className="w-full h-full object-cover" alt={theme.name} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3">
                <span className="text-[10px] font-bold uppercase tracking-tight">{theme.name}</span>
              </div>
              {currentTheme.id === theme.id && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                  <Icons.Check size={12} className="text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-white/40 font-bold">System</h3>
        <div className="bg-white/5 rounded-[24px] border border-white/5 overflow-hidden">
          <button 
            onClick={onLock}
            className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors border-b border-white/5"
          >
            <div className="flex items-center gap-3">
              <Icons.Lock size={18} className="text-blue-400" />
              <span className="text-sm font-medium">Lock Phone</span>
            </div>
            <Icons.ChevronRight size={16} className="text-white/20" />
          </button>
          <div className="p-4 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-3">
              <Icons.Wifi size={18} className="text-green-400" />
              <span className="text-sm font-medium">Wi-Fi</span>
            </div>
            <div className="text-xs text-white/40 font-medium">Pixel_Net_5G</div>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icons.Info size={18} className="text-gray-400" />
              <span className="text-sm font-medium">About PixelOS</span>
            </div>
            <div className="text-xs text-white/40 font-medium">v1.2.0-Alpha</div>
          </div>
        </div>
      </section>

      <div className="pt-12 text-center">
        <p className="text-[10px] opacity-30 uppercase tracking-[0.3em]">Handcrafted for Aura Community</p>
      </div>
    </div>
  );
};
