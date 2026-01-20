
export enum EventType {
  FOLLOW = 'FOLLOW',
  GIFT = 'GIFT',
  SHARE = 'SHARE',
  LIKE = 'LIKE',
  SUBSCRIBE = 'SUBSCRIBE'
}

export interface StreamEvent {
  id: string;
  type: EventType;
  username: string;
  timestamp: number;
  data?: {
    giftName?: string;
    giftValue?: number;
    count?: number;
    message?: string;
  };
}

export interface WidgetSettings {
  // Goals
  followTarget: number;
  followCurrent: number;
  followColor: string;
  followTitle: string;
  followBg: string;

  subTarget: number;
  subCurrent: number;
  subColor: string;
  subTitle: string;
  subBg: string;

  giftTarget: number;
  giftCurrent: number;
  giftColor: string;
  giftTitle: string;
  giftBg: string;

  likeTarget: number;
  likeCurrent: number;
  likeColor: string;
  likeTitle: string;
  likeBg: string;

  shareTarget: number;
  shareCurrent: number;
  shareColor: string;
  shareTitle: string;
  shareBg: string;

  // Engagement
  fireworkColor: string;
  fireworkSpeed: number; // 1 (fast) to 5 (slow)
  fireworkVolume: number; // 0 to 100
  topGifter: string;
  
  // Milestones
  trainLevel: number;
  trainTime: number;
  trainMax: number;
  trainColor: string;
  
  tickerColor: string;
  tickerSpeed: number; // seconds per item
  lastFollower: string;
  lastGifter: string;
  
  // Socials
  socialTwitter: string;
  socialDiscord: string;
  socialInstagram: string;
  socialYoutube: string;
  socialColor: string;

  // Alerts
  alertDuration: number;
  alertVolume: number;
  alertGlowIntensity: number;
}

export interface AppState {
  events: StreamEvent[];
  settings: WidgetSettings;
}
