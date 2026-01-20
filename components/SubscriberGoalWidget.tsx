
import React from 'react';
import { Star } from 'lucide-react';

interface SubscriberGoalWidgetProps {
  current: number;
  target: number;
  color: string;
  title: string;
}

export const SubscriberGoalWidget: React.FC<SubscriberGoalWidgetProps> = ({ current, target, color, title }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="flex flex-col items-center p-6 bg-black/40 border border-white/10 rounded-[2rem] min-w-[340px] shadow-2xl relative overflow-hidden group">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-2xl bg-zinc-900/50 group-hover:rotate-12 transition-transform" style={{ color }}>
          <Star fill="currentColor" size={24} />
        </div>
        <h2 className="font-bebas text-3xl text-white tracking-widest uppercase italic">{title || 'SUB GOAL'}</h2>
      </div>
      <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden mb-2">
        <div className="h-full transition-all duration-1000" style={{ width: `${percentage}%`, backgroundColor: color }} />
      </div>
      <div className="flex justify-between w-full font-black text-[10px] text-zinc-500 tracking-widest">
        <span>{current}</span>
        <span>{target} SUBS</span>
      </div>
    </div>
  );
};
