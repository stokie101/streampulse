
import React from 'react';
import { Share2 } from 'lucide-react';

interface ShareGoalWidgetProps {
  current: number;
  target: number;
  color: string;
  title: string;
}

export const ShareGoalWidget: React.FC<ShareGoalWidgetProps> = ({ current, target, color, title }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="flex items-center gap-6 p-6 bg-black/80 border-2 border-white/5 rounded-3xl min-w-[360px] shadow-2xl relative overflow-hidden group">
      <div className="flex-shrink-0 relative">
        <div className="p-4 rounded-2xl bg-zinc-900 transition-all duration-300 group-hover:bg-white group-hover:text-black" style={{ color }}>
          <Share2 className="w-6 h-6" />
        </div>
        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-black animate-ping" />
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex justify-between items-end">
          <h3 className="font-bebas text-2xl text-white tracking-widest leading-none">{title || 'SHARE GOAL'}</h3>
          <span className="text-[10px] font-black text-zinc-500">{current}/{target}</span>
        </div>
        <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
};
