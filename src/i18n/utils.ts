import { defaultLang, languages, ui, type Lang } from "./ui";

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Idioma activo: el de Astro.currentLocale o, si no, el idioma por defecto. */
export function resolveLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

export function useTranslations(lang: Lang) {
  return ui[lang];
}

/**
 * Construye una ruta localizada. El español no lleva prefijo
 * (prefixDefaultLocale: false); el inglés vive bajo /en.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === "/" ? `/${lang}/` : `/${lang}${clean}`;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(languages[lang].hreflang, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function readingMinutes(text = ""): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Comillas tipográficas según el idioma: «…» en español, “…” en inglés. */
export function quote(text: string, lang: Lang): string {
  return lang === "es" ? `«${text}»` : `“${text}”`;
}

/** Ruta pública del dossier en PDF de cada idioma. */
export function dossierPath(lang: Lang): string {
  return lang === "es" ? "/valeria-ayala-dossier.pdf" : "/en/valeria-ayala-dossier-en.pdf";
}
