
// Fix: Import React to provide the 'React' namespace for React.FC
import React from 'react';

export const languages = [
  'en',
  'zh',
  'zh-Hant',
  'ja',
  'fr',
  'ar',
  'ko',
  'es',
  'pt',
  'de',
  'it',
  'ru',
  'vi',
  'hi',
  'id',
  'th',
  'ms',
  'tr',
  'ur',
] as const;

export type Language = (typeof languages)[number];

export const RTL_LANGUAGES: readonly Language[] = ['ar', 'ur'] as const;

export const isRtlLanguage = (lang: Language): boolean =>
  RTL_LANGUAGES.includes(lang);

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  zh: "中文",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  fr: "Français",
  ar: "العربية",
  ko: "한국어",
  es: "Español",
  pt: "Português",
  de: "Deutsch",
  it: "Italiano",
  ru: "Русский",
  vi: "Tiếng Việt",
  hi: "हिन्दी",
  id: "Bahasa Indonesia",
  th: "ไทย",
  ms: "Bahasa Melayu",
  tr: "Türkçe",
  ur: "اردو",
};

export interface CakeOption {
  id: string;
  name: string;
  Component?: React.FC;
  customImage?: string;
  candleBaseY: number; // Percent from top for candle placement
  candleBaseWidth: number; // Percent width for candle distribution
}

export enum CandleType {
  CLASSIC = 'classic',
  DIGITS = 'digits'
}

export type CardStyle = 'cream-rose' | 'dark-gold' | 'starry-violet' | 'mint-fresh' | 'none';

export type SceneTheme =
  | 'fairy-lights'
  | 'starry-night'
  | 'warm-candlelight'
  | 'cherry-blossom'
  | 'minimal-studio';

export type CelebrationSfxStyle =
  | 'grand-party'
  | 'fireworks-show'
  | 'fairy-chimes'
  | 'carnival-cheer'
  | 'warm-applause';

export interface AppState {
  selectedCakeId: string;
  candleType: CandleType;
  candleCount: number;
  digits: string;
  isExtinguished: boolean;
  configCompleted: boolean;
  isBlowing: boolean;
  blowingProgress: number; // 吹气进度百分比 (0-100)
  customCakes: Record<string, string>; // ID to DataURL
  portraitPhoto?: string; // 叠加在任意蛋糕上的头像照片（如宠物大头照）
  userName: string; // 用户姓名
  customMessage: string; // 自定义祝福语
  giverName: string; // 赠送人姓名
  isBlowLocked: boolean; // 吹气锁定状态，锁定时不会被吹灭
  blowSensitivity: number; // 吹气灵敏度 (0-100)，值越高越敏感
  cardStyle?: CardStyle; // 3D 蛋糕祝福卡片样式
  sceneTheme?: SceneTheme; // 3D 场景环境氛围主题
  celebrationSfxStyle?: CelebrationSfxStyle; // 吹灭后的庆祝音效风格
}

export interface Translation {
  title: string;
  subtitle: string;
  chooseCake: string;
  chooseCandle: string;
  classic: string;
  digits: string;
  numberOfCandles: string;
  digitValue: string;
  blowPrompt: string;
  celebrate: string;
  reset: string;
  uploadCustom: string;
  openControls: string;
  closeControls: string;
  completeConfig: string;
  backToConfig: string;
  restartPrompt: string;
  share: string;
  copyLink: string;
  configCompleteToBlow: string;
  lockBlow: string;
    unlockBlow: string;
    sensitivity: string;
    sensitivityLow: string;
    sensitivityHigh: string;
    cheatButton: string;
    arrangeCake: string;
    startDirectly: string;
    selectCake: string;
    prevStep: string;
    nextStep: string;
    // SEO 相关字段
  keywords: string;
  description: string;
  // 拆分成不同字段的标题
  seoTitle: string;
  seoSubtitle1: string;
  seoSubtitle2: string;
  customize: string;
  name: string;
  from: string;
  message: string;
  enterName: string;
  enterGiverName: string;
  enterMessage: string;
  optional: string;
  footerText: string;
  author: string;
  contactAuthor?: string;
  contactEmail?: string;
  // 导航和页面相关字段
  aboutTitle?: string;
  guideTitle?: string;
  blogTitle?: string;
  backToHome?: string;
  featuresTitle?: string;
  feature1?: string;
  feature2?: string;
  feature3?: string;
  feature4?: string;
  feature5?: string;
  feature6?: string;
  aboutContent1?: string;
  aboutContent2?: string;
  step1Title?: string;
  step1Content?: string;
  step2Title?: string;
  step2Content?: string;
  step3Title?: string;
  step3Content?: string;
  step4Title?: string;
  step4Content?: string;
  step5Title?: string;
  step5Content?: string;
  step6Title?: string;
  step6Content?: string;
  tipsTitle?: string;
  tip1?: string;
  tip2?: string;
  tip3?: string;
  tip4?: string;
  // 吹气采样校准相关字段
  blowCalibrationTitle?: string;
  blowCalibrationDesc?: string;
  blowCalibrationStart?: string;
  blowCalibrationStop?: string;
  blowCalibrationRecalibrate?: string;
  blowCalibrationClear?: string;
  blowCalibrationListeningNoise?: string;
  blowCalibrationPrompt?: string;
  blowCalibrationSuccess?: string;
  blowCalibrationFailed?: string;
  blowCalibrationMicDenied?: string;
  blowCalibrationButton?: string;
}
