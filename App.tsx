
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Gift, UserPlus, Sparkles, Copy, Check, BellRing, Monitor, 
  Twitter, Instagram, Youtube, MessageCircle, Trophy, Target, 
  TrendingUp, Activity, Zap, Palette, Trash2, Eye, EyeOff, Volume2, Clock, Maximize2,
  Wind, MousePointer2
} from 'lucide-react';
import { EventType, StreamEvent, AppState, WidgetSettings } from './types.ts';

// Widget Imports
import { FollowWidget } from './components/FollowWidget.tsx';
import { GiftTargetWidget } from './components/GiftTargetWidget.tsx';
import { LikeGoalWidget } from './components/LikeGoalWidget.tsx';
import { ShareGoalWidget } from './components/ShareGoalWidget.tsx';
import { SubscriberGoalWidget } from './components/SubscriberGoalWidget.tsx';
import { EventAlert } from './components/EventAlert.tsx';
import { TickerWidget } from './components/TickerWidget.tsx';
import { TrainWidget } from './components/TrainWidget.tsx';
import { SocialsWidget } from './components/SocialsWidget.tsx';
import { FireworkWidget } from './components/FireworkWidget.tsx';
import { FollowCountWidget } from './components/FollowCountWidget.tsx';
import { GiftCountWidget } from './components/GiftCountWidget.tsx';
import { TopGifterWidget } from './components/TopGifterWidget.tsx';

const STORAGE_KEY = 'streampulse_studio_v8_final';

const INITIAL_SETTINGS: WidgetSettings = {
  followTarget: 1000, followCurrent: 842, followColor: '#3b82f6', followTitle: 'FOLLOWER GOAL', followBg: 'rgba(0,0,0,0.6)',
  subTarget: 100, subCurrent: 42, subColor: '#f59e0b', subTitle: 'SUBSCRIBER GOAL', subBg: 'rgba(0,0,0,0.6)',
  giftTarget: 50000, giftCurrent: 12450, giftColor: '#e11d48', giftTitle: 'DIAMOND GOAL', giftBg: 'rgba(0,0,0,0.6)',
  likeTarget: 100000, likeCurrent: 45200, likeColor: '#ec4899', likeTitle: 'LIKE GOAL', likeBg: 'rgba(0,0,0,0.6)',
  shareTarget: 500, shareCurrent: 124, shareColor: '#10b981', shareTitle: 'SHARE GOAL', shareBg: 'rgba(0,0,0,0.6)',
  trainLevel: 3, trainTime: 180, trainMax: 300, trainColor: '#f59e0b',
  tickerColor: '#8b5cf6', tickerSpeed: 5, lastFollower: 'NeonVibe', lastGifter: 'GiftMaster',
  socialTwitter: '@StreamPulse', socialDiscord: 'discord.gg/stream', socialInstagram: 'instapulse', socialYoutube: 'StreamPulseTV', socialColor: '#ffffff',
  fireworkColor: '#e11d48', fireworkSpeed: 4, fireworkVolume: 80, topGifter: 'KingDoge',
  alertDuration: 5000, alertVolume: 100, alertGlowIntensity: 100
};

const CATEGORIES = [
  { id: 'goals', label: 'Goal Progress', icon: <Target size={18} /> },
  { id: 'engagement', label: 'Live Engagement', icon: <TrendingUp size={18} /> },
  { id: 'milestones', label: 'Milestones', icon: <Activity size={18} /> },
  { id: 'socials', label: 'Social Media', icon: <Zap size={18} /> },
  { id: 'alerts', label: 'Popup Alerts', icon: <BellRing size={18} /> },
];

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { events: [], settings: INITIAL_SETTINGS };
  });

  const [activeCategory, setActiveCategory] = useState('goals');
  const [activeAlert, setActiveAlert] = useState<{ event: StreamEvent } | null>(null);
  const [lastGiftEvent, setLastGiftEvent] = useState<StreamEvent | undefined>(undefined);
  const [copied, setCopied] = useState<string | null>(null);
  const [isPreviewTransparent, setIsPreviewTransparent] = useState(false);
  
  const eventQueue = useRef<StreamEvent[]>([]);
  const isProcessing = useRef(false);

  const params = new URLSearchParams(window.location.search);
  const widgetMode = params.get('widget');

  useEffect(() => {
    if (widgetMode) {
      const urlSettings: any = {};
      params.forEach((val, key) => {
        if (!isNaN(Number(val)) && key !== 'widget') urlSettings[key] = Number(val);
        else urlSettings[key] = val;
      });
      setAppState(prev => ({ ...prev, settings: { ...prev.settings, ...urlSettings } }));
    }
  }, [widgetMode]);

  useEffect(() => {
    if (!widgetMode) localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  }, [appState, widgetMode]);

  const processQueue = useCallback(() => {
    if (isProcessing.current || eventQueue.current.length === 0) return;
    isProcessing.current = true;
    const nextEvent = eventQueue.current.shift()!;
    setActiveAlert({ event: nextEvent });
    if (nextEvent.type === EventType.GIFT) setLastGiftEvent(nextEvent);
  }, []);

  useEffect(() => {
    if (!activeAlert && eventQueue.current.length > 0) processQueue();
  }, [activeAlert, processQueue]);

  const simulateEvent = (type: EventType) => {
    const names = ['KAIA', 'REX', 'OMEN', 'PULSE', 'JINX', 'LUNA', 'GHOST', 'VOLT'];
    const gifts = [{ name: 'GALAXY BLASTER', val: 5000 }, { name: 'UNIVERSE CRYSTAL', val: 1500 }, { name: 'HYPER COIN', val: 200 }];
    const gift = gifts[Math.floor(Math.random() * gifts.length)];
    const username = names[Math.floor(Math.random() * names.length)];
    
    const newEvent: StreamEvent = {
      id: Math.random().toString(36).substr(2, 9),
      type, username, timestamp: Date.now(),
      data: type === EventType.GIFT ? { giftName: gift.name, giftValue: gift.val } : undefined
    };

    setAppState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        followCurrent: type === EventType.FOLLOW ? prev.settings.followCurrent + 1 : prev.settings.followCurrent,
        giftCurrent: type === EventType.GIFT ? prev.settings.giftCurrent + (gift.val || 0) : prev.settings.giftCurrent,
        lastFollower: type === EventType.FOLLOW ? username : prev.settings.lastFollower,
        lastGifter: type === EventType.GIFT ? username : prev.settings.lastGifter,
      }
    }));

    eventQueue.current.push(newEvent);
    processQueue();
  };

  const updateSetting = (key: keyof WidgetSettings, value: any) => {
    setAppState(prev => ({ ...prev, settings: { ...prev.settings, [key]: value } }));
  };

  const copyUrl = (id: string, keys: (keyof WidgetSettings)[]) => {
    const baseUrl = `${window.location.origin}${window.location.pathname}?widget=${id}`;
    const query = keys.map(k => `${k}=${encodeURIComponent(String(appState.settings[k]))}`).join('&');
    const url = `${baseUrl}&${query}&transparent=true`;
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (widgetMode) {
    const s = appState.settings;
    const transparent = params.get('transparent') === 'true';
    return (
      <div className={`w-screen h-screen flex items-center justify-center overflow-hidden ${transparent ? 'bg-transparent' : 'bg-black/80'}`}>
        {widgetMode === 'follower' && <FollowWidget current={s.followCurrent} target={s.followTarget} color={s.followColor} title={s.followTitle} />}
        {widgetMode === 'sub' && <SubscriberGoalWidget current={s.subCurrent} target={s.subTarget} color={s.subColor} title={s.subTitle} />}
        {widgetMode === 'gift' && <GiftTargetWidget current={s.giftCurrent} target={s.giftTarget} color={s.giftColor} title={s.giftTitle} />}
        {widgetMode === 'like_goal' && <LikeGoalWidget current={s.likeCurrent} target={s.likeTarget} color={s.likeColor} title={s.likeTitle} />}
        {widgetMode === 'share_goal' && <ShareGoalWidget current={s.shareCurrent} target={s.shareTarget} color={s.shareColor} title={s.shareTitle} />}
        {widgetMode === 'fireworks' && <FireworkWidget latestEvent={lastGiftEvent} color={s.fireworkColor} speedMultiplier={s.fireworkSpeed} volume={s.fireworkVolume} />}
        {widgetMode === 'ticker' && <TickerWidget lastFollower={s.lastFollower} lastGifter={s.lastGifter} topGifter={s.topGifter} color={s.tickerColor} />}
        {widgetMode === 'train' && <TrainWidget level={s.trainLevel} timeLeft={s.trainTime} maxTime={s.trainMax} color={s.trainColor} />}
        {widgetMode === 'socials' && <SocialsWidget handles={[
            { icon: <Twitter />, label: 'TWITTER', value: s.socialTwitter, color: '#1DA1F2' },
            { icon: <Instagram />, label: 'INSTAGRAM', value: s.socialInstagram, color: '#E1306C' },
            { icon: <Youtube />, label: 'YOUTUBE', value: s.socialYoutube, color: '#FF0000' },
            { icon: <MessageCircle />, label: 'DISCORD', value: s.socialDiscord, color: '#5865F2' }
          ]} />}
        {widgetMode === 'alerts' && activeAlert && <EventAlert duration={s.alertDuration} event={activeAlert.event} onDone={() => { setActiveAlert(null); isProcessing.current = false; }} />}
      </div>
    );
  }

  const PreviewBox: React.FC<{ id: string; settings: (keyof WidgetSettings)[]; children: React.ReactNode; full?: boolean }> = ({ id, settings, children, full }) => (
    <div className="group relative flex flex-col gap-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">{id.replace('_', ' ')}</h3>
        <button 
          onClick={() => copyUrl(id, settings)}
          className="flex items-center gap-2 text-[10px] font-black text-rose-500 hover:text-rose-400 transition-all uppercase tracking-widest"
        >
          {copied === id ? <Check size={12} /> : <Copy size={12} />}
          {copied === id ? 'COPIED' : 'COPY URL'}
        </button>
      </div>
      <div className={`relative w-full rounded-[2.5rem] border border-white/5 overflow-hidden transition-all duration-500 shadow-2xl ${full ? 'h-[600px]' : 'aspect-video'} ${isPreviewTransparent ? 'bg-transparent' : 'bg-zinc-950'}`}>
        {!isPreviewTransparent && <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />}
        <div className="absolute inset-0 flex items-center justify-center p-8 overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );

  const ControlGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-zinc-900/40 p-10 rounded-[3rem] border border-white/5 space-y-8 h-fit shadow-lg backdrop-blur-md">
      <h3 className="font-bebas text-3xl italic tracking-widest">{title}</h3>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );

  const Input: React.FC<{ label: string; value: any; onChange: (v: any) => void; type?: string; min?: number; max?: number; step?: number }> = ({ label, value, onChange, type = "text", min, max, step }) => (
    <div className="space-y-2">
      <div className="flex justify-between">
        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{label}</label>
        {(type === 'range' || type === 'number') && <span className="text-[10px] font-black text-rose-500">{value}</span>}
      </div>
      <input 
        type={type} 
        value={value} 
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(type === 'number' || type === 'range' ? Number(e.target.value) : e.target.value)}
        className={`w-full bg-black border border-white/10 rounded-2xl px-5 py-4 font-bold text-sm outline-none focus:border-rose-500 transition-colors ${type === 'range' ? 'h-2 p-0 accent-rose-500' : ''}`}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden font-inter">
      {/* SIDEBAR */}
      <aside className="w-80 border-r border-white/5 bg-black flex flex-col p-8 z-[200]">
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(225,29,72,0.4)]">
            <Monitor size={24} />
          </div>
          <div>
            <h1 className="font-bebas text-3xl tracking-widest leading-none italic uppercase">STREAM<span className="text-rose-500">PULSE</span></h1>
            <p className="text-[9px] text-zinc-500 font-black uppercase tracking-[0.4em]">STUDIO PRO</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${activeCategory === cat.id ? 'bg-rose-600 text-white shadow-xl shadow-rose-900/40 scale-[1.02]' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="p-5 bg-zinc-900/50 rounded-3xl border border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Transparency</span>
            <button onClick={() => setIsPreviewTransparent(!isPreviewTransparent)} className="text-rose-500">
              {isPreviewTransparent ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button onClick={() => { if(confirm('Factory Reset?')) setAppState({ events: [], settings: INITIAL_SETTINGS }); }} className="w-full py-4 text-[10px] font-black text-zinc-700 hover:text-rose-500 transition-colors uppercase tracking-widest">
            RESET ALL DATA
          </button>
        </div>
      </aside>

      {/* DASHBOARD */}
      <main className="flex-1 h-screen overflow-y-auto bg-gradient-to-b from-black to-zinc-950">
        <header className="px-12 py-10 flex items-center justify-between border-b border-white/5 sticky top-0 bg-black/90 backdrop-blur-xl z-[100]">
          <h2 className="text-5xl font-bebas tracking-widest italic uppercase">{activeCategory}</h2>
          <div className="flex gap-4">
            <button onClick={() => simulateEvent(EventType.GIFT)} className="px-8 py-4 bg-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-rose-900/20">
              <Gift size={16} /> TEST GIFT
            </button>
            <button onClick={() => simulateEvent(EventType.FOLLOW)} className="px-8 py-4 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
              <UserPlus size={16} /> TEST FOLLOW
            </button>
          </div>
        </header>

        <div className="p-12 max-w-[1400px] mx-auto space-y-40 pb-40">
          
          {activeCategory === 'goals' && (
            <div className="space-y-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <ControlGroup title="Follower Progress">
                  <Input label="Title" value={appState.settings.followTitle} onChange={v => updateSetting('followTitle', v)} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Current" type="number" value={appState.settings.followCurrent} onChange={v => updateSetting('followCurrent', v)} />
                    <Input label="Target" type="number" value={appState.settings.followTarget} onChange={v => updateSetting('followTarget', v)} />
                  </div>
                  <Input label="Color" type="color" value={appState.settings.followColor} onChange={v => updateSetting('followColor', v)} />
                </ControlGroup>
                <PreviewBox id="follower" settings={['followTitle', 'followTarget', 'followCurrent', 'followColor']}>
                  <FollowWidget current={appState.settings.followCurrent} target={appState.settings.followTarget} color={appState.settings.followColor} title={appState.settings.followTitle} />
                </PreviewBox>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <ControlGroup title="Diamond Milestone">
                  <Input label="Title" value={appState.settings.giftTitle} onChange={v => updateSetting('giftTitle', v)} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Current" type="number" value={appState.settings.giftCurrent} onChange={v => updateSetting('giftCurrent', v)} />
                    <Input label="Target" type="number" value={appState.settings.giftTarget} onChange={v => updateSetting('giftTarget', v)} />
                  </div>
                  <Input label="Accent" type="color" value={appState.settings.giftColor} onChange={v => updateSetting('giftColor', v)} />
                </ControlGroup>
                <PreviewBox id="gift" settings={['giftTitle', 'giftTarget', 'giftCurrent', 'giftColor']}>
                  <GiftTargetWidget current={appState.settings.giftCurrent} target={appState.settings.giftTarget} color={appState.settings.giftColor} title={appState.settings.giftTitle} />
                </PreviewBox>
              </div>
            </div>
          )}

          {activeCategory === 'engagement' && (
            <div className="space-y-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <ControlGroup title="Firework Physics">
                  <Input label="Explosion Color" type="color" value={appState.settings.fireworkColor} onChange={v => updateSetting('fireworkColor', v)} />
                  <Input label="Animation Speed (1=Fast, 10=Slow)" type="range" min={1} max={10} step={0.5} value={appState.settings.fireworkSpeed} onChange={v => updateSetting('fireworkSpeed', v)} />
                  <Input label="Explosion Volume" type="range" min={0} max={100} value={appState.settings.fireworkVolume} onChange={v => updateSetting('fireworkVolume', v)} />
                  <button onClick={() => simulateEvent(EventType.GIFT)} className="w-full py-6 bg-rose-600 rounded-3xl font-black text-sm uppercase tracking-[0.2em] shadow-lg hover:shadow-rose-600/20 active:scale-95 transition-all">FIRE TEST BURST</button>
                </ControlGroup>
                <PreviewBox id="fireworks" settings={['fireworkColor', 'fireworkSpeed', 'fireworkVolume']} full>
                    <FireworkWidget latestEvent={lastGiftEvent} color={appState.settings.fireworkColor} speedMultiplier={appState.settings.fireworkSpeed} volume={appState.settings.fireworkVolume} />
                </PreviewBox>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <PreviewBox id="follow_count" settings={['followCurrent', 'followColor']}><FollowCountWidget current={appState.settings.followCurrent} color={appState.settings.followColor} /></PreviewBox>
                  <PreviewBox id="gift_count" settings={['giftCurrent', 'giftColor']}><GiftCountWidget current={appState.settings.giftCurrent} color={appState.settings.giftColor} /></PreviewBox>
                  <PreviewBox id="top_gifter" settings={['topGifter', 'giftColor']}><TopGifterWidget username={appState.settings.topGifter} color={appState.settings.giftColor} /></PreviewBox>
               </div>
            </div>
          )}

          {activeCategory === 'milestones' && (
            <div className="space-y-40 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <ControlGroup title="Hype Train Settings">
                  <Input label="Level" type="number" value={appState.settings.trainLevel} onChange={v => updateSetting('trainLevel', v)} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Time Left (s)" type="number" value={appState.settings.trainTime} onChange={v => updateSetting('trainTime', v)} />
                    <Input label="Max Time (s)" type="number" value={appState.settings.trainMax} onChange={v => updateSetting('trainMax', v)} />
                  </div>
                  <Input label="Theme Color" type="color" value={appState.settings.trainColor} onChange={v => updateSetting('trainColor', v)} />
                </ControlGroup>
                <PreviewBox id="train" settings={['trainLevel', 'trainTime', 'trainMax', 'trainColor']}>
                  <TrainWidget level={appState.settings.trainLevel} timeLeft={appState.settings.trainTime} maxTime={appState.settings.trainMax} color={appState.settings.trainColor} />
                </PreviewBox>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <ControlGroup title="Activity Ticker">
                  <Input label="Ticker Speed (Items/min)" type="range" min={1} max={30} value={appState.settings.tickerSpeed} onChange={v => updateSetting('tickerSpeed', v)} />
                  <Input label="Ticker Accent" type="color" value={appState.settings.tickerColor} onChange={v => updateSetting('tickerColor', v)} />
                  <Input label="MVP Supporter Name" value={appState.settings.topGifter} onChange={v => updateSetting('topGifter', v)} />
                </ControlGroup>
                <PreviewBox id="ticker" settings={['lastFollower', 'lastGifter', 'topGifter', 'tickerColor']}>
                  <TickerWidget lastFollower={appState.settings.lastFollower} lastGifter={appState.settings.lastGifter} topGifter={appState.settings.topGifter} color={appState.settings.tickerColor} />
                </PreviewBox>
              </div>
            </div>
          )}

          {activeCategory === 'alerts' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ControlGroup title="Popup Styling">
                <Input label="Duration (ms)" type="number" value={appState.settings.alertDuration} onChange={v => updateSetting('alertDuration', v)} />
                <Input label="Alert Volume" type="range" min={0} max={100} value={appState.settings.alertVolume} onChange={v => updateSetting('alertVolume', v)} />
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => simulateEvent(EventType.FOLLOW)} className="py-5 bg-blue-600/20 border border-blue-500/30 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all">TRIGGER FOLLOW</button>
                  <button onClick={() => simulateEvent(EventType.GIFT)} className="py-5 bg-yellow-600/20 border border-yellow-500/30 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-yellow-600 transition-all">TRIGGER GIFT</button>
                </div>
              </ControlGroup>
              <PreviewBox id="alerts" settings={['alertDuration', 'alertVolume']} full>
                {activeAlert ? (
                  <EventAlert duration={appState.settings.alertDuration} event={activeAlert.event} onDone={() => { setActiveAlert(null); isProcessing.current = false; }} />
                ) : (
                  <div className="flex flex-col items-center gap-6 text-zinc-800">
                    <BellRing size={80} className="animate-pulse" />
                    <span className="font-bebas text-2xl tracking-[0.2em]">WAITING FOR ALERT</span>
                  </div>
                )}
              </PreviewBox>
            </div>
          )}

          {activeCategory === 'socials' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ControlGroup title="Handle Information">
                <Input label="Twitter" value={appState.settings.socialTwitter} onChange={v => updateSetting('socialTwitter', v)} />
                <Input label="Discord Invite" value={appState.settings.socialDiscord} onChange={v => updateSetting('socialDiscord', v)} />
                <Input label="Instagram" value={appState.settings.socialInstagram} onChange={v => updateSetting('socialInstagram', v)} />
                <Input label="YouTube Channel" value={appState.settings.socialYoutube} onChange={v => updateSetting('socialYoutube', v)} />
              </ControlGroup>
              <PreviewBox id="socials" settings={['socialTwitter', 'socialInstagram', 'socialYoutube', 'socialDiscord']}>
                <SocialsWidget handles={[
                  { icon: <Twitter />, label: 'TWITTER', value: appState.settings.socialTwitter, color: '#1DA1F2' },
                  { icon: <Instagram />, label: 'INSTAGRAM', value: appState.settings.socialInstagram, color: '#E1306C' },
                  { icon: <Youtube />, label: 'YOUTUBE', value: appState.settings.socialYoutube, color: '#FF0000' },
                  { icon: <MessageCircle />, label: 'DISCORD', value: appState.settings.socialDiscord, color: '#5865F2' }
                ]} />
              </PreviewBox>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;
