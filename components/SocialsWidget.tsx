
import React, { useState, useEffect } from 'react';
import { Twitter, Instagram, Youtube, MessageCircle } from 'lucide-react';

interface SocialsWidgetProps {
  handles: { icon: any; label: string; value: string; color: string }[];
}

export const SocialsWidget: React.FC<SocialsWidgetProps> = ({ handles }) => {
  const [index, setIndex] = useState(0);
  const activeHandles = handles.filter(h => h.value);

  useEffect(() => {
    if (activeHandles.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeHandles.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [activeHandles.length]);

  if (activeHandles.length === 0) return null;

  const current = activeHandles[index];

  return (
    <div className="flex items-center gap-4 bg-black/80 border border-white/10 rounded-2xl px-6 py-4 min-w-[280px] shadow-2xl relative overflow-hidden group">
      <div className="p-3 rounded-xl bg-zinc-900/50 transition-colors duration-500" style={{ color: current.color }}>
        {current.icon}
      </div>
      <div className="flex flex-col overflow-hidden">
        <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">{current.label}</span>
        <span className="text-2xl font-bebas text-white tracking-[0.1em] truncate italic">{current.value}</span>
      </div>
    </div>
  );
};
