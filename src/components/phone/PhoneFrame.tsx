import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import * as Icons from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  wallpaper: string;
  time: Date;
  battery: number;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children, wallpaper, time, battery }) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 p-4 sm:p-8 font-sans selection:bg-white/30">
      {/* Device Body */}
      <div className="relative w-[340px] h-[720px] bg-black rounded-[50px] shadow-[0_0_0_8px_#1a1a1a,0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden border-[4px] border-black">
        {/* Screen Content */}
        <div 
          className="relative w-full h-full bg-cover bg-center overflow-hidden transition-all duration-700"
          style={{ backgroundImage: `url(${wallpaper})` }}
        >
          {/* Status Bar */}
          <div className="absolute top-0 w-full h-8 flex items-center justify-between px-8 z-50 text-white/90 text-[11px] font-medium tracking-wide bg-gradient-to-b from-black/20 to-transparent">
            <div>{formatTime(time)}</div>
            <div className="flex items-center gap-2">
              <Icons.Wifi size={12} />
              <div className="flex items-center gap-1">
                <span>{battery}%</span>
                <Icons.Battery size={14} className="rotate-90" />
              </div>
            </div>
          </div>

          {/* Dynamic Island / Notch */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-[60] flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-slate-800 rounded-full mr-12" />
            <div className="w-2 h-2 bg-slate-900 rounded-full" />
          </div>

          <main className="relative w-full h-full pt-8">
            {children}
          </main>

          {/* Navigation Bar */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/40 rounded-full z-50 mix-blend-difference" />
        </div>
      </div>
    </div>
  );
};
