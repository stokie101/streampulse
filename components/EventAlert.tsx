
import React, { useEffect, useState } from 'react';
import { StreamEvent, EventType } from '../types.ts';
import { Gift, UserPlus, Zap } from 'lucide-react';

interface EventAlertProps {
  event: StreamEvent;
  onDone: () => void;
  duration?: number;
}

export const EventAlert: React.FC<EventAlertProps> = ({ event, onDone, duration = 5000 }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 700); // Wait for transition
    }, duration);
    return () => clearTimeout(timer);
  }, [onDone, duration]);

  const getIcon = () => {
    switch (event.type) {
      case EventType.GIFT: return <Gift className="w-16 h-16 text-yellow-400" />;
      case EventType.FOLLOW: return <UserPlus className="w-16 h-16 text-blue-400" />;
      default: return <Zap className="w-16 h-16 text-purple-400" />;
    }
  };

  return (
    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) transform ${visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
      <div className="relative group">
        {/* Extreme Glow Background */}
        <div className="absolute -inset-2 bg-gradient-to-r from-rose-600 via-yellow-400 to-blue-600 rounded-[3rem] blur-2xl opacity-80 animate-pulse"></div>
        
        <div className="relative bg-black/95 backdrop-blur-3xl border-2 border-white/20 p-2 rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] min-w-[500px]">
          <div className="flex items-center gap-10 px-12 py-10">
            <div className="flex-shrink-0 animate-[bounce_3s_infinite] drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
              {getIcon()}
            </div>
            <div className="flex flex-col">
              <h3 className="text-5xl font-bebas tracking-[0.3em] text-white leading-none mb-3 italic">
                {event.type === EventType.GIFT ? 'LEGENDARY GIFT' : 'NEW FOLLOWER'}
              </h3>
              <p className="text-3xl font-black text-white/95 uppercase tracking-tighter">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-rose-500 to-purple-500 drop-shadow-sm">
                  {event.username}
                </span> 
                {event.type === EventType.GIFT ? ` BROUGHT A ${event.data?.giftName}` : ' JOINED THE CLUB!'}
              </p>
            </div>
          </div>
          
          <div className="h-2 w-full bg-white/5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-rose-500 via-yellow-500 to-blue-500 animate-[shimmer_2s_infinite]" 
              style={{ backgroundSize: '200% 100%', transition: `width ${duration}ms linear` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
