import React from 'react';
import * as Icons from 'lucide-react';
import { format } from 'date-fns';

export const ClockApp: React.FC = () => {
  const now = new Date();

  return (
    <div className="p-8 flex flex-col items-center text-white">
      <div className="text-6xl font-extralight tracking-tighter my-8 italic">
        {format(now, 'HH:mm:ss')}
      </div>
      
      <div className="w-full space-y-6">
        <div className="p-4 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
          <div>
            <div className="text-sm opacity-50 uppercase tracking-widest font-semibold">Tehran</div>
            <div className="text-xl font-medium">IRDT</div>
          </div>
          <div className="text-2xl font-light">08:43</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
          <div>
            <div className="text-sm opacity-50 uppercase tracking-widest font-semibold">New York</div>
            <div className="text-xl font-medium">EDT</div>
          </div>
          <div className="text-2xl font-light">00:13</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl flex justify-between items-center border border-white/5">
          <div>
            <div className="text-sm opacity-50 uppercase tracking-widest font-semibold">Tokyo</div>
            <div className="text-xl font-medium">JST</div>
          </div>
          <div className="text-2xl font-light">13:13</div>
        </div>
      </div>

      <button className="mt-12 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 active:scale-95 transition-all">
        <Icons.Plus size={28} />
      </button>
    </div>
  );
};
