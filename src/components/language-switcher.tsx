"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { switchLocalePathname, type Locale } from "@/i18n/locales";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  label: string;
  localeNames: Record<Locale, string>;
  className?: string;
};

export function LanguageSwitcher({
  currentLocale,
  label,
  localeNames,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <div className={className}>
      <span className="sr-only">{label}</span>
      <div
        aria-label={label}
        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1"
        role="group"
      >
        {Object.entries(localeNames).map(([locale, localeLabel]) => {
          const nextLocale = locale as Locale;
          const href = switchLocalePathname(pathname, nextLocale);
          const isActive = nextLocale === currentLocale;

          return (
            <Link
              key={nextLocale}
              href={href}
              hrefLang={nextLocale}
              lang={nextLocale}
              aria-current={isActive ? "true" : undefined}
              className={[
                "rounded-full px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors",
                isActive
                  ? "bg-[#3DDB85] text-[#005b31]"
                  : "text-slate-600 hover:bg-white hover:text-slate-900",
              ].join(" ")}
            >
              {localeLabel}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
