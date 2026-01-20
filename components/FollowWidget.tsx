
import React from 'react';
import { UserPlus } from 'lucide-react';

interface FollowWidgetProps {
  current: number;
  target: number;
  color: string;
  title: string;
}

export const FollowWidget: React.FC<FollowWidgetProps> = ({ current, target, color, title }) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="flex flex-col items-center p-4 min-w-[300px]">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-full" style={{ backgroundColor: color }}>
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <span className="font-bebas text-4xl text-white tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">
          {title || 'FOLLOWER GOAL'}
        </span>
      </div>
      
      <div className="w-full h-8 bg-black/40 border border-white/20 rounded-full overflow-hidden backdrop-blur-sm relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
        <div 
          className="h-full transition-all duration-1000 ease-out relative"
          style={{ 
            width: `${percentage}%`, 
            backgroundColor: color,
            boxShadow: `0 0 20px ${color}`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-white/20" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,1)] text-sm tracking-widest">
          {current.toLocaleString()} / {target.toLocaleString()}
        </div>
      </div>
    </div>
  );
};
