import es from "@/constants/es.json";
import en from "@/constants/en.json";
import type { Lang } from "@/i18n/ui";

/**
 * Capa pública del CV.
 *
 * Los JSON de /constants son la fuente del CV. Este módulo es el ÚNICO
 * punto que los lee y expone solo lo que puede publicarse. No agregues datos
 * privados (documentos de identidad, domicilio, teléfonos) a esos JSON. Ningún componente
 * debe importar los JSON directamente, y nunca deben llegar a una isla de React.
 */

type RawProfile = typeof es;
type RawActivity = RawProfile["academic_and_musical_activities"][number] & { modality?: string; location?: string };

export type ActivityCategory = "research" | "outreach" | "pedagogy" | "course" | "stage";

export interface Activity {
  type: string;
  description: string;
  year: number;
  location?: string;
  modality?: string;
  category: ActivityCategory;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  when: string;
  honors?: string;
  thesis?: string;
  status?: string;
}

export interface Position {
  role: string;
  institution: string;
  period: string;
  reference: { name: string; position: string };
}

export interface PublicProfile {
  fullName: string;
  shortName: string;
  title: string;
  nationality: string;
  location: string;
  email: string;
  education: Education[];
  positions: Position[];
  activities: Activity[];
  languages: { language: string; level: string; detail?: string }[];
}

const raw: Record<Lang, RawProfile> = { es, en: en as unknown as RawProfile };

// Clasificación por el "type" de cada actividad, en ambos idiomas.
const categoryByType: Record<string, ActivityCategory> = {
  ponencia: "research",
  presentation: "research",
  "publicación": "research",
  publication: "research",
  conversatorio: "outreach",
  "panel discussion": "outreach",
  "entrevista / divulgación": "outreach",
  "interview / outreach": "outreach",
  conferencia: "pedagogy",
  conference: "pedagogy",
  seminario: "pedagogy",
  seminar: "pedagogy",
  taller: "pedagogy",
  workshop: "pedagogy",
  "intervención musical": "pedagogy",
  "musical intervention": "pedagogy",
  curso: "course",
  course: "course",
};

function categorize(type: string): ActivityCategory {
  return categoryByType[type.trim().toLowerCase()] ?? "stage";
}

function toPublic(data: RawProfile): PublicProfile {
  const [first, ...rest] = data.personal_info.full_name.split(" ");
  // "Audrey Valeria Ayala Huertas" → "Valeria Ayala"
  const shortName = rest.length >= 3 ? `${rest[0]} ${rest[1]}` : data.personal_info.full_name || first;

  return {
    fullName: data.personal_info.full_name,
    shortName,
    title: data.personal_info.title,
    nationality: data.personal_info.nationality,
    location: data.personal_info.current_location,
    email: data.contact.email,
    education: data.education.map((item) => {
      const e = item as typeof item & {
        period?: string;
        year?: number;
        graduation_date?: string;
        honors?: string;
        thesis?: string;
        status?: string;
      };
      return {
        degree: e.degree,
        institution: e.institution,
        location: e.location,
        when: range(e.period ?? e.graduation_date ?? String(e.year ?? "")),
        honors: e.honors,
        thesis: e.thesis,
        status: e.status,
      };
    }),
    positions: data.work_experience.map(({ role, institution, period, reference }) => ({
      role,
      institution,
      period: range(period),
      reference: { name: reference.name, position: reference.position },
    })),
    activities: (data.academic_and_musical_activities as RawActivity[]).map((a) => ({
      type: a.type,
      description: a.description,
      year: a.year,
      location: a.location,
      modality: a.modality,
      category: categorize(a.type),
    })),
    languages: data.languages.map((l) => {
      const item = l as typeof l & { oral_level?: string; written_level?: string };
      return {
        language: item.language,
        level: item.level,
        detail:
          item.oral_level && item.written_level ? `${item.oral_level} / ${item.written_level}` : undefined,
      };
    }),
  };
}

/** "2022 - presente" → "2022 – presente" */
const range = (text: string) => text.replace(/\s*-\s*/g, "–").replace(/(\d)–([^\d])/g, "$1 – $2");

const cache = new Map<Lang, PublicProfile>();

export function getProfile(lang: Lang): PublicProfile {
  let profile = cache.get(lang);
  if (!profile) {
    profile = toPublic(raw[lang]);
    cache.set(lang, profile);
  }
  return profile;
}

export function activitiesBy(profile: PublicProfile, ...categories: ActivityCategory[]): Activity[] {
  return profile.activities
    .filter((a) => categories.includes(a.category))
    .sort((a, b) => b.year - a.year);
}

/** "Retórica e Imagen" → Retórica e Imagen (para extraer títulos citados). */
export function quotedTitle(text: string): string | undefined {
  return text.match(/['"“‘]([^'"”’]+)['"”’]/)?.[1];
}
