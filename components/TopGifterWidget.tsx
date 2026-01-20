
import React from 'react';
import { Trophy } from 'lucide-react';

interface TopGifterWidgetProps {
  username: string;
  color: string;
}

export const TopGifterWidget: React.FC<TopGifterWidgetProps> = ({ username, color }) => {
  return (
    <div className="flex items-center gap-5 bg-black/90 border-2 border-white/5 p-6 rounded-3xl min-w-[300px] shadow-2xl group overflow-hidden relative">
      <div className="relative z-10 flex items-center gap-4">
        <div className="p-4 bg-yellow-500/10 rounded-2xl border border-yellow-500/20 shadow-[0_0_20px_rgba(234,179,8,0.1)] group-hover:rotate-12 transition-transform">
          <Trophy className="text-yellow-500 w-6 h-6" fill="currentColor" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] leading-none mb-1">MVP SUPPORTER</span>
          <span className="text-3xl font-bebas text-white tracking-widest leading-none italic uppercase">
            {username || 'NO TOP GIFTER'}
          </span>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </div>
  );
};
