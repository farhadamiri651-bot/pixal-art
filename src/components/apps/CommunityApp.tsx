import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';
import { Post } from '../../types';

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    userId: 'u1',
    username: 'LunaDev',
    content: "Just finished my new theme 'Nebula Glow'! Available now in the market.",
    likes: 42,
    type: 'theme',
    timestamp: Date.now() - 3600000,
  },
  {
    id: '2',
    userId: 'u2',
    username: 'GhostInShell',
    content: "Who wants to collab on a rogue-lite RPG for PixelOS?",
    likes: 12,
    type: 'text',
    timestamp: Date.now() - 7200000,
  },
  {
    id: '3',
    userId: 'u3',
    username: 'AestheticKing',
    content: "My setup for today 💅 #PixelOS #CustomTheme",
    likes: 89,
    type: 'text',
    timestamp: Date.now() - 10800000,
  }
];

export const CommunityApp: React.FC = () => {
  const [posts, setPosts] = useState(MOCK_POSTS);

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="text-2xl font-black text-white italic tracking-tighter">Connect</h2>
        <div className="h-[2px] flex-1 bg-gradient-to-r from-indigo-500 to-transparent opacity-50" />
      </div>

      <div className="bg-white/5 border border-white/5 rounded-3xl p-4 mb-4">
        <div className="flex gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aura" alt="Me" referrerPolicy="no-referrer" />
          </div>
          <textarea 
            placeholder="Share your creation..."
            className="bg-transparent flex-1 resize-none outline-none text-white text-sm py-2 placeholder:text-white/20"
          />
        </div>
        <div className="flex justify-between items-center border-t border-white/5 pt-3">
          <div className="flex gap-4 text-white/50">
             <Icons.Image size={18} />
             <Icons.AppWindow size={18} />
             <Icons.Smile size={18} />
          </div>
          <button className="bg-indigo-600 text-white rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-wider active:scale-95 transition-all">
            Post
          </button>
        </div>
      </div>

      <div className="space-y-4 pb-12">
        {posts.map(post => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/40 rounded-3xl p-5 border border-white/[0.03]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600" />
              <div>
                <div className="text-sm font-bold text-white">{post.username}</div>
                <div className="text-[10px] text-white/30 font-medium">2 hours ago</div>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              {post.content}
            </p>
            <div className="flex items-center gap-6 text-white/40">
              <button className="flex items-center gap-1.5 hover:text-red-400 transition-colors">
                <Icons.Heart size={18} />
                <span className="text-xs font-bold">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors">
                <Icons.MessageCircle size={18} />
                <span className="text-xs font-bold">4</span>
              </button>
              <button className="flex items-center gap-1.5 hover:text-white transition-colors ml-auto">
                <Icons.Share2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
