
import React from 'react';
import { UserPlus } from 'lucide-react';

interface FollowCountWidgetProps {
  current: number;
  color: string;
}

export const FollowCountWidget: React.FC<FollowCountWidgetProps> = ({ current, color }) => {
  return (
    <div className="flex items-center gap-4 bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] min-w-[240px] shadow-2xl relative overflow-hidden group">
      <div className="p-4 rounded-2xl bg-zinc-900/50 shadow-lg group-hover:scale-110 transition-transform duration-500" style={{ color }}>
        <UserPlus size={24} />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] leading-none mb-1">TOTAL FOLLOWERS</span>
        <span className="text-4xl font-bebas text-white tracking-widest leading-none italic">
          {current.toLocaleString()}
        </span>
      </div>
    </div>
  );
};
