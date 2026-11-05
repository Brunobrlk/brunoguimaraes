import { en } from "@/i18n/dictionaries/en";
import { ptBR } from "@/i18n/dictionaries/pt-BR";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { Locale } from "@/i18n/locales";

const dictionaries: Record<Locale, Dictionary> = {
  en,
  "pt-BR": ptBR,
};

export type { Dictionary } from "@/i18n/dictionaries/types";

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}
