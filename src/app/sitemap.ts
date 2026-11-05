import type { MetadataRoute } from "next";

import { siteUrl } from "@/data/site";
import { defaultLocale, getLocalizedPath, locales, routePaths, type AppPath } from "@/i18n/locales";

const localizedRoutes: AppPath[] = [
  routePaths.home,
  routePaths.projects,
  routePaths.experience,
  routePaths.contact,
  routePaths.profile,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return localizedRoutes.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${getLocalizedPath(locale, path)}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          en: `${siteUrl}${getLocalizedPath("en", path)}`,
          "pt-BR": `${siteUrl}${getLocalizedPath("pt-BR", path)}`,
          "x-default": `${siteUrl}${getLocalizedPath(defaultLocale, path)}`,
        },
      },
    })),
  );
}
