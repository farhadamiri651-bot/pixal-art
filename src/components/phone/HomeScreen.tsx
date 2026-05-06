import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { AppConfig, AppID } from '../../types';
import { APPS } from '../../constants';

interface HomeScreenProps {
  installedApps: AppID[];
  onOpenApp: (id: AppID) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ installedApps, onOpenApp }) => {
  const visibleApps = APPS.filter(app => installedApps.includes(app.id));

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-full px-6 pt-12"
    >
      {/* Search Bar Widget */}
      <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 mb-10 flex items-center gap-3">
        <Icons.Search size={18} className="text-white/50" />
        <span className="text-white/30 text-sm font-medium">Search PixelOS...</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-y-8 gap-x-4">
        {visibleApps.map((app, index) => {
          const Icon = (Icons as any)[app.icon] || Icons.HelpCircle;
          return (
            <motion.button
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onOpenApp(app.id)}
              className="flex flex-col items-center gap-1.5 focus:outline-none group"
            >
              <div className={
                `w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform active:scale-90 group-hover:scale-105 ${app.color}`
              }>
                <Icon size={30} strokeWidth={2.5} />
              </div>
              <span className="text-[11px] text-white font-medium tracking-wide drop-shadow-md">
                {app.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Dock (Bottom fixed apps) */}
      <div className="absolute bottom-8 left-6 right-6 bg-white/20 backdrop-blur-xl border border-white/20 rounded-[32px] p-3 flex justify-around items-center">
        {visibleApps.slice(0, 4).map(app => {
           const Icon = (Icons as any)[app.icon] || Icons.HelpCircle;
           return (
             <button 
              key={`dock-${app.id}`} 
              onClick={() => onOpenApp(app.id)}
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white scale-100 active:scale-90 transition-transform"
             >
                <Icon size={24} />
             </button>
           );
        })}
      </div>
    </motion.div>
  );
};
