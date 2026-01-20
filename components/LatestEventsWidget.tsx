
import React from 'react';
import { StreamEvent, EventType } from '../types.ts';
import { UserPlus, Gift, Heart, Share2, Star } from 'lucide-react';

interface LatestEventsWidgetProps {
  events: StreamEvent[];
  color: string;
}

export const LatestEventsWidget: React.FC<LatestEventsWidgetProps> = ({ events, color }) => {
  const getIcon = (type: EventType) => {
    switch (type) {
      case EventType.FOLLOW: return <UserPlus size={14} />;
      case EventType.GIFT: return <Gift size={14} />;
      case EventType.LIKE: return <Heart size={14} />;
      case EventType.SHARE: return <Share2 size={14} />;
      case EventType.SUBSCRIBE: return <Star size={14} />;
    }
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl min-w-[300px] max-h-[400px] overflow-hidden">
      <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-2 px-2">RECENT ACTIVITY</h3>
      <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-2">
        {events.length === 0 ? (
          <p className="text-[10px] text-zinc-700 font-bold uppercase text-center py-4">Waiting for signals...</p>
        ) : (
          events.slice(0, 5).map((ev) => (
            <div key={ev.id} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl animate-in slide-in-from-right duration-500">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}20`, color }}>
                {getIcon(ev.type)}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-bold text-white truncate">{ev.username}</span>
                <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest leading-none">
                  {ev.type === EventType.GIFT ? `Sent ${ev.data?.giftName}` : ev.type}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
