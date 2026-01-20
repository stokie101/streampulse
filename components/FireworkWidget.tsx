
import React, { useState, useEffect, useRef } from 'react';
import { StreamEvent, EventType } from '../types.ts';

interface FireworkWidgetProps {
  latestEvent?: StreamEvent;
  color?: string;
  speedMultiplier?: number; // 1 to 5, higher is slower
  volume?: number; // 0 to 100
}

interface FireworkInstance {
  id: string;
  targetX: number;
  targetY: number;
  username: string;
  giftName: string;
  phase: 'launch' | 'explode' | 'cleanup';
  particles: { id: number; angle: number; velocity: number; size: number; delay: number }[];
}

export const FireworkWidget: React.FC<FireworkWidgetProps> = ({ 
  latestEvent, 
  color = '#e11d48',
  speedMultiplier = 2,
  volume = 80
}) => {
  const [fireworks, setFireworks] = useState<FireworkInstance[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playSound = (type: 'launch' | 'boom') => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume / 100, ctx.currentTime);
      masterGain.connect(ctx.destination);
      
      if (type === 'launch') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(80, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + (1.8 * speedMultiplier / 2));
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (1.8 * speedMultiplier / 2));
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        osc.stop(ctx.currentTime + (1.8 * speedMultiplier / 2));
      } else {
        // Deeper "Thud" Boom
        const bufferSize = ctx.sampleRate * 2.5;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 1.8);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.8, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        noise.start();
      }
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  };

  useEffect(() => {
    if (latestEvent && latestEvent.type === EventType.GIFT) {
      const id = Math.random().toString(36).substr(2, 9);
      const targetX = 15 + Math.random() * 70;
      const targetY = 10 + Math.random() * 40;

      const particles = Array.from({ length: 90 }).map((_, i) => ({
        id: i,
        angle: Math.random() * Math.PI * 2,
        velocity: 1 + Math.random() * 3,
        size: 3 + Math.random() * 7,
        delay: Math.random() * 0.5
      }));

      const newFirework: FireworkInstance = {
        id, targetX, targetY,
        username: latestEvent.username,
        giftName: latestEvent.data?.giftName || 'GIFT',
        phase: 'launch',
        particles
      };

      setFireworks(prev => [...prev, newFirework]);
      playSound('launch');

      const launchTime = 1800 * speedMultiplier / 2;
      setTimeout(() => {
        setFireworks(prev => prev.map(f => f.id === id ? { ...f, phase: 'explode' } : f));
        playSound('boom');
      }, launchTime);

      setTimeout(() => {
        setFireworks(prev => prev.filter(f => f.id !== id));
      }, 12000 * speedMultiplier / 2);
    }
  }, [latestEvent, speedMultiplier]);

  return (
    <div className="relative w-full h-full overflow-hidden pointer-events-none bg-transparent">
      {fireworks.map((fw) => (
        <div key={fw.id} className="absolute inset-0">
          
          {fw.phase === 'launch' && (
            <div 
              className="absolute bottom-0 w-1.5 bg-gradient-to-t from-transparent via-white/80 to-white blur-[1px]"
              style={{ 
                left: `${fw.targetX}%`, 
                '--target-y': `${fw.targetY}%`,
                boxShadow: `0 0 25px ${color}`,
                animation: `launchEffect ${1.8 * speedMultiplier / 2}s cubic-bezier(0.1, 0.5, 0.1, 1) forwards`
              } as any}
            />
          )}

          {fw.phase === 'explode' && (
            <div 
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${fw.targetX}%`, top: `${fw.targetY}%` }}
            >
              {fw.particles.map((p) => (
                <div
                  key={p.id}
                  className="absolute rounded-full opacity-0"
                  style={{
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    backgroundColor: color,
                    boxShadow: `0 0 15px ${color}, 0 0 30px ${color}`,
                    animation: `driftEffect ${8 * speedMultiplier / 2}s cubic-bezier(0, 0.5, 0.2, 1) forwards`,
                    animationDelay: `${p.delay}s`,
                    '--angle': p.angle,
                    '--velocity': p.velocity,
                  } as any}
                />
              ))}

              <div 
                className="flex flex-col items-center mt-20"
                style={{ animation: `textMegaReveal ${9 * speedMultiplier / 2}s ease-out forwards` }}
              >
                <span 
                  className="font-bebas text-[12rem] text-white tracking-[0.25em] italic uppercase whitespace-nowrap leading-none"
                  style={{ 
                    textShadow: `0 0 50px ${color}, 0 0 100px ${color}, 0 20px 50px rgba(0,0,0,0.9)` 
                  }}
                >
                  {fw.username}
                </span>
                <div className="flex items-center gap-10 mt-8">
                  <div className="h-[3px] w-48 bg-gradient-to-r from-transparent via-white/40 to-white/60" />
                  <span className="text-3xl font-black text-white uppercase tracking-[1.2em] drop-shadow-2xl">
                    SENT {fw.giftName}
                  </span>
                  <div className="h-[3px] w-48 bg-gradient-to-l from-transparent via-white/40 to-white/60" />
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <style>{`
        @keyframes launchEffect {
          0% { transform: translateY(0) scaleY(0); height: 0; opacity: 1; }
          40% { height: 150px; opacity: 1; }
          100% { transform: translateY(calc(var(--target-y) - 100vh)) scaleY(0.01); height: 2px; opacity: 0; }
        }
        @keyframes driftEffect {
          0% { transform: translate(0, 0) scale(1.5); opacity: 1; }
          20% { opacity: 1; }
          100% { 
            transform: translate(
              calc(cos(var(--angle)) * var(--velocity) * 450px), 
              calc(sin(var(--angle)) * var(--velocity) * 450px + 600px)
            ) scale(0); 
            opacity: 0; 
          }
        }
        @keyframes textMegaReveal {
          0% { transform: scale(0.7) translateY(80px); opacity: 0; filter: blur(50px); }
          8% { transform: scale(1.05) translateY(0); opacity: 1; filter: blur(0px); }
          12% { transform: scale(1) translateY(0); opacity: 1; }
          85% { transform: scale(1.02) translateY(-60px); opacity: 1; filter: blur(0px); }
          100% { transform: scale(1.4) translateY(-180px); opacity: 0; filter: blur(60px); }
        }
      `}</style>
    </div>
  );
};
