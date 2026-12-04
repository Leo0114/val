/**
 * Dossier en PDF de Valeria Ayala, generado en build con pdf-lib.
 * Solo usa la capa pública de `@/data/profile` (nunca los JSON directamente).
 * Estética: programa de concierto impreso — papel vellum, doble filete de oro,
 * títulos en clarete, versalitas y rombos de imprenta.
 */
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import { activitiesBy, getProfile, type Activity } from "@/data/profile";
import type { Lang } from "@/i18n/ui";
import { quote, useTranslations } from "@/i18n/utils";

const hex = (value: string): RGB => {
  const n = Number.parseInt(value.replace("#", ""), 16);
  return rgb(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

const C = {
  paper: hex("#f6eedb"),
  ink: hex("#24170f"),
  inkSoft: hex("#5e4636"),
  claret: hex("#6b1a2c"),
  gilt: hex("#b08a3c"),
  giltSoft: hex("#d9c08a"),
};

const PAGE = { w: 595.28, h: 841.89 }; // A4
const M = { x: 64, top: 84, bottom: 78 };
const COL = PAGE.w - M.x * 2;

const copy = {
  es: {
    file: "Dossier",
    profile: "Semblanza",
    education: "Formación académica",
    positions: "Experiencia docente",
    talks: "Ponencias y publicaciones",
    outreach: "Divulgación",
    stages: "Escenarios y academias",
    pedagogy: "Formación pedagógica continua",
    courses: "Cursos complementarios",
    languages: "Idiomas",
    contact: "Contacto",
    reference: "Referencia",
    page: "Página",
  },
  en: {
    file: "Dossier",
    profile: "Profile",
    education: "Education",
    positions: "Teaching experience",
    talks: "Papers and publications",
    outreach: "Outreach",
    stages: "Stages and academies",
    pedagogy: "Ongoing pedagogical training",
    courses: "Further training",
    languages: "Languages",
    contact: "Contact",
    reference: "Reference",
    page: "Page",
  },
} as const;

interface Fonts {
  regular: PDFFont;
  italic: PDFFont;
  bold: PDFFont;
  boldItalic: PDFFont;
}

/** Sustituye lo que la codificación WinAnsi de las fuentes estándar no admite. */
function sanitize(text: string, font: PDFFont): string {
  const map: Record<string, string> = { " ": " ", " ": " ", "‑": "-" };
  let out = "";
  for (const ch of text) {
    const c = map[ch] ?? ch;
    try {
      font.encodeText(c);
      out += c;
    } catch {
      out += "?";
    }
  }
  return out;
}

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = sanitize(text, font).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

class Writer {
  doc: PDFDocument;
  fonts: Fonts;
  page!: PDFPage;
  y = 0;
  pageNo = 0;
  footer: string;

  constructor(doc: PDFDocument, fonts: Fonts, footer: string) {
    this.doc = doc;
    this.fonts = fonts;
    this.footer = footer;
    this.addPage();
  }

  addPage() {
    this.page = this.doc.addPage([PAGE.w, PAGE.h]);
    this.pageNo += 1;
    const p = this.page;
    p.drawRectangle({ x: 0, y: 0, width: PAGE.w, height: PAGE.h, color: C.paper });
    // Doble filete de oro
    p.drawRectangle({ x: 26, y: 26, width: PAGE.w - 52, height: PAGE.h - 52, borderColor: C.gilt, borderWidth: 1.2 });
    p.drawRectangle({ x: 32, y: 32, width: PAGE.w - 64, height: PAGE.h - 64, borderColor: C.giltSoft, borderWidth: 0.5 });
    // Rombos en las esquinas
    for (const [cx, cy] of [
      [29, 29],
      [PAGE.w - 29, 29],
      [29, PAGE.h - 29],
      [PAGE.w - 29, PAGE.h - 29],
    ]) {
      this.diamond(cx, cy, 4.5, C.gilt);
    }
    // Pie: pentagrama mínimo, "Fine" y número de página
    const fy = 50;
    for (let i = 0; i < 5; i++) {
      p.drawLine({
        start: { x: M.x, y: fy + i * 2.4 },
        end: { x: PAGE.w - M.x - 70, y: fy + i * 2.4 },
        thickness: 0.35,
        color: C.giltSoft,
      });
    }
    p.drawLine({ start: { x: PAGE.w - M.x - 70, y: fy }, end: { x: PAGE.w - M.x - 70, y: fy + 9.6 }, thickness: 0.5, color: C.gilt });
    p.drawText(sanitize(`${this.footer} · ${this.pageNo}`, this.fonts.italic), {
      x: PAGE.w - M.x - 62,
      y: fy + 1,
      size: 8.5,
      font: this.fonts.italic,
      color: C.inkSoft,
    });
    this.y = PAGE.h - M.top;
  }

  diamond(cx: number, cy: number, r: number, color: RGB, filled = true) {
    this.page.drawSvgPath(`M 0 ${-r} L ${r} 0 L 0 ${r} L ${-r} 0 Z`, {
      x: cx,
      y: cy,
      color: filled ? color : undefined,
      borderColor: filled ? undefined : color,
      borderWidth: filled ? undefined : 0.7,
    });
  }

  ensure(height: number) {
    if (this.y - height < M.bottom) this.addPage();
  }

  text(
    value: string,
    opts: { font?: PDFFont; size?: number; color?: RGB; x?: number; width?: number; leading?: number; after?: number } = {},
  ) {
    const font = opts.font ?? this.fonts.regular;
    const size = opts.size ?? 10.5;
    const x = opts.x ?? M.x;
    const width = opts.width ?? COL - (x - M.x);
    const leading = opts.leading ?? size * 1.38;
    for (const line of wrap(value, font, size, width)) {
      this.ensure(leading);
      this.page.drawText(line, { x, y: this.y - size, size, font, color: opts.color ?? C.ink });
      this.y -= leading;
    }
    this.y -= opts.after ?? 0;
  }

  /** Título de sección: versalitas en clarete con filete y rombo. */
  heading(label: string) {
    this.ensure(64);
    this.y -= 14;
    const font = this.fonts.bold;
    const size = 10;
    const caps = sanitize(label.toUpperCase(), font);
    let x = M.x;
    for (const ch of caps) {
      this.page.drawText(ch, { x, y: this.y - size, size, font, color: C.claret });
      x += font.widthOfTextAtSize(ch, size) + 1.6;
    }
    const lineY = this.y - size / 2 + 1;
    this.diamond(x + 10, lineY, 2.6, C.gilt, false);
    this.page.drawLine({ start: { x: x + 17, y: lineY }, end: { x: PAGE.w - M.x, y: lineY }, thickness: 0.6, color: C.gilt });
    this.y -= size + 12;
  }

  /** Entrada con fecha en cursiva a la izquierda. */
  entry(when: string, title: string, detail?: string) {
    const dateW = 86;
    const width = COL - dateW;
    const titleLines = wrap(title, this.fonts.regular, 10.5, width);
    const detailLines = detail ? wrap(detail, this.fonts.italic, 9.5, width) : [];
    const dateLines = wrap(when, this.fonts.italic, 10.5, dateW - 12);
    this.ensure(Math.max(titleLines.length * 14.5 + detailLines.length * 13, dateLines.length * 13) + 6);
    const top = this.y;
    dateLines.forEach((line, i) => {
      this.page.drawText(line, {
        x: M.x,
        y: top - 10.5 - i * 13,
        size: 10.5,
        font: this.fonts.italic,
        color: C.claret,
      });
    });
    this.text(title, { x: M.x + dateW, width, size: 10.5, leading: 14.5 });
    if (detail) this.text(detail, { x: M.x + dateW, width, font: this.fonts.italic, size: 9.5, color: C.inkSoft, leading: 13 });
    this.y = Math.min(this.y, top - dateLines.length * 13) - 7;
  }
}

export async function buildCvPdf(lang: Lang): Promise<Uint8Array> {
  const t = useTranslations(lang);
  const c = copy[lang];
  const profile = getProfile(lang);

  const doc = await PDFDocument.create();
  doc.setTitle(`${profile.fullName} — ${c.file}`);
  doc.setAuthor(profile.fullName);
  doc.setSubject(t.meta.description);
  doc.setKeywords(["piano", "pianista", "pianist", "musicología", "patrimonio musical"]);
  doc.setLanguage(lang === "es" ? "es-MX" : "en-US");
  doc.setCreator("valeriayala");

  const fonts: Fonts = {
    regular: await doc.embedFont(StandardFonts.TimesRoman),
    italic: await doc.embedFont(StandardFonts.TimesRomanItalic),
    bold: await doc.embedFont(StandardFonts.TimesRomanBold),
    boldItalic: await doc.embedFont(StandardFonts.TimesRomanBoldItalic),
  };

  const w = new Writer(doc, fonts, profile.shortName);

  // — Portada / encabezado —
  const first = profile.shortName.split(" ")[0];
  const nameSize = 44;
  const nameW = fonts.boldItalic.widthOfTextAtSize(first, nameSize);
  w.page.drawText(first, {
    x: (PAGE.w - nameW) / 2,
    y: w.y - nameSize + 6,
    size: nameSize,
    font: fonts.boldItalic,
    color: C.gilt,
  });
  w.y -= nameSize + 4;
  const surname = sanitize(profile.fullName.split(" ").slice(-2).join(" ").toUpperCase(), fonts.regular);
  const track = 3.2;
  const sw = fonts.regular.widthOfTextAtSize(surname, 15) + track * (surname.length - 1);
  let sx = (PAGE.w - sw) / 2;
  for (const ch of surname) {
    w.page.drawText(ch, { x: sx, y: w.y - 15, size: 15, font: fonts.regular, color: C.ink });
    sx += fonts.regular.widthOfTextAtSize(ch, 15) + track;
  }
  w.y -= 30;

  const roles = sanitize(t.hero.roles, fonts.italic);
  const rw = fonts.italic.widthOfTextAtSize(roles, 12);
  w.page.drawText(roles, { x: (PAGE.w - rw) / 2, y: w.y - 12, size: 12, font: fonts.italic, color: C.claret });
  w.y -= 24;

  // Ornamento central
  const cx = PAGE.w / 2;
  w.page.drawLine({ start: { x: cx - 110, y: w.y }, end: { x: cx - 12, y: w.y }, thickness: 0.6, color: C.gilt });
  w.page.drawLine({ start: { x: cx + 12, y: w.y }, end: { x: cx + 110, y: w.y }, thickness: 0.6, color: C.gilt });
  w.diamond(cx, w.y, 4, C.gilt);
  w.diamond(cx - 12, w.y, 1.8, C.gilt);
  w.diamond(cx + 12, w.y, 1.8, C.gilt);
  w.y -= 18;

  const meta = sanitize(`${profile.location}  ·  ${profile.email}`, fonts.regular);
  const mw = fonts.regular.widthOfTextAtSize(meta, 10);
  w.page.drawText(meta, { x: (PAGE.w - mw) / 2, y: w.y - 10, size: 10, font: fonts.regular, color: C.inkSoft });
  w.y -= 22;

  // — Semblanza —
  w.heading(c.profile);
  for (const p of t.about.paragraphs) w.text(p, { size: 10.5, leading: 15, after: 5 });

  // — Formación —
  w.heading(c.education);
  for (const e of profile.education) {
    const details = [
      `${e.institution} · ${e.location}`,
      e.honors,
      e.thesis && `${t.education.thesis}: ${quote(e.thesis, lang)}`,
      e.status,
    ]
      .filter(Boolean)
      .join(". ");
    w.entry(e.when, e.degree, details);
  }

  // — Docencia —
  w.heading(c.positions);
  for (const p of profile.positions) {
    w.entry(p.period, `${p.role} — ${p.institution}`, `${c.reference}: ${p.reference.name}, ${p.reference.position}`);
  }

  const list = (title: string, items: Activity[]) => {
    if (!items.length) return;
    w.heading(title);
    for (const a of items) {
      w.entry(String(a.year), a.description, [a.type, a.modality, a.location].filter(Boolean).join(" · "));
    }
  };

  list(c.talks, activitiesBy(profile, "research"));
  list(c.outreach, activitiesBy(profile, "outreach"));
  list(c.stages, activitiesBy(profile, "stage"));
  list(c.pedagogy, activitiesBy(profile, "pedagogy"));
  list(c.courses, activitiesBy(profile, "course"));

  // — Idiomas —
  w.heading(c.languages);
  for (const l of profile.languages) {
    w.text(`${l.language} — ${l.level}${l.detail ? ` (${l.detail})` : ""}`, { size: 10.5, leading: 15 });
  }

  // — Contacto —
  w.heading(c.contact);
  w.text(profile.email, { font: fonts.italic, size: 11.5, color: C.claret, leading: 16 });
  w.text(profile.location, { size: 10.5, color: C.inkSoft });

  return doc.save();
}

