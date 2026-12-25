import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { isRtlLanguage, Language, languages } from "@/types";
import { getTranslation } from "@/i18n";
import { getPetBirthdayCopy } from "@/utils/petBirthdayCopy";
import { buildPageMetadata, getScreenshotUrl, SITE_URL } from "@/utils/seo";
import PetBirthdayStudio from "@/components/PetBirthdayStudio";
import Footer from "@/components/Footer";

interface PetPageProps {
  params: Promise<{
    lang: Language;
  }>;
}

export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PetPageProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getTranslation(lang);
  const copy = getPetBirthdayCopy(lang);

  return buildPageMetadata({
    lang,
    subPath: "/pet",
    title: `${copy.seoTitle} | ${t.title}`,
    description: copy.seoDescription,
    keywords: `${copy.seoKeywords}, ${t.keywords}`,
    views: ["configure", "home", "celebrate"],
  });
}

export default async function PetBirthdayPage({ params }: PetPageProps) {
  const { lang } = await params;
  const t = getTranslation(lang);
  const copy = getPetBirthdayCopy(lang);
  const isRTL = isRtlLanguage(lang);

  const pageUrl = `${SITE_URL}/${lang}/pet`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#app`,
        name: `${copy.pageTitle} - ${t.title}`,
        description: copy.seoDescription,
        url: pageUrl,
        inLanguage: lang,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        image: getScreenshotUrl(lang, "desktop", "configure"),
        featureList: copy.howToSteps.map((s) => s.title),
      },
      {
        "@type": "HowTo",
        name: copy.howToHeading,
        description: copy.howToSubtitle,
        inLanguage: lang,
        step: copy.howToSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.description,
          url: `${pageUrl}#step-${index + 1}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-[#101222] to-slate-950 text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Interactive Pet Birthday Studio */}
      <Suspense
        fallback={
          <div className="h-[100dvh] w-full bg-slate-950 flex items-center justify-center text-pink-200/70 text-xs tracking-widest uppercase">
            Loading...
          </div>
        }
      >
        <PetBirthdayStudio lang={lang} copy={copy} />
      </Suspense>

      {/* Server-rendered SEO Content Sections */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-16">
        {/* Intro copy */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 text-pink-200 text-xs font-semibold tracking-wider uppercase">
            {copy.badge}
          </span>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {copy.heroSubtitle}
          </p>
        </section>

        {/* How-to steps */}
        <section aria-labelledby="pet-howto-heading" className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2
              id="pet-howto-heading"
              className="text-2xl sm:text-3xl font-serif font-bold text-white"
            >
              {copy.howToHeading}
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {copy.howToSubtitle}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {copy.howToSteps.map((step, index) => (
              <li
                key={step.title}
                id={`step-${index + 1}`}
                className="rounded-3xl bg-slate-900/60 border border-white/10 p-6 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-sm shrink-0">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Safety & Cozy Tips */}
        <section
          aria-labelledby="pet-tips-heading"
          className="rounded-3xl bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/30 p-6 sm:p-8 space-y-4"
        >
          <h2
            id="pet-tips-heading"
            className="text-xl sm:text-2xl font-serif font-bold text-pink-400"
          >
            {copy.tipsHeading}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-200 leading-relaxed">
            {copy.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <span className="text-pink-500 mt-0.5 shrink-0" aria-hidden="true">
                  •
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ Section */}
        <section aria-labelledby="pet-faq-heading" className="space-y-6">
          <h2
            id="pet-faq-heading"
            className="text-2xl sm:text-3xl font-serif font-bold text-white text-center"
          >
            {copy.faqHeading}
          </h2>
          <div className="space-y-3 max-w-3xl mx-auto">
            {copy.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-slate-900/60 border border-white/10 open:border-pink-400/40 p-5 transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-white text-sm sm:text-base">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-pink-400 text-lg leading-none transition-transform group-open:rotate-45 shrink-0"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Cross-links CTA */}
        <section className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-white/10 text-center space-y-4">
          <h2 className="text-2xl font-serif font-bold text-white">
            {copy.ctaTitle}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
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
              href={`/${lang}/guide`}
              className="px-6 py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-white/15 text-slate-200 hover:text-white text-sm font-semibold transition-all"
            >
              {copy.ctaSecondary}
            </Link>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
