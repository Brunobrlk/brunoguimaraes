import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { experiences } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { isValidLocale, routePaths } from "@/i18n/locales";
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
    routePaths.experience,
    dictionary.metadata.pages.experience.title,
    dictionary.metadata.pages.experience.description,
  );
}

export default async function ExperiencePage({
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
    <main className="flex-1 min-h-screen">
      <div className="max-w-4xl mx-auto p-6 md:p-8 lg:py-12 lg:px-12 w-full">
        <header className="mb-8 md:mb-12">
          <h1 className="font-headline text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-background mb-2">
            {dictionary.experience.title}
          </h1>
          <p className="font-body text-[16px] leading-[24px] text-on-surface-variant max-w-2xl">
            {dictionary.experience.intro}
          </p>
        </header>

        <div className="relative border-l-2 border-surface-variant ml-2 space-y-8 md:space-y-12 pb-12">
          {experiences.map((experience) => {
            const localized = dictionary.experience.items[experience.id];

            return (
              <div key={experience.id} className="relative pl-8 md:pl-10 group">
                <div
                  className={`absolute -left-[11px] top-1.5 w-5 h-5 rounded-full ${experience.dotClass} ring-4 ring-background flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-sm`}
                >
                  <div className={`w-2 h-2 rounded-full ${experience.isFirst ? "bg-white" : "bg-surface-container-lowest"}`} />
                </div>

                <article className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-surface-container hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                    <div>
                      <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                        {localized.title}
                      </h3>
                      <div
                        className={`font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold ${experience.companyColor} flex items-center gap-1 mt-1`}
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          {experience.icon}
                        </span>
                        {localized.company}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1 bg-surface-container text-on-surface-variant px-3 py-1 rounded-full font-body text-[12px] leading-[16px] font-medium border border-outline-variant/30">
                      {localized.duration}
                    </div>
                  </div>
                  <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                    {localized.description}
                  </p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
