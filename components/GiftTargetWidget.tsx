
import React from 'react';
import { Gift } from 'lucide-react';

interface GiftTargetWidgetProps {
  current: number;
  target: number;
  color: string;
  title: string;
}

export const GiftTargetWidget: React.FC<GiftTargetWidgetProps> = ({ current, target, color, title }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="flex flex-col items-start p-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl min-w-[380px] shadow-2xl">
      <div className="flex justify-between w-full items-end mb-4">
        <div>
          <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Current Goal</p>
          <h2 className="text-4xl font-bebas text-white tracking-widest leading-none drop-shadow-md">
            {title || 'GIFT TARGET'}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bebas text-white drop-shadow-lg" style={{ color }}>{Math.floor(percentage)}%</p>
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="flex justify-between text-[10px] font-black text-zinc-500 tracking-widest">
          <span>{current.toLocaleString()} DIAMONDS</span>
          <span>{target.toLocaleString()}</span>
        </div>
        <div className="w-full h-4 bg-zinc-900/80 rounded-full overflow-hidden border border-white/5 p-[2px]">
          <div 
            className="h-full transition-all duration-1000 ease-in-out rounded-full relative"
            style={{ width: `${percentage}%`, backgroundColor: color }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" style={{ backgroundSize: '200% 100%' }} />
            <div className="absolute inset-0 shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
          </div>
        </div>
      </div>
    </div>
  );
};
