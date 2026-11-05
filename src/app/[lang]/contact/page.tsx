import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/contact-form";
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
    routePaths.contact,
    dictionary.metadata.pages.contact.title,
    dictionary.metadata.pages.contact.description,
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);
  const contact = dictionary.contact;

  return (
    <main className="flex-1 p-6 md:p-12 lg:p-16 max-w-7xl mx-auto w-full">
      <div className="mb-12 max-w-2xl">
        <h1 className="font-headline text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-surface mb-4">
          {contact.title}
        </h1>
        <p className="font-body text-[16px] leading-[24px] text-on-surface-variant">
          {contact.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="col-span-1 lg:col-span-7 bg-surface-container-lowest rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-surface-variant/50">
          <h2 className="font-headline text-[24px] leading-[32px] tracking-[-0.01em] font-semibold text-on-surface mb-2">
            {contact.formTitle}
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant mb-8">
            {contact.formIntro}
          </p>

          <ContactForm copy={contact.form} />
        </div>

        <div className="col-span-1 lg:col-span-5 grid grid-cols-1 gap-6">
          <a
            className="bg-primary-container text-on-primary-container rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[160px] group border border-transparent hover:border-primary/20"
            href="mailto:brunoguimaraes.dev@gmail.com"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="bg-white/40 p-3 rounded-xl">
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  mail
                </span>
              </div>
              <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300" aria-hidden="true">
                arrow_outward
              </span>
            </div>
            <div>
              <p className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium opacity-80 mb-1">
                {contact.directEmail}
              </p>
              <h3 className="font-headline text-[20px] leading-[28px] font-semibold break-all">
                brunoguimaraes.dev@gmail.com
              </h3>
            </div>
          </a>

          <div className="grid grid-cols-2 gap-6">
            <a
              className="bg-surface-container-low rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center group border border-surface-variant/50 hover:border-outline-variant"
              href="https://github.com/brunobrlk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="h-12 w-12 rounded-full bg-surface-container-high flex items-center justify-center mb-4 text-on-surface group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
              <p className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface-variant mb-1">
                GitHub
              </p>
              <h4 className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface">
                @brunobrlk
              </h4>
            </a>

            <a
              className="bg-secondary-container text-on-secondary-container rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center group border border-transparent"
              href="https://www.linkedin.com/in/brunoguimaraesdev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center mb-4 text-on-secondary-container group-hover:bg-white/40 transition-colors">
                <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </div>
              <p className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium opacity-80 mb-1">
                LinkedIn
              </p>
              <h4 className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold">
                {contact.linkedinCta}
              </h4>
            </a>
          </div>

          <div className="bg-gradient-to-br from-surface-container to-surface rounded-2xl p-6 shadow-sm border border-surface-variant flex items-center gap-4 relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5">
              <span className="material-symbols-outlined text-[120px]" aria-hidden="true">
                public
              </span>
            </div>
            <div className="h-12 w-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface shrink-0 z-10">
              <span className="material-symbols-outlined" aria-hidden="true">
                schedule
              </span>
            </div>
            <div className="z-10">
              <p className="font-body text-[12px] leading-[16px] tracking-[0.5px] font-medium text-on-surface-variant">
                {contact.responseTimeLabel}
              </p>
              <p className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface">
                {contact.responseTimeValue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
