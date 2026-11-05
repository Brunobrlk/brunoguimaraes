import type { Locale } from "@/i18n/locales";

export type Dictionary = {
  locale: Locale;
  metadata: {
    siteTitle: string;
    siteDescription: string;
    role: string;
    pages: {
      home: { title: string; description: string };
      profile: { title: string; description: string };
      experience: { title: string; description: string };
      projects: { title: string; description: string };
      contact: { title: string; description: string };
    };
  };
  sidebar: {
    shortName: string;
    role: string;
    navAriaLabel: string;
  };
  nav: {
    home: string;
    profile: string;
    experience: string;
    projects: string;
    contact: string;
  };
  languageSwitcher: {
    label: string;
    localeNames: Record<Locale, string>;
  };
  home: {
    badge: string;
    title: string;
    intro: string;
    ctaViewWork: string;
    ctaDownloadCv: string;
    stats: Array<{ value: string; label: string }>;
  };
  projects: {
    title: string;
    intro: string;
    screenshotAlt: string;
    iconAlt: string;
    viewSource: string;
    items: Record<string, { description: string }>;
  };
  experience: {
    title: string;
    intro: string;
    items: Record<string, { title: string; company: string; duration: string; description: string }>;
  };
  profile: {
    title: string;
    role: string;
    location: string;
    age: string;
    aboutTitle: string;
    aboutBody: string;
    languagesTitle: string;
    spokenLanguages: Array<{ name: string; level: string; levelClass: string }>;
    coreSkillsTitle: string;
    coreSkillsRoot: string;
    qualityRoot: string;
    skillCategories: Record<string, string>;
    supportingEcosystemTitle: string;
    ecosystemCategories: Record<string, string>;
    ciCdTitle: string;
    ciCd: {
      push: string;
      checks: string[];
      apkBuild: string;
      apkOutputs: string[];
      aabBuild: string;
      aabOutputs: string[];
    };
  };
  contact: {
    title: string;
    intro: string;
    formTitle: string;
    formIntro: string;
    directEmail: string;
    linkedinCta: string;
    responseTimeLabel: string;
    responseTimeValue: string;
    form: {
      labels: {
        name: string;
        email: string;
        subject: string;
        message: string;
      };
      placeholders: {
        name: string;
        email: string;
        subject: string;
        message: string;
      };
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageRequired: string;
        messageTooShort: string;
      };
      submit: string;
      submitted: string;
      emailSubjectPrefix: string;
      emailBodyLabels: {
        name: string;
        email: string;
        message: string;
      };
    };
  };
};
