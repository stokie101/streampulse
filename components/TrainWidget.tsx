
import React from 'react';
import { Zap, Timer } from 'lucide-react';

interface TrainWidgetProps {
  level: number;
  timeLeft: number;
  maxTime: number;
  color: string;
}

export const TrainWidget: React.FC<TrainWidgetProps> = ({ level, timeLeft, maxTime, color }) => {
  const percentage = (timeLeft / maxTime) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col gap-3 p-6 bg-black/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl min-w-[340px]">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-zinc-800 animate-pulse" style={{ color }}>
            <Zap size={20} fill="currentColor" />
          </div>
          <div>
            <h3 className="text-3xl font-bebas text-white leading-none tracking-widest italic">HYPE TRAIN</h3>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">LEVEL {level}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white font-mono font-bold text-xl">
          <Timer size={18} className="text-zinc-500" />
          {minutes}:{seconds.toString().padStart(2, '0')}
        </div>
      </div>

      <div className="w-full h-4 bg-zinc-900 rounded-full overflow-hidden p-[2px] border border-white/5">
        <div 
          className="h-full rounded-full transition-all duration-1000 relative"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_1.5s_infinite]" />
        </div>
      </div>
      
      <div className="flex justify-between text-[9px] font-bold text-zinc-600 tracking-tighter">
        <span>KEEP IT GOING!</span>
        <span>NEXT LEVEL AT 100%</span>
      </div>
    </div>
  );
};
