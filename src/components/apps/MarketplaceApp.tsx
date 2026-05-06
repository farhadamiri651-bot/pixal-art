import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

const MARKET_ITEMS = [
  { id: 't1', name: 'Emerald Glass', type: 'Theme', price: '$1.99', icon: 'Palette', color: 'bg-emerald-500' },
  { id: 'a1', name: 'Crypto Tracker', type: 'App', price: '$0.00', icon: 'TrendingUp', color: 'bg-orange-500' },
  { id: 't2', name: 'Cyberpunk Red', type: 'Theme', price: '$2.50', icon: 'Zap', color: 'bg-red-500' },
  { id: 'a2', name: 'Zen Audio', type: 'App', price: '$3.99', icon: 'Music', color: 'bg-teal-500' },
];

export const MarketplaceApp: React.FC = () => {
  return (
    <div className="p-6 text-white space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-black italic tracking-tighter">Market</h2>
        <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/10">
          <Icons.CircleDollarSign size={14} className="text-yellow-500" />
          <span className="text-xs font-bold font-mono">1,240</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-pink-600 to-rose-400 rounded-3xl p-5 shadow-lg shadow-pink-500/20 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-1">Theme Contest</h3>
          <p className="text-sm text-white/80 mb-4 max-w-[160px]">Create and win 5,000 Pixel Credits!</p>
          <button className="bg-white text-rose-600 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-tight active:scale-95 transition-all">
            Join Now
          </button>
        </div>
        <Icons.Star size={80} className="absolute -right-4 -bottom-4 opacity-20 rotate-12" />
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 italic">Trending</h4>
          <span className="text-[10px] font-bold text-pink-400">View All</span>
        </div>

        {MARKET_ITEMS.map((item, idx) => {
           const Icon = (Icons as any)[item.icon] || Icons.HelpCircle;
           return (
             <motion.div 
               key={item.id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: idx * 0.1 }}
               className="bg-white/5 border border-white/[0.03] rounded-3xl p-4 flex items-center justify-between group hover:bg-white/10 transition-all cursor-pointer"
             >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-lg`}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{item.name}</div>
                    <div className="text-[10px] text-white/40 font-bold uppercase tracking-tight">{item.type}</div>
                  </div>
                </div>
                <button className="bg-white/10 hover:bg-white hover:text-slate-900 border border-white/10 px-4 py-2 rounded-xl text-xs font-black transition-all">
                  {item.price === '$0.00' ? 'FREE' : item.price}
                </button>
             </motion.div>
           );
        })}
      </div>

      <div className="pt-2">
         <div className="text-center p-4 rounded-3xl border-2 border-dashed border-white/10">
            <Icons.Rocket size={24} className="mx-auto mb-2 text-white/20" />
            <p className="text-[11px] text-white/40 font-medium">Wanna sell your creations?<br/><span className="text-pink-400 font-bold">Apply for Dev Program</span></p>
         </div>
      </div>
    </div>
  );
};
