"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { isRtlLanguage, Language } from "@/types";
import type { ScreenshotPlatform, ScreenshotView } from "@/utils/seo";
import type { ScreenshotsCopy } from "@/utils/screenshotsCopy";

export interface ShowcaseItem {
  view: ScreenshotView;
  href: string;
  desktopSrc: string;
  mobileSrc: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
}

interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  platform: ScreenshotPlatform;
  width: number;
  height: number;
}

interface ScreenshotsGalleryProps {
  lang: Language;
  copy: ScreenshotsCopy;
  items: ShowcaseItem[];
}

export default function ScreenshotsGallery({
  lang,
  copy,
  items,
}: ScreenshotsGalleryProps) {
  const [platformFilter, setPlatformFilter] = useState<"all" | ScreenshotPlatform>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isRTL = isRtlLanguage(lang);

  const lightboxItems = useMemo<LightboxItem[]>(() => {
    const list: LightboxItem[] = [];
    for (const item of items) {
      const viewCopy = copy.views[item.view];
      if (platformFilter === "all" || platformFilter === "desktop") {
        list.push({
          id: `${item.view}-desktop`,
          src: item.desktopSrc,
          alt: viewCopy.desktopAlt,
          title: `${viewCopy.title} · ${copy.desktopLabel}`,
          platform: "desktop",
          width: item.desktopWidth,
          height: item.desktopHeight,
        });
      }
      if (platformFilter === "all" || platformFilter === "mobile") {
        list.push({
          id: `${item.view}-mobile`,
          src: item.mobileSrc,
          alt: viewCopy.mobileAlt,
          title: `${viewCopy.title} · ${copy.mobileLabel}`,
          platform: "mobile",
          width: item.mobileWidth,
          height: item.mobileHeight,
        });
      }
    }
    return list;
  }, [items, copy, platformFilter]);

  const openLightbox = useCallback(
    (id: string) => {
      const idx = lightboxItems.findIndex((entry) => entry.id === id);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    },
    [lightboxItems]
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || lightboxItems.length === 0) return null;
      return (prev - 1 + lightboxItems.length) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || lightboxItems.length === 0) return null;
      return (prev + 1) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") (isRTL ? showNext : showPrev)();
      else if (e.key === "ArrowRight") (isRTL ? showPrev : showNext)();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext, isRTL]);

  const activeItem = activeIndex !== null ? lightboxItems[activeIndex] : null;
  const showDesktop = platformFilter === "all" || platformFilter === "desktop";
  const showMobile = platformFilter === "all" || platformFilter === "mobile";

  return (
    <div className="space-y-12">
      {/* 顶部筛选与锚点跳转栏 */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-slate-900/60 border border-white/10 rounded-2xl p-3 sm:p-4">
        <div
          role="tablist"
          aria-label="Platform filter"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            [
              { id: "all", label: copy.filterAll },
              { id: "desktop", label: copy.filterDesktop },
              { id: "mobile", label: copy.filterMobile },
            ] as const
          ).map((tab) => {
            const selected = platformFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setPlatformFilter(tab.id);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selected
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/25"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <nav
          aria-label="Screenshot sections"
          className="flex flex-wrap items-center gap-1.5"
        >
          {items.map((item) => (
            <a
              key={item.view}
              href={`#screen-${item.view}`}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-pink-300 bg-slate-800/60 hover:bg-slate-800 border border-white/5 transition-colors"
            >
              {copy.views[item.view].title}
            </a>
          ))}
        </nav>
      </div>

      {/* 6 大场景截图展示区 */}
      <div className="space-y-12">
        {items.map((item, idx) => {
          const viewCopy = copy.views[item.view];
          const isPriority = idx === 0;

          return (
            <section
              key={item.view}
              id={`screen-${item.view}`}
              aria-labelledby={`heading-${item.view}`}
              className="scroll-mt-8 rounded-3xl bg-slate-800/35 border border-slate-700/60 p-5 sm:p-7 md:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-block text-xs font-semibold tracking-wider uppercase text-pink-400">
                    {viewCopy.badge}
                  </span>
                  <h2
                    id={`heading-${item.view}`}
                    className="text-2xl md:text-3xl font-serif font-bold text-white"
                  >
                    {viewCopy.title}
                  </h2>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {viewCopy.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center justify-center gap-1.5 self-start sm:self-end shrink-0 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-pink-500/20 border border-white/15 hover:border-pink-400/40 text-xs sm:text-sm font-semibold text-white transition-all"
                >
                  <span>{viewCopy.actionLabel}</span>
                  <span aria-hidden="true">{isRTL ? "←" : "→"}</span>
                </Link>
              </div>

              {/* 桌面端 + 移动端并排展示 */}
              <div
                className={`grid gap-6 items-start ${
                  showDesktop && showMobile
                    ? "grid-cols-1 lg:grid-cols-12"
                    : "grid-cols-1"
                }`}
              >
                {showDesktop && (
                  <figure
                    className={
                      showMobile ? "lg:col-span-8 space-y-2.5" : "space-y-2.5"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(`${item.view}-desktop`)}
                      className="group block w-full text-left rounded-2xl overflow-hidden bg-slate-950 border border-white/10 hover:border-pink-400/50 shadow-xl transition-all cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                    >
                      {/* 浏览器顶栏装饰 */}
                      <div
                        className="flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-white/10"
                        aria-hidden="true"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          birthday-cake.online/{lang}
                          {item.view === "home" || item.view === "stage" || item.view === "celebrate"
                            ? ""
                            : `/${item.view}`}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {item.desktopWidth}×{item.desktopHeight}
                        </span>
                      </div>

                      <div className="relative aspect-video overflow-hidden bg-slate-950">
                        <img
                          src={item.desktopSrc}
                          alt={viewCopy.desktopAlt}
                          title={viewCopy.desktopAlt}
                          width={item.desktopWidth}
                          height={item.desktopHeight}
                          loading={isPriority ? "eager" : "lazy"}
                          decoding="async"
                          fetchPriority={isPriority ? "high" : "auto"}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    </button>
                    <figcaption className="flex items-center justify-between text-xs text-slate-400 px-1">
                      <span>
                        {copy.desktopLabel} · {viewCopy.title}
                      </span>
                      <a
                        href={item.desktopSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-400 hover:text-pink-300 transition-colors"
                      >
                        {copy.openFullImage} ↗
                      </a>
                    </figcaption>
                  </figure>
                )}

                {showMobile && (
                  <figure
                    className={
                      showDesktop
                        ? "lg:col-span-4 space-y-2.5 flex flex-col items-center"
                        : "space-y-2.5 flex flex-col items-center"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(`${item.view}-mobile`)}
                      className="group block w-full max-w-[260px] rounded-[2rem] p-2 bg-slate-950 border-2 border-white/15 hover:border-pink-400/50 shadow-xl transition-all cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                    >
                      <div
                        className="w-16 h-1.5 rounded-full bg-slate-800 mx-auto mb-2"
                        aria-hidden="true"
                      />
                      <div className="relative aspect-[780/1688] rounded-[1.4rem] overflow-hidden bg-slate-950">
                        <img
                          src={item.mobileSrc}
                          alt={viewCopy.mobileAlt}
                          title={viewCopy.mobileAlt}
                          width={item.mobileWidth}
                          height={item.mobileHeight}
                          loading={isPriority ? "eager" : "lazy"}
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    </button>
                    <figcaption className="flex items-center justify-between gap-3 w-full max-w-[260px] text-xs text-slate-400 px-1">
                      <span>
                        {copy.mobileLabel} ({item.mobileWidth}×{item.mobileHeight})
                      </span>
                      <a
                        href={item.mobileSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-400 hover:text-pink-300 transition-colors shrink-0"
                      >
                        {copy.openFullImage} ↗
                      </a>
                    </figcaption>
                  </figure>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* 全屏大图 Lightbox 预览 */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-6xl flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between gap-4 text-white">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-semibold truncate">
                  {activeItem.title}
                </p>
                <p className="text-xs text-slate-400">
                  {activeItem.width} × {activeItem.height} ·{" "}
                  {(activeIndex ?? 0) + 1} / {lightboxItems.length}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeItem.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-200 transition-colors"
                >
                  {copy.openFullImage} ↗
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-rose-500/30 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  ✕ {copy.closeLightbox}
                </button>
              </div>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={showPrev}
                aria-label={copy.prevImage}
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/80 hover:bg-pink-500/80 border border-white/15 text-white transition-colors mr-3 shrink-0 cursor-pointer"
              >
                {isRTL ? "→" : "←"}
              </button>

              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-white/15 shadow-2xl object-contain bg-slate-900"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label={copy.nextImage}
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/80 hover:bg-pink-500/80 border border-white/15 text-white transition-colors ml-3 shrink-0 cursor-pointer"
              >
                {isRTL ? "←" : "→"}
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 text-center max-w-2xl">
              {activeItem.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
