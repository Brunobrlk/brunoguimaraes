import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { coreSkills, ecosystem, qualitySkills } from "@/data/site";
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
    routePaths.profile,
    dictionary.metadata.pages.profile.title,
    dictionary.metadata.pages.profile.description,
  );
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);
  const profile = dictionary.profile;

  return (
    <main className="flex-1 p-6 md:p-10 lg:p-16 overflow-y-auto">
      <header className="mb-12">
        <h1 className="font-headline text-[32px] leading-[40px] tracking-[-0.02em] font-bold text-on-background mb-2">
          {profile.title}
        </h1>
        <p className="font-headline text-[20px] leading-[28px] font-semibold text-primary mb-6">
          {profile.role}
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full shadow-sm">
            <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
              location_on
            </span>
            <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface">
              {profile.location}
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container rounded-full shadow-sm">
            <span className="material-symbols-outlined text-primary text-[20px]" aria-hidden="true">
              cake
            </span>
            <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface">
              {profile.age}
            </span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-surface-container-low flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-container" aria-hidden="true">
                person
              </span>
            </div>
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-background">
              {profile.aboutTitle}
            </h2>
          </div>
          <p className="font-body text-[16px] leading-[24px] text-on-surface-variant leading-relaxed">
            {profile.aboutBody}
          </p>
        </section>

        <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-surface-container-low">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-tertiary-container" aria-hidden="true">
                language
              </span>
            </div>
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-background">
              {profile.languagesTitle}
            </h2>
          </div>
          <ul className="space-y-4">
            {profile.spokenLanguages.map((language) => (
              <li
                key={language.name}
                className="flex items-center justify-between p-3 rounded-lg bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface">
                  {language.name}
                </span>
                <span className={`font-body text-[12px] leading-[16px] font-medium px-3 py-1 rounded-full ${language.levelClass}`}>
                  {language.level}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-surface-container-low mt-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-container" aria-hidden="true">
                code
              </span>
            </div>
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-background">
              {profile.coreSkillsTitle}
            </h2>
          </div>

          <div className="flex flex-col items-center w-full pb-8">
            <div className="px-6 py-2 bg-surface-container border border-outline-variant rounded-lg font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface shadow-sm z-10">
              {profile.coreSkillsRoot}
            </div>
            <div className="w-px h-6 bg-outline-variant" />
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              <div className="hidden md:block absolute top-0 left-[16.66%] right-[16.66%] h-px bg-outline-variant" />
              {coreSkills.map((branch) => (
                <div key={branch.id} className="flex flex-col items-center">
                  <div className="hidden md:block w-px h-6 bg-outline-variant" />
                  <div className="w-full bg-surface-container rounded-xl border border-outline-variant p-6 shadow-sm mt-4 md:mt-0 transition-all hover:border-primary-fixed">
                    <h4 className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-center mb-4 text-on-surface">
                      {profile.skillCategories[branch.id]}
                    </h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      {branch.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-surface border border-outline-variant rounded font-body text-[12px] leading-[16px] font-medium text-on-surface"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center w-full pt-8 border-t border-outline-variant">
            <div className="px-6 py-2 bg-surface-container border border-outline-variant rounded-lg font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface shadow-sm z-10">
              {profile.qualityRoot}
            </div>
            <div className="w-px h-6 bg-outline-variant" />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              <div className="hidden md:block absolute top-0 left-[25%] right-[25%] h-px bg-outline-variant" />
              {qualitySkills.map((branch) => (
                <div key={branch.id} className="flex flex-col items-center">
                  <div className="hidden md:block w-px h-6 bg-outline-variant" />
                  <div className="w-full bg-surface-container rounded-xl border border-outline-variant p-6 shadow-sm mt-4 md:mt-0 transition-all hover:border-primary-fixed">
                    <h4 className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-center mb-4 text-on-surface">
                      {profile.skillCategories[branch.id]}
                    </h4>
                    <div className="flex flex-wrap justify-center gap-2">
                      {branch.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-surface border border-outline-variant rounded font-body text-[12px] leading-[16px] font-medium text-on-surface"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="lg:col-span-3 flex items-center py-4 my-2">
          <div className="flex-grow border-t border-outline-variant" />
        </div>

        <section className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-surface-container-low">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-container" aria-hidden="true">
                build
              </span>
            </div>
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-background">
              {profile.supportingEcosystemTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystem.map((category) => (
              <div
                key={category.id}
                className="bg-surface-container rounded-xl p-5 border border-transparent hover:border-outline-variant transition-all"
              >
                <h4 className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold mb-3 text-on-surface">
                  {profile.ecosystemCategories[category.id]}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-surface border border-outline-variant rounded font-body text-[12px] leading-[16px] font-medium text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-surface-container-low mt-2 overflow-hidden">
          <div className="mb-6">
            <h2 className="font-headline text-[20px] leading-[28px] font-semibold text-on-background">
              {profile.ciCdTitle}
            </h2>
          </div>
          <div className="relative w-full overflow-x-auto pb-4">
            <div className="flex items-center min-w-max">
              <div className="flex items-center shrink-0">
                <div className="bg-primary-container border border-primary rounded-xl p-4 shadow-sm w-32 flex flex-col items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container text-[24px] mb-1" aria-hidden="true">
                    upload_file
                  </span>
                  <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-primary-container">
                    {profile.ciCd.push}
                  </span>
                </div>
                <div className="w-12 flex items-center">
                  <svg width="48" height="20" className="overflow-visible" aria-hidden="true">
                    <path d="M 0 10 L 48 10" stroke="#bbcabc" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                  </svg>
                </div>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm w-72 relative z-10 shrink-0">
                {profile.ciCd.checks.map((item) => (
                  <div key={item} className="flex items-center gap-3 mb-5 last:mb-0">
                    <span className="material-symbols-outlined text-[#3DDB85] text-[24px] icon-filled" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-16 flex items-center shrink-0">
                <svg width="64" height="120" className="overflow-visible" aria-hidden="true">
                  <defs>
                    <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6 Z" fill="#bbcabc" />
                    </marker>
                  </defs>
                  <path d="M 0 60 C 30 60, 30 20, 64 20" stroke="#bbcabc" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                  <path d="M 0 60 C 30 60, 30 100, 64 100" stroke="#bbcabc" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                  <circle cx="0" cy="60" r="4" fill="#bbcabc" />
                </svg>
              </div>

              <div className="flex flex-col gap-6 relative z-10 shrink-0">
                <div className="flex items-center">
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm w-64 shrink-0">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#3DDB85] text-[24px] icon-filled" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface">
                        {profile.ciCd.apkBuild}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 flex items-center shrink-0">
                    <svg width="48" height="20" className="overflow-visible" aria-hidden="true">
                      <path d="M 0 10 L 48 10" stroke="#bbcabc" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    </svg>
                  </div>
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm w-72 shrink-0">
                    {profile.ciCd.apkOutputs.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#3DDB85] text-[24px] icon-filled" aria-hidden="true">
                          check_circle
                        </span>
                        <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm w-64 shrink-0">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#3DDB85] text-[24px] icon-filled" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface">
                        {profile.ciCd.aabBuild}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 flex items-center shrink-0">
                    <svg width="48" height="20" className="overflow-visible" aria-hidden="true">
                      <path d="M 0 10 L 48 10" stroke="#bbcabc" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    </svg>
                  </div>
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm w-72 shrink-0">
                    {profile.ciCd.aabOutputs.map((item) => (
                      <div key={item} className="flex items-center gap-3 mb-5 last:mb-0">
                        <span className="material-symbols-outlined text-[#3DDB85] text-[24px] icon-filled" aria-hidden="true">
                          check_circle
                        </span>
                        <span className="font-body text-[14px] leading-[20px] tracking-[0.1px] font-bold text-on-surface">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
