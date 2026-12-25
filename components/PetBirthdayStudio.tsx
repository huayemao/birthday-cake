"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CandleType,
  CardStyle,
  CelebrationSfxStyle,
  isRtlLanguage,
  Language,
  SceneTheme,
} from "@/types";
import { CAKES } from "@/constants";
import { getTranslation } from "@/i18n";
import { useAppStore } from "@/store/useAppStore";
import { detectWebGLSupport } from "@/utils/webglSupport";
import { renderCake3DThumbnails } from "@/utils/cakeThumbnailRenderer";
import { birthdayAudio, MusicStyle } from "@/utils/birthdayAudio";
import { useShareLink } from "@/src/hooks/useShareLink";
import {
  estimateHumanAge,
  PET_TYPE_LIST,
  PetBirthdayCopy,
  PetType,
} from "@/utils/petBirthdayCopy";
import {
  readFileAsDataUrl,
  renderCroppedPetPortrait,
} from "@/utils/petPhotoCrop";
import CakeScene from "./CakeScene";
import BlowCalibrationCard from "./BlowCalibrationCard";
import ShareModal from "./ShareModal";

interface PetBirthdayStudioProps {
  lang: Language;
  copy: PetBirthdayCopy;
}

const CAKE_DISPLAY_NAMES: Record<string, { zh: string; en: string }> = {
  "elegant-strawberry": { zh: "草莓梦幻", en: "Strawberry Dream" },
  "classic-chocolate": { zh: "丝绒黑巧", en: "Midnight Cocoa" },
  "rainbow-party": { zh: "彩虹派对", en: "Rainbow Layer" },
  "blueberry-glaze": { zh: "星夜蓝莓", en: "Purple Velvet" },
};

const SCENE_THEME_OPTIONS: Array<{
  id: SceneTheme;
  zh: string;
  en: string;
  swatch: string;
}> = [
  { id: "fairy-lights", zh: "浪漫串灯", en: "Fairy Lights", swatch: "from-amber-300 to-pink-400" },
  { id: "starry-night", zh: "星河秘境", en: "Starry Night", swatch: "from-indigo-400 to-cyan-300" },
  { id: "warm-candlelight", zh: "暖光烛影", en: "Cozy Glow", swatch: "from-amber-400 to-orange-500" },
  { id: "cherry-blossom", zh: "樱花漫舞", en: "Sakura Petals", swatch: "from-pink-300 to-rose-400" },
  { id: "minimal-studio", zh: "极简纯净", en: "Pure Studio", swatch: "from-slate-400 to-slate-600" },
];

const CARD_STYLE_OPTIONS: Array<{
  id: CardStyle;
  zh: string;
  en: string;
  previewBg: string;
  previewDot: string;
}> = [
  { id: "cream-rose", zh: "奶油粉笺", en: "Cream Rose", previewBg: "bg-[#fdf3f0]", previewDot: "bg-rose-400" },
  { id: "dark-gold", zh: "黑巧鎏金", en: "Dark Gold", previewBg: "bg-[#3d1e10]", previewDot: "bg-amber-300" },
  { id: "starry-violet", zh: "星夜紫韵", en: "Starry Violet", previewBg: "bg-[#262154]", previewDot: "bg-violet-300" },
  { id: "mint-fresh", zh: "清新薄荷", en: "Fresh Mint", previewBg: "bg-[#e9fcf1]", previewDot: "bg-emerald-500" },
  { id: "none", zh: "不显示卡片", en: "No Card", previewBg: "bg-slate-800", previewDot: "bg-slate-500" },
];

const MUSIC_STYLE_OPTIONS: Array<{ id: MusicStyle; zh: string; en: string; descZh: string; descEn: string }> = [
  { id: "musicbox", zh: "八音盒", en: "Music Box", descZh: "清脆温柔", descEn: "Delicate celesta" },
  { id: "piano", zh: "温馨钢琴", en: "Warm Piano", descZh: "柔美华尔兹", descEn: "Soft waltz" },
  { id: "chimes", zh: "梦幻风铃", en: "Dream Chimes", descZh: "空灵星铃", descEn: "Ethereal bells" },
];

const CELEBRATION_SFX_OPTIONS: Array<{
  id: CelebrationSfxStyle;
  zh: string;
  en: string;
  descZh: string;
  descEn: string;
  gentle?: boolean;
}> = [
  { id: "warm-applause", zh: "温馨掌声", en: "Warm Applause", descZh: "温暖鼓掌 + 柔情钢琴和弦", descEn: "Cozy applause & warm piano", gentle: true },
  { id: "fairy-chimes", zh: "梦幻星铃", en: "Fairy Chimes", descZh: "浪漫竖琴与水晶风铃", descEn: "Dreamy harp & crystal chimes", gentle: true },
  { id: "grand-party", zh: "盛大派对", en: "Grand Party", descZh: "礼花 + 号角 + 欢呼 + 烟花", descEn: "Poppers, fanfare & fireworks" },
  { id: "fireworks-show", zh: "璀璨烟花秀", en: "Fireworks Show", descZh: "连续高空烟花绽放", descEn: "Multi-burst stereo fireworks" },
  { id: "carnival-cheer", zh: "欢呼彩炮", en: "Carnival Cheers", descZh: "三连彩炮 + 喇叭 + 热烈欢呼", descEn: "Confetti cannons & party horns" },
];

export default function PetBirthdayStudio({
  lang,
  copy,
}: PetBirthdayStudioProps) {
  const router = useRouter();
  const t = getTranslation(lang);
  const isRTL = isRtlLanguage(lang);
  const isZh = lang === "zh" || lang === "zh-Hant";

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [petType, setPetType] = useState<PetType>("dog");
  const [petAge, setPetAge] = useState<number>(3);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  // 原图与裁剪参数（只更新 portraitPhoto，不篡改 selectedCakeId）
  const [rawPhotoUrl, setRawPhotoUrl] = useState<string | null>(null);
  const [cropZoom, setCropZoom] = useState<number>(1.0);
  const [cropOffsetX, setCropOffsetX] = useState<number>(0);
  const [cropOffsetY, setCropOffsetY] = useState<number>(0);
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  const [thumbnails3D, setThumbnails3D] = useState<Record<string, string>>({});
  const [supports3D, setSupports3D] = useState(false);

  const {
    selectedCakeId,
    configCompleted,
    candleType,
    candleCount,
    digits,
    isExtinguished,
    isBlowing,
    blowingProgress,
    customCakes,
    portraitPhoto,
    userName,
    customMessage,
    giverName,
    isBlowLocked,
    blowSensitivity,
    cardStyle = "cream-rose",
    sceneTheme = "fairy-lights",
    musicStyle,
    celebrationSfxStyle,
    renderMode,
    updateState,
    setMusicStyle,
    setCelebrationSfxStyle,
  } = useAppStore();

  const {
    copyShareLink,
    shareFeedback,
    shareModalOpen,
    shareUrl,
    openShareDialog,
    closeShareDialog,
  } = useShareLink();

  const state = {
    selectedCakeId,
    configCompleted,
    candleType,
    candleCount,
    digits,
    isExtinguished,
    isBlowing,
    blowingProgress,
    customCakes,
    portraitPhoto,
    userName,
    customMessage,
    giverName,
    isBlowLocked,
    blowSensitivity,
    cardStyle,
    sceneTheme,
  };

  useEffect(() => {
    const info = detectWebGLSupport();
    setSupports3D(info.supported);
    if (info.supported) {
      let cancelled = false;
      renderCake3DThumbnails(CAKES.map((c) => c.id)).then((map) => {
        if (!cancelled) setThumbnails3D(map);
      });
      return () => {
        cancelled = true;
      };
    }
  }, []);

  useEffect(() => {
    return () => {
      birthdayAudio.clearCelebrationTimers();
    };
  }, []);

  // 将裁剪后的头像叠加到当前选中的任意 3D 蛋糕上，不改变蛋糕款式
  const applyCroppedPhoto = useCallback(
    async (
      source: string,
      zoom: number,
      offsetX: number,
      offsetY: number
    ) => {
      setIsProcessingPhoto(true);
      try {
        const cropped = await renderCroppedPetPortrait(source, {
          zoom,
          offsetX,
          offsetY,
          outputSize: 360,
          quality: 0.82,
        });
        const currentCakeId = useAppStore.getState().selectedCakeId;
        updateState({
          portraitPhoto: cropped,
          // 若此前处在旧的 custom-* 蛋糕模式，则切回默认预设蛋糕以便正常切换款式
          ...(currentCakeId.startsWith("custom-")
            ? { selectedCakeId: CAKES[0].id }
            : {}),
        });
      } catch (err) {
        console.error("Failed to crop pet photo:", err);
      } finally {
        setIsProcessingPhoto(false);
      }
    },
    [updateState]
  );

  useEffect(() => {
    if (!rawPhotoUrl) return;
    const timer = window.setTimeout(() => {
      applyCroppedPhoto(rawPhotoUrl, cropZoom, cropOffsetX, cropOffsetY);
    }, 120);
    return () => clearTimeout(timer);
  }, [rawPhotoUrl, cropZoom, cropOffsetX, cropOffsetY, applyCroppedPhoto]);

  const handlePetFile = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setCropZoom(1.0);
      setCropOffsetX(0);
      setCropOffsetY(0);
      setRawPhotoUrl(dataUrl);
    } catch (err) {
      console.error("Failed to read pet photo:", err);
    }
  }, []);

  const handleRemovePhoto = () => {
    setRawPhotoUrl(null);
    setCropZoom(1.0);
    setCropOffsetX(0);
    setCropOffsetY(0);
    updateState({ portraitPhoto: undefined });
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = Array.from(e.clipboardData.items || []);
    const imgItem = items.find((item) => item.type.startsWith("image/"));
    if (imgItem) {
      const file = imgItem.getAsFile();
      if (file) handlePetFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      handlePetFile(file);
    }
  };

  const handleComplete = () => {
    updateState({
      configCompleted: true,
      isExtinguished: false,
      isBlowing: false,
      blowingProgress: 0,
    });
    router.push(`/${lang}`);
  };

  const humanYears = estimateHumanAge(petType, petAge);
  const currentPetMeta = copy.petTypes[petType];
  const show3DThumbs = supports3D && renderMode !== "2d";

  const steps = [
    { id: 1, title: copy.steps.profile },
    { id: 2, title: copy.steps.age },
    { id: 3, title: copy.steps.wish },
    { id: 4, title: copy.steps.party },
  ];

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      onPaste={handlePaste}
      className="h-[100dvh] w-full bg-slate-950 text-white flex flex-col lg:grid lg:grid-cols-[1.15fr_1fr] overflow-hidden border-b border-white/10"
    >
      {/* 左侧（桌面端）/ 顶部（移动端）：完全复用 ConfigurePage 的实时预览区 */}
      <section className="relative h-[40dvh] sm:h-[44dvh] lg:h-full w-full shrink-0 bg-gradient-to-b from-[#11152c] via-slate-950 to-[#090d1f] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
        {/* 顶部返回主页链接 */}
        <div className="absolute top-4 right-4 z-40">
          <Link
            href={`/${lang}`}
            onClick={() =>
              updateState({
                configCompleted: false,
                isExtinguished: false,
                blowingProgress: 0,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/65 hover:bg-slate-800/85 backdrop-blur-md border border-white/15 text-xs font-medium text-slate-200 hover:text-white transition-all shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            <span>{t.backToHome || copy.backToHome}</span>
          </Link>
        </div>

        {/* 随场景氛围主题实时变化的柔美光晕（与 ConfigurePage 完全一致） */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden transition-all duration-700">
          {sceneTheme === "starry-night" ? (
            <>
              <div className="absolute -top-1/4 -left-1/4 w-[65%] h-[65%] rounded-full bg-indigo-500/20 blur-[140px]" />
              <div className="absolute -bottom-1/4 -right-1/4 w-[65%] h-[65%] rounded-full bg-cyan-400/14 blur-[140px]" />
            </>
          ) : sceneTheme === "warm-candlelight" ? (
            <>
              <div className="absolute -top-1/4 -left-1/4 w-[65%] h-[65%] rounded-full bg-amber-400/18 blur-[140px]" />
              <div className="absolute -bottom-1/4 -right-1/4 w-[65%] h-[65%] rounded-full bg-orange-400/14 blur-[140px]" />
            </>
          ) : sceneTheme === "cherry-blossom" ? (
            <>
              <div className="absolute -top-1/4 -left-1/4 w-[65%] h-[65%] rounded-full bg-pink-400/22 blur-[140px]" />
              <div className="absolute -bottom-1/4 -right-1/4 w-[65%] h-[65%] rounded-full bg-rose-300/16 blur-[140px]" />
            </>
          ) : sceneTheme === "minimal-studio" ? (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] h-[55%] rounded-full bg-slate-400/8 blur-[120px]" />
          ) : (
            <>
              <div className="absolute -top-1/4 -left-1/4 w-[65%] h-[65%] rounded-full bg-pink-400/15 blur-[140px]" />
              <div className="absolute -bottom-1/4 -right-1/4 w-[65%] h-[65%] rounded-full bg-amber-300/12 blur-[140px]" />
            </>
          )}
        </div>

        <div className="relative w-full h-full">
          <CakeScene
            state={state}
            t={t}
            updateState={updateState}
            lang={lang}
            mode="configure-preview"
          />
        </div>
      </section>

      {/* 右侧（桌面端）/ 底部（移动端）：严格复用 ConfigurePage 的配置面板样式 */}
      <section className="flex-1 min-h-0 flex flex-col bg-slate-950">
        {/* 顶部标题与步骤导航 */}
        <div className="shrink-0 px-5 sm:px-8 pt-4 sm:pt-7 pb-4 border-b border-white/10 bg-slate-950">
          <div className="flex items-center justify-between mb-4 gap-2">
            <h1 className="text-base sm:text-xl font-serif font-black tracking-tight text-white truncate">
              {copy.pageTitle}
            </h1>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openShareDialog}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-slate-200 transition-all active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                </svg>
                <span>{t.share}</span>
              </button>
              <button
                type="button"
                onClick={handleComplete}
                className="text-xs font-bold text-pink-400 hover:text-pink-300 transition-colors"
              >
                {t.completeConfig}
              </button>
            </div>
          </div>

          {/* 4 步可点击步骤条（与 ConfigurePage 完全一致） */}
          <ol className="grid grid-cols-4 gap-2">
            {steps.map((step) => {
              const active = currentStep === step.id;
              const done = currentStep > step.id;
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(step.id)}
                    className={`w-full flex flex-col items-center gap-1.5 py-2 px-1 rounded-2xl border transition-all ${
                      active
                        ? "bg-pink-500/15 border-pink-400/50 text-pink-200"
                        : done
                          ? "bg-slate-900 border-white/10 text-slate-300 hover:border-white/20"
                          : "bg-slate-900/50 border-white/5 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                        active || done
                          ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {step.id}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-wide truncate max-w-full">
                      {step.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* 中部独立滚动配置内容区 */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-5 sm:py-7">
          {/* Step 1: 宠物类型 + 大头照上传裁剪 + 蛋糕款式 + 场景氛围 */}
          {currentStep === 1 && (
            <div className="space-y-5">
              {/* 上传宠物大头照（叠加到当前选中的任意 3D 蛋糕上，不更换蛋糕本体） */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                    {copy.uploadSectionTitle}
                  </h2>
                  <div className="flex items-center gap-2">
                    {portraitPhoto && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="text-[11px] font-medium text-slate-400 hover:text-rose-300 transition-colors"
                      >
                        {copy.removePhotoButton}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 text-[11px] font-bold text-pink-300 transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" x2="12" y1="3" y2="15" />
                      </svg>
                      <span>{portraitPhoto ? copy.replacePhotoButton : copy.uploadButton}</span>
                    </button>
                  </div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="sr-only"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handlePetFile(file);
                      e.target.value = "";
                    }}
                    aria-label={copy.uploadButton}
                  />
                </div>

                {!rawPhotoUrl && !portraitPhoto ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingOver(true);
                    }}
                    onDragLeave={() => setIsDraggingOver(false)}
                    onDrop={handleDrop}
                    className={`rounded-3xl border-2 border-dashed p-5 text-center transition-all cursor-pointer ${
                      isDraggingOver
                        ? "border-pink-400 bg-pink-500/15"
                        : "border-white/15 hover:border-pink-400/50 bg-slate-900/60 hover:bg-slate-900"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-200 mb-1">
                      {isDraggingOver ? copy.dragDropText : copy.uploadHint}
                    </p>
                    <p className="text-[11px] text-pink-300/90">
                      {currentPetMeta.photoTip}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-slate-900/80 border border-white/10 p-4 flex flex-col sm:flex-row gap-4 items-center">
                    <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden border-2 border-pink-400/70 bg-slate-950 shadow-lg">
                      {portraitPhoto && (
                        <img
                          src={portraitPhoto}
                          alt={copy.cropTitle}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {isProcessingPhoto && (
                        <div className="absolute inset-0 bg-slate-950/50 flex items-center justify-center">
                          <span className="w-5 h-5 rounded-full border-2 border-pink-300/30 border-t-pink-400 animate-spin" />
                        </div>
                      )}
                    </div>

                    {rawPhotoUrl ? (
                      <div className="flex-1 w-full space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-200">
                            {copy.cropTitle}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setCropZoom(1.0);
                              setCropOffsetX(0);
                              setCropOffsetY(0);
                            }}
                            className="text-[11px] text-slate-400 hover:text-white transition-colors"
                          >
                            {copy.resetCrop}
                          </button>
                        </div>

                        <label className="block space-y-1">
                          <span className="flex justify-between text-[11px] text-slate-400">
                            <span>{copy.cropZoom}</span>
                            <span>{cropZoom.toFixed(2)}×</span>
                          </span>
                          <input
                            type="range"
                            min="1"
                            max="2.5"
                            step="0.05"
                            value={cropZoom}
                            onChange={(e) => setCropZoom(parseFloat(e.target.value))}
                            className="w-full accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                          />
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                          <label className="block space-y-1">
                            <span className="text-[11px] text-slate-400">{copy.cropPosX}</span>
                            <input
                              type="range"
                              min="-1"
                              max="1"
                              step="0.05"
                              value={cropOffsetX}
                              onChange={(e) => setCropOffsetX(parseFloat(e.target.value))}
                              className="w-full accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="text-[11px] text-slate-400">{copy.cropPosY}</span>
                            <input
                              type="range"
                              min="-1"
                              max="1"
                              step="0.05"
                              value={cropOffsetY}
                              onChange={(e) => setCropOffsetY(parseFloat(e.target.value))}
                              className="w-full accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                            />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 text-xs text-slate-300">
                        {copy.photoAppliedBadge}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 宠物类型切换（只切换文案/预设与拍照指引，不覆盖用户已选蛋糕） */}
              <div className="flex flex-wrap gap-2">
                {PET_TYPE_LIST.map((item) => {
                  const active = petType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPetType(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border text-xs font-semibold transition-all ${
                        active
                          ? "border-pink-400 bg-pink-500/15 text-pink-100 shadow-md"
                          : "border-white/10 bg-slate-900/75 text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      <span aria-hidden="true">{item.emoji}</span>
                      <span>{copy.petTypes[item.id].label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 2 列破框立体大卡片：与 ConfigurePage 完全一致，切换蛋糕时保留已上传宠物大头照 */}
              <div className="pt-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">
                  {t.selectCake}
                </h3>
                <div className="grid grid-cols-2 gap-x-5 sm:gap-x-6 gap-y-9 sm:gap-y-10 pt-7 pb-3 px-2">
                  {CAKES.map((cake) => {
                    const isSelected = selectedCakeId === cake.id;
                    const thumb3D = thumbnails3D[cake.id];
                    const label = CAKE_DISPLAY_NAMES[cake.id]
                      ? isZh
                        ? CAKE_DISPLAY_NAMES[cake.id].zh
                        : CAKE_DISPLAY_NAMES[cake.id].en
                      : cake.name;

                    return (
                      <button
                        key={cake.id}
                        type="button"
                        onClick={() => updateState({ selectedCakeId: cake.id })}
                        aria-label={label}
                        aria-pressed={isSelected}
                        className={`group relative overflow-visible flex flex-col items-center justify-end h-32 sm:h-36 rounded-3xl pb-2.5 px-2 border-2 transition-all duration-300 ${
                          isSelected
                            ? "border-pink-400 bg-gradient-to-b from-pink-500/20 via-slate-900 to-slate-900 shadow-[0_0_28px_rgba(244,114,182,0.24)]"
                            : "border-white/10 bg-slate-900/80 hover:border-white/25 hover:bg-slate-900"
                        }`}
                      >
                        <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden">
                          <div
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-2xl transition-opacity ${
                              isSelected
                                ? "bg-pink-400/25 opacity-100"
                                : "bg-white/10 opacity-35 group-hover:opacity-70"
                            }`}
                          />
                        </div>

                        <div className="pointer-events-none relative z-10 -mt-10 sm:-mt-11 w-[114%] max-w-[192px] aspect-square flex items-center justify-center">
                          {show3DThumbs && thumb3D ? (
                            <img
                              src={thumb3D}
                              alt={label}
                              className={`w-full h-full object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.55)] transition-transform duration-300 ${
                                isSelected
                                  ? "-translate-y-1.5 scale-[1.06]"
                                  : "group-hover:-translate-y-1 group-hover:scale-[1.04]"
                              }`}
                            />
                          ) : (
                            cake.Component && (
                              <div
                                className={`w-[84%] h-[84%] drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)] transition-transform duration-300 ${
                                  isSelected
                                    ? "-translate-y-1.5 scale-[1.06]"
                                    : "group-hover:-translate-y-1 group-hover:scale-[1.04]"
                                }`}
                              >
                                <cake.Component />
                              </div>
                            )
                          )}
                        </div>

                        <div className="relative z-10 -mt-3 flex items-center gap-1.5">
                          <span
                            className={`text-xs font-bold tracking-wide ${
                              isSelected ? "text-pink-200" : "text-slate-300"
                            }`}
                          >
                            {label}
                          </span>
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 场景环境氛围自由搭配（与 ConfigurePage 完全一致） */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                  {copy.sceneThemeTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SCENE_THEME_OPTIONS.map((opt) => {
                    const active = sceneTheme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateState({ sceneTheme: opt.id })}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                          active
                            ? "border-pink-400 bg-pink-500/15 text-pink-100 shadow-md"
                            : "border-white/10 bg-slate-900/75 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span className={`w-3 h-3 rounded-full bg-gradient-to-tr ${opt.swatch}`} />
                        <span>{isZh ? opt.zh : opt.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: 宠物年龄蜡烛助手 + 蜡烛款式与数量 */}
          {currentStep === 2 && (
            <div className="space-y-7">
              <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                    {copy.ageHelperTitle}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">{copy.ageHelperSubtitle}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-2xl bg-slate-950 border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400 mb-1">{copy.petAgeLabel}</div>
                    <div className="text-3xl font-serif font-black text-white">
                      {petAge}
                      <span className="text-sm font-sans text-slate-400 ml-1">{copy.yearsUnit}</span>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-950 border border-pink-400/30 p-3">
                    <div className="text-[11px] text-pink-300/80 mb-1">{copy.humanAgeLabel}</div>
                    <div className="text-3xl font-serif font-black text-pink-400">
                      {humanYears}
                      <span className="text-sm font-sans text-pink-300/70 ml-1">{copy.yearsUnit}</span>
                    </div>
                  </div>
                </div>

                <input
                  type="range"
                  min="1"
                  max="20"
                  value={petAge}
                  onChange={(e) => setPetAge(parseInt(e.target.value, 10))}
                  aria-label={copy.petAgeLabel}
                  className="w-full accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateState({ candleCount: petAge, digits: String(petAge) })}
                    className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-all"
                  >
                    {copy.usePetAgeBtn} ({petAge})
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateState({
                        candleType: CandleType.DIGITS,
                        candleCount: Math.min(50, humanYears),
                        digits: String(humanYears),
                      })
                    }
                    className="py-2.5 px-3 rounded-xl bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/40 text-xs font-semibold text-pink-100 transition-all"
                  >
                    {copy.useHumanAgeBtn} ({humanYears})
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 bg-slate-900 p-1.5 rounded-2xl border border-white/10">
                <button
                  type="button"
                  onClick={() => updateState({ candleType: CandleType.CLASSIC })}
                  className={`py-3 rounded-xl text-xs font-black transition-all ${
                    candleType === CandleType.CLASSIC
                      ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t.classic}
                </button>
                <button
                  type="button"
                  onClick={() => updateState({ candleType: CandleType.DIGITS })}
                  className={`py-3 rounded-xl text-xs font-black transition-all ${
                    candleType === CandleType.DIGITS
                      ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t.digits}
                </button>
              </div>

              {candleType === CandleType.CLASSIC ? (
                <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-5 sm:p-6">
                  <div className="flex justify-between items-end mb-6">
                    <div className="flex items-center gap-2">
                      <label className="text-slate-300 text-xs font-bold uppercase tracking-wider">
                        {t.numberOfCandles}
                      </label>
                      <span className="text-[10px] text-slate-500">{t.optional}</span>
                    </div>
                    <span className="text-4xl sm:text-5xl font-serif font-black text-pink-400">
                      {candleCount}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={candleCount}
                    onChange={(e) => updateState({ candleCount: parseInt(e.target.value, 10) })}
                    className="w-full accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                    aria-label={t.numberOfCandles}
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-2">
                    <span>1</span>
                    <span>18</span>
                    <span>30</span>
                    <span>50</span>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-5 sm:p-6">
                  <label className="block text-slate-300 text-xs font-bold uppercase tracking-wider mb-4">
                    {t.digitValue}
                    <span className="ml-2 text-[10px] text-slate-500">{t.optional}</span>
                  </label>
                  <input
                    type="text"
                    value={digits}
                    maxLength={4}
                    onChange={(e) => updateState({ digits: e.target.value.replace(/[^0-9]/g, "") })}
                    className="w-full px-6 py-4 bg-slate-950 border-2 border-slate-700 rounded-2xl focus:border-pink-400 focus:outline-none text-center text-4xl tracking-[0.2em] font-serif font-black text-pink-400"
                    placeholder="3"
                    aria-label={t.digitValue}
                  />
                </div>
              )}
            </div>
          )}

          {/* Step 3: 宠物昵称、铲屎官署名与祝福卡片（与 ConfigurePage 完全一致） */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <label className="block text-slate-300 text-xs font-bold uppercase tracking-wider">
                  {copy.cardStyleLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {CARD_STYLE_OPTIONS.map((opt) => {
                    const active = cardStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateState({ cardStyle: opt.id })}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border text-xs font-semibold transition-all ${
                          active
                            ? "border-pink-400 bg-pink-500/15 text-pink-100 shadow-md"
                            : "border-white/10 bg-slate-900/75 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span
                          className={`w-4 h-3 rounded-sm border border-white/25 flex items-center justify-center ${opt.previewBg}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${opt.previewDot}`} />
                        </span>
                        <span>{isZh ? opt.zh : opt.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-slate-300 text-xs font-bold uppercase tracking-wider">
                  {copy.petNameLabel}
                  <span className="ml-2 text-[10px] text-slate-500">{t.optional}</span>
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => updateState({ userName: e.target.value })}
                  placeholder={copy.petNamePlaceholder}
                  className="w-full px-5 py-3.5 bg-slate-900 border border-white/15 rounded-2xl focus:border-pink-400 focus:outline-none text-base font-serif font-bold text-white placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-slate-300 text-xs font-bold uppercase tracking-wider">
                  {copy.ownerLabel}
                  <span className="ml-2 text-[10px] text-slate-500">{t.optional}</span>
                </label>
                <input
                  type="text"
                  value={giverName}
                  onChange={(e) => updateState({ giverName: e.target.value })}
                  placeholder={copy.ownerPlaceholder}
                  className="w-full px-5 py-3.5 bg-slate-900 border border-white/15 rounded-2xl focus:border-pink-400 focus:outline-none text-base font-serif font-bold text-white placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-slate-300 text-xs font-bold uppercase tracking-wider">
                  {copy.wishLabel}
                  <span className="ml-2 text-[10px] text-slate-500">{t.optional}</span>
                </label>
                <input
                  type="text"
                  value={customMessage}
                  onChange={(e) => updateState({ customMessage: e.target.value })}
                  placeholder={copy.wishPlaceholder}
                  className="w-full px-5 py-3.5 bg-slate-900 border border-white/15 rounded-2xl focus:border-pink-400 focus:outline-none text-base font-serif font-bold text-white placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {copy.wishPresetsLabel}
                </span>
                <div className="space-y-2">
                  {currentPetMeta.wishPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => updateState({ customMessage: preset })}
                      className="w-full text-left px-4 py-2.5 rounded-2xl bg-slate-900/75 hover:bg-pink-500/15 border border-white/10 hover:border-pink-400/40 text-xs text-slate-200 leading-relaxed transition-all"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: 音效与吹气（严格复用 ConfigurePage 样式，仅增加护耳提示） */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="rounded-2xl bg-pink-500/10 border border-pink-400/25 p-4 space-y-1">
                <h2 className="text-xs font-bold text-pink-200">{copy.petVolumeTipTitle}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{copy.petVolumeTipBody}</p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {copy.musicSectionTitle}
                  </h2>
                  <span className="text-[10px] text-slate-500">
                    {isZh ? "点击可试听" : "Tap to preview"}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {MUSIC_STYLE_OPTIONS.map((opt) => {
                    const active = musicStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setMusicStyle(opt.id);
                          birthdayAudio.previewMusicStyle(opt.id);
                        }}
                        className={`flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-2xl border text-left transition-all ${
                          active
                            ? "border-amber-400/70 bg-amber-400/15 text-amber-100 shadow-md"
                            : "border-white/10 bg-slate-900/75 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <span className="text-xs font-bold">{isZh ? opt.zh : opt.en}</span>
                        <span className="text-[10px] text-slate-400 truncate max-w-full">
                          {isZh ? opt.descZh : opt.descEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {copy.sfxSectionTitle}
                  </h2>
                  <span className="text-[10px] text-slate-500">
                    {isZh ? "点击可试听" : "Tap to preview"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CELEBRATION_SFX_OPTIONS.map((opt) => {
                    const active = celebrationSfxStyle === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setCelebrationSfxStyle(opt.id);
                          birthdayAudio.previewCelebrationStyle(opt.id);
                        }}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border text-left transition-all ${
                          active
                            ? "border-pink-400 bg-pink-500/15 text-pink-100 shadow-md"
                            : "border-white/10 bg-slate-900/75 text-slate-300 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate flex items-center gap-1.5">
                            <span>{isZh ? opt.zh : opt.en}</span>
                            {opt.gentle && (
                              <span className="text-[10px] text-pink-300 font-semibold">
                                {isZh ? "柔和" : "Soft"}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {isZh ? opt.descZh : opt.descEn}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
                            active ? "bg-pink-500/30 text-pink-200" : "bg-white/5 text-slate-400"
                          }`}
                          aria-hidden="true"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          </svg>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-900/80 border border-white/10 rounded-3xl p-5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-slate-300">{t.sensitivity}</span>
                  <span className="text-sm font-black text-pink-400">{blowSensitivity}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400 font-bold">{t.sensitivityLow}</span>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={blowSensitivity}
                    onChange={(e) => updateState({ blowSensitivity: parseInt(e.target.value, 10) })}
                    className="flex-1 accent-pink-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
                    aria-label={t.sensitivity}
                  />
                  <span className="text-[11px] text-slate-400 font-bold">{t.sensitivityHigh}</span>
                </div>
              </div>

              <BlowCalibrationCard t={t} active={currentStep === 4} />
            </div>
          )}
        </div>

        {/* 底部固定操作条（与 ConfigurePage 完全一致） */}
        <div className="shrink-0 px-5 sm:px-8 py-4 border-t border-white/10 bg-slate-950 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
              disabled={currentStep === 1}
              className={`flex-1 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                currentStep === 1
                  ? "bg-slate-900 text-slate-600 cursor-not-allowed border border-white/5"
                  : "bg-slate-800 hover:bg-slate-700 text-white border border-white/10"
              }`}
            >
              {t.prevStep}
            </button>
            <button
              type="button"
              onClick={() => {
                if (currentStep < 4) setCurrentStep(currentStep + 1);
                else handleComplete();
              }}
              className="flex-[1.4] py-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:brightness-105 text-white font-black rounded-2xl shadow-xl shadow-pink-500/20 transition-all active:scale-95 uppercase tracking-[0.2em] text-xs"
            >
              {currentStep === 4 ? copy.launchButton : t.nextStep}
            </button>
          </div>
        </div>
      </section>

      <ShareModal
        isOpen={shareModalOpen}
        shareUrl={shareUrl}
        copyStatus={shareFeedback}
        onCopy={() => copyShareLink({ persistFeedback: true, explicitUrl: shareUrl })}
        onClose={closeShareDialog}
        lang={lang}
        t={t}
        summary={{
          userName,
          giverName,
          customMessage,
          isCustomCake: selectedCakeId.startsWith("custom-") || Boolean(portraitPhoto),
        }}
      />
    </div>
  );
}
