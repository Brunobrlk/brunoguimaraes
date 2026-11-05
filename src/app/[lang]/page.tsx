import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { resumePath } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { getLocalizedPath, isValidLocale, routePaths } from "@/i18n/locales";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    return {};
  }

  const dictionary = getDictionary(lang);
  return buildPageMetadata(
    lang,
    routePaths.home,
    dictionary.metadata.pages.home.title,
    dictionary.metadata.pages.home.description,
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);

  return (
    <main className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-12 relative overflow-hidden">
      <div className="max-w-4xl w-full mx-auto flex flex-col items-start z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low shadow-sm border border-surface-variant/50 mb-8 hover:bg-surface-container transition-colors cursor-default">
          <span className="material-symbols-outlined text-primary text-[18px] icon-filled" aria-hidden="true">
            android
          </span>
          <span className="font-body text-[12px] leading-[16px] font-semibold text-on-surface-variant uppercase tracking-widest">
            {dictionary.home.badge}
          </span>
        </div>

        <h1 className="font-headline text-[48px] leading-[56px] tracking-[-0.02em] font-[800] text-on-background mb-6 text-balance">
          {dictionary.home.title}
        </h1>

        <p className="font-body text-[18px] leading-[28px] text-on-surface-variant max-w-2xl mb-12 text-pretty">
          {dictionary.home.intro}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href={getLocalizedPath(lang, routePaths.projects)}
            className="inline-flex items-center justify-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-full font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold shadow-md shadow-primary/20 hover:bg-surface-tint hover:shadow-lg transition-all active:scale-[0.98] w-full sm:w-auto"
          >
            {dictionary.home.ctaViewWork}
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-secondary-container text-on-secondary-container px-8 py-4 rounded-full font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold hover:bg-secondary-fixed transition-all active:scale-[0.98] w-full sm:w-auto"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              download
            </span>
            {dictionary.home.ctaDownloadCv}
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 w-full border-t border-surface-variant/50 pt-12">
          {dictionary.home.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-headline text-[24px] leading-[32px] tracking-[-0.01em] font-semibold text-primary">
                {stat.value}
              </span>
              <span className="font-body text-[12px] leading-[16px] font-medium text-on-surface-variant uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
