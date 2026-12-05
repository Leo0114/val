import { getProfile } from "@/data/profile";
import type { Lang } from "@/i18n/ui";

/**
 * Datos del titular para el Aviso legal (LSSI-CE, art. 10) y la Política de privacidad (RGPD, art. 13).
 *
 * Hoy el sitio es un portafolio informativo y académico: no vende ni contrata servicios,
 * así que solo se publican nombre, correo y ciudad.
 *
 * El día que se use para una actividad económica (p. ej. clases de piano como autónoma):
 *   1. Rellenar `taxId` y `address` (sirve un domicilio profesional; no hace falta el particular).
 *   2. Poner `economicActivity: true`.
 *   3. Actualizar `lastUpdated`.
 * Las páginas legales muestran esas filas automáticamente; no hay que tocar ningún componente.
 *
 * Estos campos son públicos POR DISEÑO cuando se rellenan. No guardar aquí nada que no deba publicarse.
 */
export const legalConfig = {
  /** NIF / NIE del titular. Vacío = no se muestra. */
  taxId: "",
  /** Domicilio a efectos de notificaciones. Vacío = no se muestra. */
  address: "",
  /** Si el sitio pasa a ofrecer servicios a cambio de remuneración. */
  economicActivity: false,
  /** Fecha de la última revisión de los textos legales (AAAA-MM-DD). */
  lastUpdated: "2026-12-04",
} as const;

/** Rutas de las páginas legales en cada idioma (slugs propios de cada lengua). */
export const legalPaths = {
  privacy: { es: "/privacidad/", en: "/en/privacy/" },
  notice: { es: "/aviso-legal/", en: "/en/legal-notice/" },
} as const satisfies Record<string, Record<Lang, string>>;

export type LegalPage = keyof typeof legalPaths;

/** Encargados del tratamiento: proveedores que tocan datos personales para que el sitio funcione. */
export const processors = [
  { name: "Netlify, Inc.", url: "https://www.netlify.com/privacy/", country: "EE. UU.", countryEn: "USA", role: "hosting" },
  { name: "Resend (Plus Five Five, Inc.)", url: "https://resend.com/legal/privacy-policy", country: "EE. UU.", countryEn: "USA", role: "email" },
] as const;

export function getLegalHolder(lang: Lang) {
  const profile = getProfile(lang);
  return {
    name: profile.fullName,
    email: profile.email,
    city: lang === "es" ? "Oviedo (Asturias), España" : "Oviedo (Asturias), Spain",
    taxId: legalConfig.taxId || undefined,
    address: legalConfig.address || undefined,
    economicActivity: legalConfig.economicActivity,
    lastUpdated: new Date(`${legalConfig.lastUpdated}T00:00:00Z`),
  };
}

export type LegalHolder = ReturnType<typeof getLegalHolder>;
