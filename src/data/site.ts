import type { AppPath } from "@/i18n/locales";

export type NavItemKey =
  | "home"
  | "profile"
  | "experience"
  | "projects"
  | "contact";

export type NavItem = {
  key: NavItemKey;
  href: AppPath;
  icon: string;
};

export type SkillCategory = {
  id: string;
  tags: string[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  icon: string;
  companyColor: string;
  dotClass: string;
  isFirst: boolean;
};

export type ProjectLinkKey = "playStore" | "appGallery" | "amazon" | "github";

export type Project = {
  id: string;
  name: string;
  tags: string[];
  screenshots: [string, string];
  icon: string;
  iconBg: string;
  links: Partial<Record<ProjectLinkKey, string>>;
};

export const siteTitle = "Bruno de Sousa Guimarães";
export const siteUrl = "https://brunoguimaraes-nextjs.vercel.app";
export const resumePath = "/resources/cv/BrunoGuimaraes-Resume-Dev.pdf";

export const navItems: NavItem[] = [
  { key: "home", href: "/", icon: "home" },
  { key: "profile", href: "/profile", icon: "account_circle" },
  { key: "experience", href: "/experience", icon: "work" },
  { key: "projects", href: "/projects", icon: "code" },
  { key: "contact", href: "/contact", icon: "alternate_email" },
];

export const coreSkills: SkillCategory[] = [
  {
    id: "architecture",
    tags: [
      "Kotlin",
      "Java",
      "MVVM",
      "Clean Architecture",
      "Repository Pattern",
      "Dependency Injection (Hilt)",
      "Lifecycle Components",
      "App Components",
      "Coroutines",
      "Flow",
    ],
  },
  {
    id: "ui",
    tags: [
      "XML / View System (Classic Views)",
      "ViewBinding",
      "Material Design 2 & 3",
      "Jetpack Navigation",
    ],
  },
  {
    id: "data",
    tags: [
      "Room",
      "DataStore",
      "SQLite",
      "Retrofit",
      "REST APIs",
      "JSON (Gson/Moshi)",
      "Paging",
      "WorkManager",
    ],
  },
];

export const qualitySkills: SkillCategory[] = [
  {
    id: "testing",
    tags: ["JUnit", "Espresso", "Unit Testing", "UI Testing"],
  },
  {
    id: "performance",
    tags: ["App Startup Optimization", "Memory Optimization", "ANR Handling", "Profiling Tools"],
  },
];

export const ecosystem: SkillCategory[] = [
  {
    id: "cloud",
    tags: [
      "Analytics",
      "Crashlytics",
      "Firestore",
      "Authentication",
      "Cloud Messaging (FCM)",
      "Remote Config",
      "Performance Monitoring",
      "AdMob",
    ],
  },
  {
    id: "devops",
    tags: ["Git", "GitHub Actions", "Jenkins", "Bitrise", "Docker", "Linux & Bash"],
  },
  {
    id: "distribution",
    tags: [
      "Google Play Store",
      "Amazon Appstore",
      "Huawei AppGallery",
      "APKPure",
      "Aptoide",
      "Uptodown",
    ],
  },
  {
    id: "supporting",
    tags: ["REST & JSON", "SQL / SQLite", "Gradle & Groovy", "Python & Flask", "Dart & Flutter", "C", "Scrum"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "maxima-tech",
    company: "Máxima Tech",
    icon: "business",
    companyColor: "text-primary",
    dotClass: "bg-primary",
    isFirst: true,
  },
  {
    id: "dantas-junior",
    company: "Dantas Junior",
    icon: "business",
    companyColor: "text-secondary",
    dotClass: "bg-surface-variant group-hover:bg-secondary",
    isFirst: false,
  },
  {
    id: "flutter-internship",
    company: "Internship",
    icon: "school",
    companyColor: "text-tertiary",
    dotClass: "bg-surface-variant group-hover:bg-tertiary",
    isFirst: false,
  },
  {
    id: "robotics",
    company: "Extracurricular",
    icon: "extension",
    companyColor: "text-outline",
    dotClass: "bg-surface-variant group-hover:bg-outline",
    isFirst: false,
  },
  {
    id: "teaching",
    company: "Data Structures",
    icon: "account_tree",
    companyColor: "text-outline",
    dotClass: "bg-surface-variant group-hover:bg-outline",
    isFirst: false,
  },
];

export const projects: Project[] = [
  {
    id: "scoreboard-lite",
    name: "Scoreboard Lite",
    tags: [
      "Kotlin",
      "MVVM",
      "Material3",
      "Data Binding",
      "Live Data",
      "Datastore",
      "Coroutines",
      "DaggerHilt",
      "Firebase",
    ],
    screenshots: [
      "/resources/screenshots/scoreboard-1.png",
      "/resources/screenshots/scoreboard-2.png",
    ],
    icon: "/resources/logos/scoreboard-logo.png",
    iconBg: "bg-primary-container/20",
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.bgbrlk.scoreboardbrlk",
      appGallery: "https://appgallery.huawei.com/app/C113408865",
      amazon: "https://www.amazon.com/gp/product/B0DVB4YTCN",
      github: "https://github.com/Brunobrlk/scoreboard-lite",
    },
  },
  {
    id: "nba-app",
    name: "NbaApp",
    tags: [
      "Kotlin",
      "MVVM",
      "Material3",
      "Live Data",
      "Coroutines",
      "DaggerHilt",
      "Navigation UI",
      "App Startup",
      "WorkManager",
      "Retrofit",
      "Room",
      "Paging",
    ],
    screenshots: [
      "/resources/screenshots/nba-app-1.png",
      "/resources/screenshots/nba-app-2.png",
    ],
    icon: "/resources/logos/nba-logo.png",
    iconBg: "bg-tertiary-container/20",
    links: {
      github: "https://github.com/Brunobrlk/nba-app",
    },
  },
];

export const storeIcons: Record<Exclude<ProjectLinkKey, "github">, string> = {
  playStore: "/resources/stores/google-play.png",
  appGallery: "/resources/stores/huawei-appgallery.png",
  amazon: "/resources/stores/amazon-appstore.png",
};
