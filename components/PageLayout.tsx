"use client";

import React, { ReactNode } from "react";
import { isRtlLanguage, Language } from "@/types";
import { getTranslation } from "@/i18n";
import Link from "next/link";
import LanguageSelector from "./LanguageSelector";
import Footer from "./Footer";
import { getScreenshotsCopy } from "@/utils/screenshotsCopy";
import { getPetBirthdayCopy } from "@/utils/petBirthdayCopy";

interface PageLayoutProps {
  lang: Language;
  title: string;
  children: ReactNode;
  currentPath: string;
  maxWidthClass?: string;
}

export default function PageLayout({
  lang,
  title,
  children,
  currentPath,
  maxWidthClass = "max-w-4xl",
}: PageLayoutProps) {
  const t = getTranslation(lang);
  const screenshotsNavLabel = getScreenshotsCopy(lang).navLabel;
  const petNavLabel = getPetBirthdayCopy(lang).navLabel;

  const handleLanguageChange = (newLang: Language) => {
    window.location.href = `/${newLang}${currentPath}`;
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      dir={isRtlLanguage(lang) ? "rtl" : "ltr"}
    >
      {/* 导航栏 */}
      <header className="px-4 py-4 flex items-center justify-between">
        <div className="p-1.5 rounded-2xl shadow-xl dark:bg-slate-900/50 flex items-center gap-1 sm:gap-2">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-2 pl-1.5 pr-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <img
              src="/favicon.svg"
              alt={t.title}
              width={24}
              height={24}
              className="w-6 h-6 rounded-lg shrink-0"
            />
            <span>{t.backToHome || "Back to Home"}</span>
          </Link>
          <Link
            href={`/${lang}/about`}
            className="px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {t.aboutTitle || "About"}
          </Link>
          <Link
            href={`/${lang}/guide`}
            className="px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {t.guideTitle || "Guide"}
          </Link>
          <Link
            href={`/${lang}/blog`}
            className="px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {t.blogTitle || "Blog"}
          </Link>
          <Link
            href={`/${lang}/pet`}
            className="hidden sm:inline-block px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {petNavLabel}
          </Link>
          <Link
            href={`/${lang}/screenshots`}
            className="px-2.5 sm:px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            {screenshotsNavLabel}
          </Link>
        </div>

        <div className="glass-panel p-1.5 rounded-2xl shadow-xl dark:bg-slate-900/50">
          <LanguageSelector currentLang={lang} onLanguageChange={handleLanguageChange} />
        </div>
      </header>

      {/* 主要内容 */}
      <main className={`flex-1 container mx-auto px-4 py-8 ${maxWidthClass}`}>
        <article className="rounded-3xl p-8 px-4 md:p-12 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-serif font-black text-white mb-8 text-center">
            {title}
          </h1>

          {children}
        </article>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
