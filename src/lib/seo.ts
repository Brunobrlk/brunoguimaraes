import type { Metadata } from "next";

import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";
import { defaultLocale, getLocalizedPath, locales, type AppPath } from "@/i18n/locales";
import { siteUrl } from "@/data/site";

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
};

export function buildLanguageAlternates(path: AppPath) {
  return Object.fromEntries(
    locales.map((locale) => [locale, `${siteUrl}${getLocalizedPath(locale, path)}`]),
  ) as Record<Locale, string>;
}

export function buildPageMetadata(
  lang: Locale,
  path: AppPath,
  title: string,
  description: string,
): Metadata {
  const dictionary = getDictionary(lang);
  const canonical = `${siteUrl}${getLocalizedPath(lang, path)}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...buildLanguageAlternates(path),
        "x-default": `${siteUrl}${getLocalizedPath(defaultLocale, path)}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: dictionary.metadata.siteTitle,
      locale: openGraphLocales[lang],
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
