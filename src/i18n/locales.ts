export const locales = ["en", "pt-BR"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  "pt-BR": "Português (Brasil)",
};

export const routePaths = {
  home: "/",
  profile: "/profile",
  experience: "/experience",
  projects: "/projects",
  contact: "/contact",
} as const;

export type AppPath = (typeof routePaths)[keyof typeof routePaths];

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getLocalizedPath(lang: Locale, path: AppPath) {
  if (path === "/") {
    return `/${lang}`;
  }

  return `/${lang}${path}`;
}

export function getPathWithoutLocale(pathname: string) {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  if (!maybeLocale || !isValidLocale(maybeLocale)) {
    return pathname === "" ? "/" : pathname;
  }

  const nextPath = `/${segments.slice(2).join("/")}`.replace(/\/+$/, "");
  return nextPath || "/";
}

export function switchLocalePathname(pathname: string, lang: Locale) {
  const pathWithoutLocale = getPathWithoutLocale(pathname);

  if (pathWithoutLocale === "/") {
    return `/${lang}`;
  }

  return `/${lang}${pathWithoutLocale}`;
}
