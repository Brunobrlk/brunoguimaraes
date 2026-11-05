import type { Dictionary } from "@/i18n/dictionaries/types";

export const en: Dictionary = {
  locale: "en",
  metadata: {
    siteTitle: "Bruno de Sousa Guimarães | Android Developer",
    siteDescription:
      "Bruno de Sousa Guimarães is an Android Developer focused on high-performance, resilient, and polished mobile experiences.",
    role: "Android Developer",
    pages: {
      home: {
        title: "Bruno de Sousa Guimarães | Android Developer",
        description:
          "Portfolio and resume of Bruno de Sousa Guimarães, an Android Developer building resilient, high-performance mobile products.",
      },
      profile: {
        title: "Profile | Bruno de Sousa Guimarães",
        description:
          "Professional profile, engineering skills, tools, and delivery workflow of Bruno de Sousa Guimarães.",
      },
      experience: {
        title: "Experience | Bruno de Sousa Guimarães",
        description:
          "Professional experience, internships, academic support work, and technical growth timeline of Bruno de Sousa Guimarães.",
      },
      projects: {
        title: "Projects | Bruno de Sousa Guimarães",
        description:
          "Selected Android projects by Bruno de Sousa Guimarães, including product screenshots, stack details, and store links.",
      },
      contact: {
        title: "Contact | Bruno de Sousa Guimarães",
        description:
          "Get in touch with Bruno de Sousa Guimarães for Android, mobile, and software engineering opportunities.",
      },
    },
  },
  sidebar: {
    shortName: "Bruno de Sousa",
    role: "Software Engineer",
    navAriaLabel: "Primary",
  },
  nav: {
    home: "Home",
    profile: "Profile",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  languageSwitcher: {
    label: "Language",
    localeNames: {
      en: "English",
      "pt-BR": "Português",
    },
  },
  home: {
    badge: "Professional Android Developer",
    title: "Precision engineering for modern Android experiences.",
    intro:
      "I build high-performance, resilient, and beautifully fluid applications. Bridging the gap between complex system architecture and seamless user interaction to deliver robust mobile solutions.",
    ctaViewWork: "View Work",
    ctaDownloadCv: "Download CV",
    stats: [
      { value: "3+", label: "Years Experience" },
      { value: "9+", label: "Years Coding" },
      { value: "12", label: "Apps Shipped" },
      { value: "Kotlin", label: "Primary Stack" },
    ],
  },
  projects: {
    title: "Featured Projects",
    intro:
      "A selection of native Android applications built with modern architecture and standard libraries.",
    screenshotAlt: "screenshot",
    iconAlt: "icon",
    viewSource: "View Source",
    items: {
      "scoreboard-lite": {
        description:
          "A lightweight and reliable scoreboard app for tracking multiple sports and game formats with a straightforward interface.",
      },
      "nba-app": {
        description:
          "A basketball stats and live scoring app designed with robust offline support, scalable architecture, and polished navigation.",
      },
    },
  },
  experience: {
    title: "Professional Journey",
    intro:
      "A chronological record of my professional experience, projects, and academic contributions in software engineering.",
    items: {
      "maxima-tech": {
        title: "Mid-level Android Developer",
        company: "Máxima Tech",
        duration: "1 year 2 months",
        description:
          "Led feature delivery and architectural improvements in enterprise Android products. Also supported junior engineers and streamlined CI/CD pipelines to shorten release cycles.",
      },
      "dantas-junior": {
        title: "Android Developer",
        company: "Dantas Junior",
        duration: "6 months",
        description:
          "Built native Android applications with a strong focus on clean architecture, maintainability, and responsive user interfaces aligned with design requirements.",
      },
      "flutter-internship": {
        title: "Flutter Developer",
        company: "Internship",
        duration: "3 months",
        description:
          "Worked on cross-platform delivery using Flutter and Dart, helping with legacy migration tasks and new interactive UI components.",
      },
      robotics: {
        title: "Robotics (Lego)",
        company: "Extracurricular",
        duration: "6 months",
        description:
          "Participated in competitive robotics with Lego Mindstorms, strengthening logical reasoning, teamwork, and early programming fundamentals.",
      },
      teaching: {
        title: "Teaching Assistant",
        company: "Data Structures",
        duration: "5 months",
        description:
          "Supported Data Structures classes through study sessions, assignment review, and guidance on more advanced algorithmic concepts.",
      },
    },
  },
  profile: {
    title: "Bruno de Sousa Guimarães",
    role: "Professional Android Developer",
    location: "Bahia, Brazil",
    age: "24 Years Old",
    aboutTitle: "About",
    aboutBody:
      "Android Developer with hands-on experience in Kotlin, Java, XML, Material Design, SQL, Gradle, Firebase, GCP, and REST APIs. I build reliable, maintainable, and user-focused mobile applications using clean architecture and industry best practices. I also bring additional experience with Flutter, backend technologies, Linux, DevOps, and automation.",
    languagesTitle: "Languages",
    spokenLanguages: [
      { name: "Portuguese", level: "Native", levelClass: "bg-primary-container text-on-primary-container" },
      { name: "English", level: "B2-C1", levelClass: "bg-secondary-container text-on-secondary-container" },
    ],
    coreSkillsTitle: "Core Engineering Skills",
    coreSkillsRoot: "Android Development",
    qualityRoot: "Quality",
    skillCategories: {
      architecture: "Core & Architecture",
      ui: "UI & User Experience",
      data: "Data & Networking",
      testing: "Testing",
      performance: "Performance",
    },
    supportingEcosystemTitle: "Supporting Ecosystem",
    ecosystemCategories: {
      cloud: "Firebase & Cloud",
      devops: "DevOps & CI/CD",
      distribution: "Distribution",
      supporting: "Supporting Technologies",
    },
    ciCdTitle: "CI/CD Flow",
    ciCd: {
      push: "Push",
      checks: ["Lint", "Unit Testing", "Instrumented Testing"],
      apkBuild: "Build APK",
      apkOutputs: ["Deploy Amazon Appstore"],
      aabBuild: "Build AAB",
      aabOutputs: ["Deploy Play Store", "Deploy Huawei AppGallery"],
    },
  },
  contact: {
    title: "Let's build something together.",
    intro:
      "Feel free to reach out if you're looking for a developer, have a question, or just want to connect.",
    formTitle: "Send a Message",
    formIntro: "I'll try my best to get back to you as soon as possible.",
    directEmail: "Direct Email",
    linkedinCta: "Connect",
    responseTimeLabel: "Response Time",
    responseTimeValue: "Usually within 24 hours",
    form: {
      labels: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
      },
      placeholders: {
        name: "John Doe",
        email: "john@example.com",
        subject: "How can I help you?",
        message: "Your message here...",
      },
      errors: {
        nameRequired: "Name is required.",
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Subject is required.",
        messageRequired: "Message is required.",
        messageTooShort: "Message is too short.",
      },
      submit: "Send Message",
      submitted: "Sent Successfully!",
      emailSubjectPrefix: "Website contact",
      emailBodyLabels: {
        name: "Name",
        email: "Email",
        message: "Message",
      },
    },
  },
};
