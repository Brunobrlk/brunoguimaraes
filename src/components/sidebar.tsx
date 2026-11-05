"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/language-switcher";
import { navItems } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { getLocalizedPath, type Locale } from "@/i18n/locales";

type SidebarProps = {
  dictionary: Dictionary;
  lang: Locale;
};

export function Sidebar({ dictionary, lang }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden md:flex flex-col h-screen w-72 bg-white fixed left-0 top-0 border-r border-slate-100 shadow-xl shadow-slate-200/50 z-50 py-6 space-y-2">
        <div className="px-6 mb-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-slate-900 font-headline">
              {dictionary.sidebar.shortName}
            </h2>
            <p className="font-headline font-medium text-sm text-slate-500">
              {dictionary.sidebar.role}
            </p>
          </div>

          <LanguageSwitcher
            className="self-start"
            currentLocale={lang}
            label={dictionary.languageSwitcher.label}
            localeNames={dictionary.languageSwitcher.localeNames}
          />
        </div>

        <nav
          className="flex-1 flex flex-col gap-2 px-2"
          aria-label={dictionary.sidebar.navAriaLabel}
        >
          {navItems.map((item) => {
            const href = getLocalizedPath(lang, item.href);
            const isActive = pathname === href;

            return (
              <Link
                key={item.key}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "flex items-center gap-3 rounded-xl px-4 py-3 mx-2 transition-all active:scale-[0.98]",
                  isActive
                    ? "bg-[#3DDB85]/10 text-[#3DDB85]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors",
                ].join(" ")}
              >
                <span
                  className={["material-symbols-outlined", isActive ? "icon-filled" : ""].join(" ")}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-headline font-medium text-sm">
                  {dictionary.nav[item.key]}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="md:hidden fixed top-4 right-4 z-50">
        <LanguageSwitcher
          currentLocale={lang}
          label={dictionary.languageSwitcher.label}
          localeNames={dictionary.languageSwitcher.localeNames}
        />
      </div>

      <nav
        className="md:hidden fixed bottom-0 left-0 w-full shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 flex justify-around items-center h-20 px-2 bg-white"
        aria-label={dictionary.sidebar.navAriaLabel}
      >
        {navItems.map((item) => {
          const href = getLocalizedPath(lang, item.href);
          const isActive = pathname === href;

          return (
            <Link
              key={item.key}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={[
                "flex flex-col items-center justify-center w-full h-full gap-1",
                isActive ? "text-[#3DDB85]" : "text-slate-500",
              ].join(" ")}
            >
              <div
                className={[
                  "px-5 py-1 rounded-full flex items-center justify-center",
                  isActive ? "bg-[#3DDB85]/10" : "hover:bg-slate-50 transition-colors",
                ].join(" ")}
              >
                <span
                  className={["material-symbols-outlined", isActive ? "icon-filled" : ""].join(" ")}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </div>
              <span className="font-headline font-medium text-[10px]">
                {dictionary.nav[item.key]}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
