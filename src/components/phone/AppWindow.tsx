import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { AppID } from '../../types';

interface AppWindowProps {
  id: AppID;
  name: string;
  onClose: () => void;
  children: React.ReactNode;
  accentColor: string;
}

export const AppWindow: React.FC<AppWindowProps> = ({ id, name, onClose, children, accentColor }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 100 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 50 }}
      className="absolute inset-0 z-50 flex flex-col bg-slate-900 overflow-hidden"
    >
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-6 pt-2 select-none">
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white/70 active:scale-90 transition-all"
        >
          <Icons.X size={20} />
        </button>
        <span className="text-white font-semibold text-sm tracking-wide">{name}</span>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </motion.div>
  );
};
