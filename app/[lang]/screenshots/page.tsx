import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Language, LANGUAGE_NAMES, languages } from "@/types";
import { getTranslation } from "@/i18n";
import PageLayout from "@/components/PageLayout";
import ScreenshotsGallery, {
  ShowcaseItem,
} from "@/components/ScreenshotsGallery";
import {
  ALL_SCREENSHOT_VIEWS,
  buildPageMetadata,
  getScreenshotPath,
  getScreenshotUrl,
  SCREENSHOT_DIMENSIONS,
  ScreenshotPlatform,
  ScreenshotView,
  SITE_URL,
} from "@/utils/seo";
import { getScreenshotsCopy } from "@/utils/screenshotsCopy";

interface PageProps {
  params: Promise<{
    lang: Language;
  }>;
}

export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getTranslation(lang);
  const copy = getScreenshotsCopy(lang);

  return buildPageMetadata({
    lang,
    subPath: "/screenshots",
    title: `${copy.pageTitle} - ${copy.seoTitleSuffix} | ${t.title}`,
    description: copy.seoDescription,
    keywords: `${copy.seoKeywords}, ${t.keywords}`,
    views: ["home", "stage", "celebrate", "configure"],
  });
}

function getViewHref(lang: Language, view: ScreenshotView): string {
  switch (view) {
    case "configure":
      return `/${lang}/configure`;
    case "guide":
      return `/${lang}/guide`;
    case "about":
      return `/${lang}/about`;
    case "home":
    case "stage":
    case "celebrate":
    default:
      return `/${lang}`;
  }
}

const Page: React.FC<PageProps> = async ({ params }) => {
  const { lang } = await params;
  const t = getTranslation(lang);
  const copy = getScreenshotsCopy(lang);
  const currentPath = "/screenshots";

  const items: ShowcaseItem[] = ALL_SCREENSHOT_VIEWS.map((view) => ({
    view,
    href: getViewHref(lang, view),
    desktopSrc: getScreenshotPath(lang, "desktop", view),
    mobileSrc: getScreenshotPath(lang, "mobile", view),
    desktopWidth: SCREENSHOT_DIMENSIONS.desktop.width,
    desktopHeight: SCREENSHOT_DIMENSIONS.desktop.height,
    mobileWidth: SCREENSHOT_DIMENSIONS.mobile.width,
    mobileHeight: SCREENSHOT_DIMENSIONS.mobile.height,
  }));

  const imageObjects = ALL_SCREENSHOT_VIEWS.flatMap((view) => {
    const viewCopy = copy.views[view];
    return (["desktop", "mobile"] as ScreenshotPlatform[]).map((platform) => {
      const { width, height } = SCREENSHOT_DIMENSIONS[platform];
      const url = getScreenshotUrl(lang, platform, view);
      const caption =
        platform === "desktop" ? viewCopy.desktopAlt : viewCopy.mobileAlt;

      return {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/${lang}/screenshots#img-${view}-${platform}`,
        url,
        contentUrl: url,
        width,
        height,
        encodingFormat: "image/jpeg",
        name: `${viewCopy.title} (${platform})`,
        caption,
        description: viewCopy.description,
        inLanguage: lang,
        representativeOfPage: view === "home" && platform === "desktop",
      };
    });
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ImageGallery",
        "@id": `${SITE_URL}/${lang}/screenshots#gallery`,
        name: `${copy.pageTitle} - ${t.title}`,
        description: copy.seoDescription,
        url: `${SITE_URL}/${lang}/screenshots`,
        inLanguage: lang,
        keywords: copy.seoKeywords,
        about: {
          "@type": "WebApplication",
          name: t.title,
          url: `${SITE_URL}/${lang}`,
          applicationCategory: "EntertainmentApplication",
          operatingSystem: "Any",
        },
        associatedMedia: imageObjects,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: imageObjects.length,
          itemListElement: imageObjects.map((img, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: img,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.title,
            item: `${SITE_URL}/${lang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.navLabel,
            item: `${SITE_URL}/${lang}/screenshots`,
          },
        ],
      },
    ],
  };

  return (
    <PageLayout
      lang={lang}
      title={copy.pageTitle}
      currentPath={currentPath}
      maxWidthClass="max-w-6xl"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 顶部简介与核心指标 */}
      <section className="mb-10 space-y-6 text-center">
        <p className="max-w-3xl mx-auto text-slate-300 text-base md:text-lg leading-relaxed">
          {copy.intro}
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm">
          <li className="px-3.5 py-1.5 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-200 font-medium">
            {copy.statsViews}
          </li>
          <li className="px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-200 font-medium">
            {copy.statsPlatforms}
          </li>
          <li className="px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-200 font-medium">
            {copy.statsLanguages}
          </li>
        </ul>
      </section>

      {/* 核心截图画廊（桌面端 + 移动端 + Lightbox） */}
      <ScreenshotsGallery lang={lang} copy={copy} items={items} />

      {/* 19 种语言本地化截图索引（强化多语言内链与图片索引） */}
      <section
        aria-labelledby="multilang-gallery-heading"
        className="mt-16 pt-12 border-t border-slate-800 space-y-6"
      >
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <h2
            id="multilang-gallery-heading"
            className="text-2xl md:text-3xl font-serif font-bold text-white"
          >
            {copy.multilangHeading}
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            {copy.multilangSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {languages.map((targetLang) => {
            const isCurrent = targetLang === lang;
            const targetT = getTranslation(targetLang);
            const thumbSrc = getScreenshotPath(targetLang, "desktop", "home");

            return (
              <Link
                key={targetLang}
                href={`/${targetLang}/screenshots`}
                hrefLang={targetLang}
                aria-current={isCurrent ? "page" : undefined}
                className={`group rounded-2xl overflow-hidden border transition-all bg-slate-900/60 ${
                  isCurrent
                    ? "border-pink-500/60 ring-1 ring-pink-500/30"
                    : "border-white/10 hover:border-pink-400/40"
                }`}
              >
                <div className="aspect-video overflow-hidden bg-slate-950">
                  <img
                    src={thumbSrc}
                    alt={`${targetT.title} (${LANGUAGE_NAMES[targetLang]})`}
                    width={SCREENSHOT_DIMENSIONS.desktop.width}
                    height={SCREENSHOT_DIMENSIONS.desktop.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white group-hover:text-pink-300 transition-colors truncate">
                      {LANGUAGE_NAMES[targetLang]}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 uppercase">
                      {targetLang}
                    </div>
                  </div>
                  <span className="text-[11px] text-pink-400 shrink-0 font-medium">
                    {copy.viewLangScreenshots}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 底部行动引导 */}
      <section className="mt-14 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-pink-500/10 via-slate-800/40 to-amber-500/10 border border-pink-500/20 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-white">
          {copy.ctaTitle}
        </h2>
        <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {copy.ctaDescription}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href={`/${lang}/configure`}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:brightness-105 text-white text-sm font-bold shadow-lg shadow-pink-500/20 transition-all"
          >
            {copy.ctaPrimary}
          </Link>
          <Link
            href={`/${lang}`}
            className="px-6 py-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/15 text-slate-200 hover:text-white text-sm font-semibold transition-all"
          >
            {copy.ctaSecondary}
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default Page;
