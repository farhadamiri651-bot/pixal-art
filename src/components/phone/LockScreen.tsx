import React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

interface LockScreenProps {
  time: Date;
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ time, onUnlock }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -200 }}
      className="absolute inset-0 flex flex-col items-center justify-between py-24 z-40 bg-black/10 backdrop-blur-[2px]"
    >
      <div className="text-center text-white select-none">
        <Icons.Lock size={20} className="mx-auto mb-4 opacity-70" />
        <h1 className="text-7xl font-light tracking-tight mb-1">
          {format(time, 'HH:mm')}
        </h1>
        <p className="text-lg font-medium opacity-80">
          {format(time, 'EEEE, d MMMM')}
        </p>
      </div>

      <motion.button
        onClick={onUnlock}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer group"
      >
        <Icons.ChevronUp size={24} className="animate-bounce" />
        <span className="text-xs uppercase tracking-[0.2em] font-semibold">Swipe up to unlock</span>
      </motion.button>
    </motion.div>
  );
};
