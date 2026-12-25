"use client";

import Link from "next/link";
import { Language } from "@/types";
import { getTranslation } from "@/i18n";
import { getScreenshotsCopy } from "@/utils/screenshotsCopy";
import { getPetBirthdayCopy } from "@/utils/petBirthdayCopy";

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = getTranslation(lang);
  const screenshotsLabel = getScreenshotsCopy(lang).navLabel;
  const petLabel = getPetBirthdayCopy(lang).navLabel;

  return (
    <footer className="py-8 text-center text-sm border-t border-slate-800 space-y-3">
      <nav
        aria-label="Footer navigation"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-400"
      >
        <Link href={`/${lang}`} className="hover:text-pink-400 transition-colors">
          {t.backToHome || "Home"}
        </Link>
        <Link href={`/${lang}/pet`} className="hover:text-pink-400 transition-colors">
          {petLabel}
        </Link>
        <Link href={`/${lang}/screenshots`} className="hover:text-pink-400 transition-colors">
          {screenshotsLabel}
        </Link>
        <Link href={`/${lang}/guide`} className="hover:text-pink-400 transition-colors">
          {t.guideTitle || "Guide"}
        </Link>
        <Link href={`/${lang}/blog`} className="hover:text-pink-400 transition-colors">
          {t.blogTitle || "Blog"}
        </Link>
        <Link href={`/${lang}/about`} className="hover:text-pink-400 transition-colors">
          {t.aboutTitle || "About"}
        </Link>
      </nav>
      <p className="text-slate-400">
        <a
          href="https://huayemao.run/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:text-pink-400 transition-colors font-medium"
        >
          {t.author || "huayemao"}
        </a>
        <span className="mx-2">·</span>
        <span>{t.footerText || "Crafted with ❤"}</span>
        <span className="mx-2">·</span>
        <span>&copy;{new Date().getFullYear()}</span>
      </p>
      <p className="text-slate-500 text-xs">
        <a
          href={`mailto:${t.contactEmail || "dev@huayemao.fun"}`}
          className="hover:text-pink-400 transition-colors"
        >
          {t.contactAuthor || "Contact Author"}: {t.contactEmail || "dev@huayemao.fun"}
        </a>
      </p>
    </footer>
  );
}