
import React, { useState, useEffect } from 'react';
import { User, Gift, Trophy } from 'lucide-react';

interface TickerWidgetProps {
  lastFollower: string;
  lastGifter: string;
  topGifter: string;
  color: string;
}

export const TickerWidget: React.FC<TickerWidgetProps> = ({ lastFollower, lastGifter, topGifter, color }) => {
  const [index, setIndex] = useState(0);
  const items = [
    { icon: <User size={16} />, label: 'LAST FOLLOW', value: lastFollower || '---' },
    { icon: <Gift size={16} />, label: 'LAST GIFT', value: lastGifter || '---' },
    { icon: <Trophy size={16} />, label: 'TOP GIFTER', value: topGifter || '---' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <div className="flex items-center bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 min-w-[320px] shadow-2xl overflow-hidden relative group">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <div className="flex items-center gap-4 transition-all duration-500 transform">
        <div className="p-2 rounded-lg bg-zinc-800" style={{ color }}>
          {items[index].icon}
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] leading-none mb-1">
            {items[index].label}
          </span>
          <span className="text-xl font-bebas text-white tracking-widest leading-none uppercase italic">
            {items[index].value}
          </span>
        </div>
      </div>
      
      <div className="ml-auto flex gap-1">
        {items.map((_, i) => (
          <div 
            key={i} 
            className={`w-1 h-4 rounded-full transition-all duration-300 ${i === index ? 'opacity-100 scale-y-125' : 'opacity-20 scale-y-75'}`} 
            style={{ backgroundColor: color }} 
          />
        ))}
      </div>
    </div>
  );
};
