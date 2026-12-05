export const languages = {
  es: { code: "es", name: "Español", short: "ES", hreflang: "es-MX", ogLocale: "es_MX" },
  en: { code: "en", name: "English", short: "EN", hreflang: "en-US", ogLocale: "en_US" },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

/** Secciones del inicio, en el orden de un programa de concierto. */
export const sectionIds = [
  "semblanza",
  "formacion",
  "docencia",
  "investigacion",
  "escenarios",
  "bernstein",
  "contacto",
] as const;
export type SectionId = (typeof sectionIds)[number];

interface Movement {
  numeral: string;
  movement: string;
  title: string;
  tempo: string;
}

interface Dictionary {
  meta: { title: string; description: string; blogTitle: string; blogDescription: string };
  a11y: { skip: string; openMenu: string; closeMenu: string; language: string; mainNav: string };
  nav: { home: string; blog: string; contact: string; dossier: string };
  dossier: { download: string; note: string };
  recital: {
    title: string;
    text: string;
    play: string;
    groupLabel: string;
    noteNames: string[];
    sharp: string;
  };
  paintings: Record<"friedrich" | "lancret" | "menzel", { title: string; artist: string; year: string; alt: string }>;
  programme: { title: string; venue: string } & Record<SectionId, Movement>;
  hero: {
    roles: string;
    lede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    portraitAlt: string;
    plate: string;
  };
  about: {
    paragraphs: string[];
    voices: { title: string; text: string }[];
    facts: { label: string; value: string }[];
    languagesLabel: string;
  };
  education: { complementary: string; honors: string; thesis: string; status: string };
  teaching: { intro: string; reference: string; training: string };
  research: {
    intro: string;
    thesisLabel: string;
    thesisNote: string;
    talks: string;
    outreach: string;
    notebook: string;
    notebookCta: string;
  };
  stages: { intro: string; list: string };
  bernstein: { quote: string; cite: string; paragraphs: string[] };
  contact: {
    intro: string;
    direct: string;
    location: string;
    form: {
      name: string;
      email: string;
      reason: string;
      reasons: string[];
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      errors: { name: string; email: string; message: string };
    };
  };
  blog: {
    heading: string;
    intro: string;
    empty: string;
    readMore: string;
    back: string;
    by: string;
    published: string;
    updated: string;
    minutes: string;
    categories: { article: string; research: string };
    allPosts: string;
  };
  footer: { tagline: string; fine: string; rights: string; privacy: string; notice: string };
  notFound: { title: string; text: string; cta: string };
}

export const ui: Record<Lang, Dictionary> = {
  es: {
    meta: {
      title: "Valeria Ayala — Pianista, pedagoga e investigadora musical",
      description:
        "Portafolio de Audrey Valeria Ayala Huertas: pianista y maestra de piano mexicana, Licenciada en Música con mención honorífica e investigadora en patrimonio musical en la Universidad de Oviedo.",
      blogTitle: "Cuaderno — Valeria Ayala",
      blogDescription: "Artículos, notas de investigación y ensayos sobre música, piano y patrimonio musical.",
    },
    a11y: {
      skip: "Saltar al contenido",
      openMenu: "Abrir programa",
      closeMenu: "Cerrar programa",
      language: "Idioma",
      mainNav: "Navegación principal",
    },
    nav: { home: "Inicio", blog: "Cuaderno", contact: "Escribirle", dossier: "Dossier PDF" },
    dossier: {
      download: "Descargar dossier",
      note: "PDF · trayectoria completa",
    },
    recital: {
      title: "Toque una tecla",
      text: "Este es su instrumento. Arrastre sobre las teclas para un glissando, o deje que suene «Maria», de West Side Story de Leonard Bernstein.",
      play: "Escuchar «Maria»",
      groupLabel: "Teclado de piano de dos octavas",
      noteNames: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"],
      sharp: "sostenido",
    },
    paintings: {
      friedrich: {
        title: "El caminante sobre el mar de nubes",
        artist: "Caspar David Friedrich",
        year: "c. 1818",
        alt: "Un caminante de espaldas sobre una roca contempla un mar de niebla entre montañas.",
      },
      lancret: {
        title: "La Camargo bailando",
        artist: "Nicolas Lancret",
        year: "c. 1730",
        alt: "Una bailarina con vestido bermellón danza en un claro del bosque mientras un grupo de músicos toca.",
      },
      menzel: {
        title: "Concierto de flauta en Sanssouci",
        artist: "Adolph Menzel",
        year: "1850–1852",
        alt: "Concierto de cámara en un salón iluminado por velas y un candelabro de cristal.",
      },
    },
    programme: {
      title: "Programa",
      venue: "Oviedo · Temporada 2026–2027",
      semblanza: { numeral: "I", movement: "Preludio", title: "Semblanza", tempo: "Andante con moto" },
      formacion: { numeral: "II", movement: "Estudios", title: "Formación", tempo: "Moderato" },
      docencia: { numeral: "III", movement: "Lecciones", title: "Docencia", tempo: "Cantabile" },
      investigacion: { numeral: "IV", movement: "Tratado", title: "Investigación", tempo: "Maestoso" },
      escenarios: { numeral: "V", movement: "Escenarios", title: "Trayectoria", tempo: "Con brio" },
      bernstein: { numeral: "VI", movement: "Intermezzo", title: "Leonard Bernstein", tempo: "Espressivo" },
      contacto: { numeral: "", movement: "Finale", title: "Contacto", tempo: "Allegro vivace" },
    },
    hero: {
      roles: "Pianista · Pedagoga · Investigadora musical",
      lede:
        "Licenciada en Música con mención honorífica por la Universidad de Colima, maestra de piano desde 2022 y estudiante del Máster Universitario en Patrimonio Musical de la Universidad de Oviedo.",
      ctaPrimary: "Escribirle",
      ctaSecondary: "Leer su investigación",
      portraitAlt: "Retrato de Valeria Ayala",
      plate: "Valeria Ayala, pianista",
    },
    about: {
      paragraphs: [
        "Valeria Ayala es pianista y maestra de piano mexicana. Se formó en el Instituto Universitario de Bellas Artes de la Universidad de Colima, donde obtuvo la Licenciatura en Música con mención honorífica con una tesis sobre el descriptivismo en las Piezas líricas para piano de Edvard Grieg.",
        "Desde 2022 enseña piano en Colima y ha llevado su trabajo a coloquios, simposios, conversatorios y medios de divulgación.",
      ],
      voices: [
        {
          title: "Intérprete",
          text: "Formada en academias y festivales de México e Italia: Cremona, Schlern, Tequila y Colima.",
        },
        {
          title: "Pedagoga",
          text: "Maestra de piano en el Centro de Educación Musical Scarlatti y en Petrof Academy, con formación continua en pedagogía pianística.",
        },
        {
          title: "Investigadora",
          text: "Su trabajo explora la retórica, la imagen y el descriptivismo en la música para piano, con el patrimonio musical como horizonte.",
        },
      ],
      facts: [
        { label: "Residencia", value: "Oviedo, España" },
        { label: "Nacionalidad", value: "Mexicana" },
      ],
      languagesLabel: "Idiomas",
    },
    education: {
      complementary: "Formación complementaria",
      honors: "Distinción",
      thesis: "Tesis",
      status: "Estado",
    },
    teaching: {
      intro:
        "Enseñar es la forma más exigente de comprender. Desde 2022 acompaña a sus alumnos con una pedagogía que une técnica, escucha y sentido musical.",
      reference: "Referencia",
      training: "Pedagogía en formación continua",
    },
    research: {
      intro:
        "Su investigación se pregunta cómo la música para piano describe, narra y persuade: de la retórica musical a la imagen sonora del repertorio romántico.",
      thesisLabel: "Tesis de licenciatura · 2024",
      thesisNote: "Mención honorífica · Universidad de Colima",
      talks: "Ponencias y publicaciones",
      outreach: "Divulgación",
      notebook: "Del cuaderno",
      notebookCta: "Ver todo el cuaderno",
    },
    stages: {
      intro:
        "Academias, festivales y conciertos que han formado su voz como intérprete, de Colima a los Alpes italianos.",
      list: "Cronología de escenarios",
    },
    bernstein: {
      quote:
        "Esta será nuestra respuesta a la violencia: hacer música con más intensidad, más belleza y más devoción que nunca.",
      cite: "Leonard Bernstein, 1963",
      paragraphs: [
        "Leonard Bernstein (1918–1990) es una de sus grandes referencias: director, compositor, pianista y maestro que con los Young People’s Concerts llevó la música a millones de hogares, y que en sus Conferencias Norton de Harvard (1973) se preguntó por la gramática de la música.",
        "Interpretar, enseñar y pensar la música en una sola vida: el mismo triángulo que guía el trabajo de Valeria.",
      ],
    },
    contact: {
      intro:
        "Clases de piano, colaboraciones de investigación, ponencias, divulgación o programas académicos: escríbale directamente.",
      direct: "Correo directo",
      location: "Oviedo, España",
      form: {
        name: "Nombre",
        email: "Correo electrónico",
        reason: "Motivo",
        reasons: [
          "Clases de piano",
          "Investigación o colaboración académica",
          "Ponencias y divulgación",
          "Otro",
        ],
        message: "Mensaje",
        submit: "Enviar mensaje",
        sending: "Enviando…",
        success: "Gracias. Su mensaje llegó; Valeria le responderá por correo.",
        error: "No se pudo enviar el mensaje. Inténtelo de nuevo o escriba directamente al correo.",
        errors: {
          name: "Escriba su nombre.",
          email: "Escriba un correo válido, por ejemplo nombre@dominio.com.",
          message: "El mensaje necesita al menos 10 caracteres.",
        },
      },
    },
    blog: {
      heading: "Cuaderno",
      intro: "Artículos, notas de investigación y ensayos sobre piano, retórica musical y patrimonio.",
      empty: "Pronto habrá nuevas entradas en el cuaderno.",
      readMore: "Leer",
      back: "Volver al cuaderno",
      by: "Por",
      published: "Publicado",
      updated: "Actualizado",
      minutes: "min de lectura",
      categories: { article: "Artículo", research: "Investigación" },
      allPosts: "Todas las entradas",
    },
    footer: {
      tagline: "Pianista, pedagoga e investigadora musical",
      fine: "Fine",
      rights: "Todos los derechos reservados.",
      privacy: "Política de privacidad",
      notice: "Aviso legal",
    },
    notFound: {
      title: "Compás de silencio",
      text: "Esta página no está en el programa.",
      cta: "Volver al inicio",
    },
  },

  en: {
    meta: {
      title: "Valeria Ayala — Pianist, piano teacher and music researcher",
      description:
        "Portfolio of Audrey Valeria Ayala Huertas: Mexican pianist and piano teacher, Bachelor of Music with honorable mention, and Musical Heritage researcher at the University of Oviedo.",
      blogTitle: "Notebook — Valeria Ayala",
      blogDescription: "Articles, research notes and essays on music, the piano and musical heritage.",
    },
    a11y: {
      skip: "Skip to content",
      openMenu: "Open programme",
      closeMenu: "Close programme",
      language: "Language",
      mainNav: "Main navigation",
    },
    nav: { home: "Home", blog: "Notebook", contact: "Get in touch", dossier: "PDF dossier" },
    dossier: {
      download: "Download dossier",
      note: "PDF · full career record",
    },
    recital: {
      title: "Play a key",
      text: "This is her instrument. Drag across the keys for a glissando, or let “Maria” from Leonard Bernstein’s West Side Story play.",
      play: "Listen to “Maria”",
      groupLabel: "Two-octave piano keyboard",
      noteNames: ["C", "D", "E", "F", "G", "A", "B"],
      sharp: "sharp",
    },
    paintings: {
      friedrich: {
        title: "Wanderer above the Sea of Fog",
        artist: "Caspar David Friedrich",
        year: "c. 1818",
        alt: "A wanderer seen from behind stands on a rock above a sea of fog between mountains.",
      },
      lancret: {
        title: "La Camargo Dancing",
        artist: "Nicolas Lancret",
        year: "c. 1730",
        alt: "A dancer in a vermilion dress dances in a woodland clearing while a group of musicians plays.",
      },
      menzel: {
        title: "Flute Concert at Sanssouci",
        artist: "Adolph Menzel",
        year: "1850–1852",
        alt: "A chamber concert in a salon lit by candles and a crystal chandelier.",
      },
    },
    programme: {
      title: "Programme",
      venue: "Oviedo · 2026–2027 Season",
      semblanza: { numeral: "I", movement: "Prelude", title: "Profile", tempo: "Andante con moto" },
      formacion: { numeral: "II", movement: "Études", title: "Education", tempo: "Moderato" },
      docencia: { numeral: "III", movement: "Lessons", title: "Teaching", tempo: "Cantabile" },
      investigacion: { numeral: "IV", movement: "Treatise", title: "Research", tempo: "Maestoso" },
      escenarios: { numeral: "V", movement: "Stages", title: "Performance", tempo: "Con brio" },
      bernstein: { numeral: "VI", movement: "Intermezzo", title: "Leonard Bernstein", tempo: "Espressivo" },
      contacto: { numeral: "", movement: "Finale", title: "Contact", tempo: "Allegro vivace" },
    },
    hero: {
      roles: "Pianist · Piano teacher · Music researcher",
      lede:
        "Bachelor of Music with honorable mention from the University of Colima, piano teacher since 2022, and student of the Master’s Degree in Musical Heritage at the University of Oviedo.",
      ctaPrimary: "Get in touch",
      ctaSecondary: "Read her research",
      portraitAlt: "Portrait of Valeria Ayala",
      plate: "Valeria Ayala, pianist",
    },
    about: {
      paragraphs: [
        "Valeria Ayala is a Mexican pianist and piano teacher. She trained at the University Institute of Fine Arts of the University of Colima, where she earned her Bachelor of Music with honorable mention for a thesis on descriptivism in Edvard Grieg’s Lyric Pieces for piano.",
        "She has taught piano in Colima since 2022 and has brought her work to colloquia, symposia, panels and public outreach.",
      ],
      voices: [
        {
          title: "Performer",
          text: "Trained at academies and festivals in Mexico and Italy: Cremona, Schlern, Tequila and Colima.",
        },
        {
          title: "Teacher",
          text: "Piano teacher at Centro de Educación Musical Scarlatti and Petrof Academy, with ongoing training in piano pedagogy.",
        },
        {
          title: "Researcher",
          text: "Her work explores rhetoric, imagery and descriptivism in piano music, with musical heritage as its horizon.",
        },
      ],
      facts: [
        { label: "Based in", value: "Oviedo, Spain" },
        { label: "Nationality", value: "Mexican" },
      ],
      languagesLabel: "Languages",
    },
    education: {
      complementary: "Further training",
      honors: "Distinction",
      thesis: "Thesis",
      status: "Status",
    },
    teaching: {
      intro:
        "Teaching is the most demanding way of understanding. Since 2022 she has guided her students with a pedagogy that joins technique, listening and musical meaning.",
      reference: "Reference",
      training: "Ongoing pedagogical training",
    },
    research: {
      intro:
        "Her research asks how piano music describes, narrates and persuades: from musical rhetoric to the sonic imagery of the Romantic repertoire.",
      thesisLabel: "Bachelor’s thesis · 2024",
      thesisNote: "Honorable mention · University of Colima",
      talks: "Papers and publications",
      outreach: "Outreach",
      notebook: "From the notebook",
      notebookCta: "See the whole notebook",
    },
    stages: {
      intro:
        "Academies, festivals and concerts that have shaped her voice as a performer, from Colima to the Italian Alps.",
      list: "Chronology of stages",
    },
    bernstein: {
      quote:
        "This will be our reply to violence: to make music more intensely, more beautifully, more devotedly than ever before.",
      cite: "Leonard Bernstein, 1963",
      paragraphs: [
        "Leonard Bernstein (1918–1990) is one of her great references: conductor, composer, pianist and teacher who brought music into millions of homes with the Young People’s Concerts, and who asked about the grammar of music in his Norton Lectures at Harvard (1973).",
        "Performing, teaching and thinking about music in a single life: the same triangle that guides Valeria’s work.",
      ],
    },
    contact: {
      intro:
        "Piano lessons, research collaborations, talks, outreach or academic programmes: write to her directly.",
      direct: "Direct email",
      location: "Oviedo, Spain",
      form: {
        name: "Name",
        email: "Email",
        reason: "Subject",
        reasons: ["Piano lessons", "Research or academic collaboration", "Talks and outreach", "Other"],
        message: "Message",
        submit: "Send message",
        sending: "Sending…",
        success: "Thank you. Your message arrived; Valeria will reply by email.",
        error: "The message could not be sent. Please try again or write to the email address directly.",
        errors: {
          name: "Please enter your name.",
          email: "Please enter a valid email, e.g. name@domain.com.",
          message: "The message needs at least 10 characters.",
        },
      },
    },
    blog: {
      heading: "Notebook",
      intro: "Articles, research notes and essays on the piano, musical rhetoric and heritage.",
      empty: "New entries will appear in the notebook soon.",
      readMore: "Read",
      back: "Back to the notebook",
      by: "By",
      published: "Published",
      updated: "Updated",
      minutes: "min read",
      categories: { article: "Article", research: "Research" },
      allPosts: "All entries",
    },
    footer: {
      tagline: "Pianist, piano teacher and music researcher",
      fine: "Fine",
      rights: "All rights reserved.",
      privacy: "Privacy policy",
      notice: "Legal notice",
    },
    notFound: {
      title: "A bar of rest",
      text: "This page is not in the programme.",
      cta: "Back to home",
    },
  },
};
