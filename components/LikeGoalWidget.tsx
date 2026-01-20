
import React from 'react';
import { Heart } from 'lucide-react';

interface LikeGoalWidgetProps {
  current: number;
  target: number;
  color: string;
  title: string;
}

export const LikeGoalWidget: React.FC<LikeGoalWidgetProps> = ({ current, target, color, title }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="flex flex-col items-center p-6 bg-black/40 border border-white/10 rounded-[2.5rem] min-w-[320px] backdrop-blur-xl shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 blur-3xl rounded-full" />
      
      <div className="flex flex-col items-center gap-2 mb-6">
        <div className="p-4 rounded-3xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" style={{ backgroundColor: `${color}15`, color }}>
          <Heart fill={color} className="w-8 h-8" />
        </div>
        <h2 className="font-bebas text-4xl text-white tracking-[0.2em] uppercase italic drop-shadow-lg">
          {title || 'LIKE GOAL'}
        </h2>
      </div>

      <div className="w-full space-y-3">
        <div className="w-full h-10 bg-zinc-900 rounded-2xl p-1 border border-white/5 relative shadow-inner">
          <div 
            className="h-full rounded-xl transition-all duration-1000 ease-out relative"
            style={{ width: `${percentage}%`, backgroundColor: color, boxShadow: `0 0 20px ${color}40` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center font-black text-white text-xs tracking-widest drop-shadow-md">
            {current.toLocaleString()} / {target.toLocaleString()}
          </div>
        </div>
        <p className="text-[10px] text-center font-black text-zinc-500 tracking-[0.3em]">{Math.floor(percentage)}% COMPLETED</p>
      </div>
    </div>
  );
};
