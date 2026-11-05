import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { Sidebar } from "@/components/sidebar";
import { getDictionary } from "@/i18n/dictionaries";
import { isValidLocale } from "@/i18n/locales";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);

  return (
    <>
      <Sidebar dictionary={dictionary} lang={lang} />
      <div className="flex-1 flex flex-col md:ml-72 min-h-screen min-w-0 relative pb-20 md:pb-0">
        {children}
      </div>
    </>
  );
}
