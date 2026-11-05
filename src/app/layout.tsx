import type { Metadata } from "next";
import type { ReactNode } from "react";

import { defaultLocale, isValidLocale } from "@/i18n/locales";
import { siteUrl } from "@/data/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang?: string }>;
}) {
  const resolvedParams = await params;
  const htmlLang = resolvedParams.lang && isValidLocale(resolvedParams.lang)
    ? resolvedParams.lang
    : defaultLocale;

  return (
    <html lang={htmlLang}>
      <body className="bg-background text-on-background min-h-screen flex selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
