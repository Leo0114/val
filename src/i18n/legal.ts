/**
 * Textos legales (ES/EN). Fuente única para las páginas /privacidad, /aviso-legal
 * (y sus equivalentes en inglés) y para la primera capa informativa del formulario.
 *
 * Los párrafos admiten un HTML mínimo (enlaces, <em>, <strong>) escrito aquí mismo;
 * los valores interpolados se escapan siempre con `esc()`.
 */
import { legalPaths, processors, type LegalHolder } from "@/data/legal";
import type { Lang } from "@/i18n/ui";

export interface LegalRow {
  label: string;
  value: string;
  href?: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  /** Párrafos (HTML mínimo y de confianza). */
  body?: string[];
  /** Lista opcional tras los párrafos. */
  list?: string[];
  /** Párrafos tras la lista. */
  after?: string[];
  /** Ficha de datos (se pinta como placa enmarcada). */
  rows?: LegalRow[];
}

export interface LegalDocument {
  title: string;
  description: string;
  intro: string;
  updatedLabel: string;
  sections: LegalSection[];
}

export interface FormPrivacyNotice {
  title: string;
  rows: { label: string; value: string }[];
  more: string;
  linkLabel: string;
  href: string;
}

const esc = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const mail = (email: string) => `<a href="mailto:${esc(email)}">${esc(email)}</a>`;
const ext = (href: string, label: string) => `<a href="${esc(href)}" rel="noopener" target="_blank">${esc(label)}</a>`;

function identityRows(h: LegalHolder, lang: Lang): LegalRow[] {
  const es = lang === "es";
  const rows: LegalRow[] = [{ label: es ? "Titular" : "Owner", value: h.name }];
  if (h.taxId) rows.push({ label: es ? "NIF / NIE" : "Tax ID (NIF / NIE)", value: h.taxId });
  if (h.address) rows.push({ label: es ? "Domicilio" : "Address", value: h.address });
  else rows.push({ label: es ? "Ciudad" : "City", value: h.city });
  rows.push({ label: es ? "Correo" : "Email", value: h.email, href: `mailto:${h.email}` });
  return rows;
}

export function privacyPolicy(lang: Lang, h: LegalHolder): LegalDocument {
  if (lang === "en") {
    return {
      title: "Privacy policy",
      description: `How ${h.name}'s website handles personal data, in accordance with the GDPR and Spanish law (LOPDGDD).`,
      intro:
        "This website is a personal portfolio with an informational and academic purpose. It collects as little as possible: only what you choose to send through the contact form.",
      updatedLabel: "Last updated",
      sections: [
        {
          id: "controller",
          heading: "Who is responsible for your data",
          rows: identityRows(h, "en"),
        },
        {
          id: "data",
          heading: "What data is processed and why",
          list: [
            "<strong>Contact form:</strong> name, email, subject and message. Used only to read and answer your message.",
            "<strong>Direct email:</strong> if you write to the address above, your email and its content are used for the same purpose.",
            "<strong>Technical data:</strong> the hosting provider records the IP address and basic request data in server logs, to deliver the site and protect it from abuse.",
          ],
          after: ["Your data is not used for advertising, profiling or automated decisions, and is not sold or shared with third parties."],
        },
        {
          id: "basis",
          heading: "Legal basis",
          list: [
            "<strong>Consent</strong> (Art. 6.1.a GDPR), given by sending the form or the email. You may withdraw it at any time.",
            "<strong>Legitimate interest</strong> (Art. 6.1.f GDPR) for the technical logs needed to keep the site secure and running.",
          ],
        },
        {
          id: "retention",
          heading: "How long it is kept",
          body: [
            "Messages are kept for as long as the conversation is active and, after that, for no longer than one year, unless a longer period is required by law. Server logs are deleted automatically by the hosting provider after a short period.",
          ],
        },
        {
          id: "processors",
          heading: "Service providers and international transfers",
          body: [
            "To run the site, two providers process data on the owner's behalf, under data processing agreements:",
          ],
          list: processors.map(
            (p) =>
              `${ext(p.url, p.name)} (${p.countryEn}) — ${p.role === "hosting" ? "website hosting" : "delivery of contact form messages"}.`,
          ),
        },
        {
          id: "transfers",
          heading: "Transfers outside the EU",
          body: [
            "Both providers are based in the United States. Transfers are covered by the EU–US Data Privacy Framework or by the Standard Contractual Clauses approved by the European Commission.",
          ],
        },
        {
          id: "rights",
          heading: "Your rights",
          body: [
            `You can request access, rectification, erasure, restriction, portability or object to the processing of your data, and withdraw consent, by writing to ${mail(h.email)}. You will receive an answer within one month.`,
            `If you believe your rights have not been respected, you may lodge a complaint with the Spanish Data Protection Agency (${ext("https://www.aepd.es", "www.aepd.es")}).`,
          ],
        },
        {
          id: "minors",
          heading: "Minors",
          body: [
            "If you are under 14, please ask your mother, father or legal guardian to get in touch on your behalf.",
          ],
        },
        {
          id: "cookies",
          heading: "Cookies",
          body: [
            "This website does not use cookies or any tracking technology, and loads no third-party content: fonts and images are served from the site itself. That is why no cookie banner is shown. If this ever changes, this policy will be updated and your consent requested beforehand.",
          ],
        },
      ],
    };
  }

  return {
    title: "Política de privacidad",
    description: `Cómo trata los datos personales el sitio web de ${h.name}, conforme al RGPD y a la LOPDGDD.`,
    intro:
      "Este sitio es un portafolio personal de carácter informativo y académico. Recoge lo mínimo posible: solo lo que usted decida enviar mediante el formulario de contacto.",
    updatedLabel: "Última actualización",
    sections: [
      {
        id: "responsable",
        heading: "Responsable del tratamiento",
        rows: identityRows(h, "es"),
      },
      {
        id: "datos",
        heading: "Qué datos se tratan y para qué",
        list: [
          "<strong>Formulario de contacto:</strong> nombre, correo electrónico, motivo y mensaje. Se usan únicamente para leer y responder su mensaje.",
          "<strong>Correo directo:</strong> si escribe a la dirección indicada, su correo y el contenido del mensaje se usan con la misma finalidad.",
          "<strong>Datos técnicos:</strong> el proveedor de alojamiento registra la dirección IP y datos básicos de cada petición para servir el sitio y protegerlo frente a abusos.",
        ],
        after: [
          "Sus datos no se usan con fines publicitarios, ni para elaborar perfiles o tomar decisiones automatizadas, y no se venden ni se ceden a terceros.",
        ],
      },
      {
        id: "legitimacion",
        heading: "Base jurídica",
        list: [
          "<strong>Consentimiento</strong> (art. 6.1.a RGPD), que usted presta al enviar el formulario o el correo. Puede retirarlo en cualquier momento.",
          "<strong>Interés legítimo</strong> (art. 6.1.f RGPD) para los registros técnicos necesarios para el funcionamiento y la seguridad del sitio.",
        ],
      },
      {
        id: "conservacion",
        heading: "Plazo de conservación",
        body: [
          "Los mensajes se conservan mientras la conversación siga abierta y, después, durante un máximo de un año, salvo que una ley exija un plazo mayor. Los registros del servidor los elimina automáticamente el proveedor de alojamiento en un plazo breve.",
        ],
      },
      {
        id: "encargados",
        heading: "Proveedores que tratan datos",
        body: ["Para que el sitio funcione, dos proveedores tratan datos por cuenta de la titular, con contrato de encargo de tratamiento:"],
        list: processors.map(
          (p) =>
            `${ext(p.url, p.name)} (${p.country}): ${p.role === "hosting" ? "alojamiento del sitio web" : "envío de los mensajes del formulario"}.`,
        ),
      },
      {
        id: "transferencias",
        heading: "Transferencias internacionales",
        body: [
          "Ambos proveedores tienen sede en Estados Unidos. Las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo aprobadas por la Comisión Europea.",
        ],
      },
      {
        id: "derechos",
        heading: "Sus derechos",
        body: [
          `Puede solicitar el acceso, la rectificación, la supresión, la limitación o la portabilidad de sus datos, oponerse a su tratamiento y retirar su consentimiento escribiendo a ${mail(h.email)}. Recibirá respuesta en el plazo de un mes.`,
          `Si considera que no se han respetado sus derechos, puede presentar una reclamación ante la Agencia Española de Protección de Datos (${ext("https://www.aepd.es", "www.aepd.es")}).`,
        ],
      },
      {
        id: "menores",
        heading: "Menores de edad",
        body: [
          "Si tiene menos de 14 años, pida a su madre, padre o tutor legal que se ponga en contacto en su nombre.",
        ],
      },
      {
        id: "cookies",
        heading: "Cookies",
        body: [
          "Este sitio no utiliza cookies ni tecnologías de seguimiento, y no carga contenido de terceros: las fuentes y las imágenes se sirven desde el propio sitio. Por eso no se muestra ningún aviso de cookies. Si esto cambiara, se actualizará esta política y se pedirá su consentimiento previamente.",
        ],
      },
    ],
  };
}

export function legalNotice(lang: Lang, h: LegalHolder, paintings: { artist: string; title: string; year: string }[]): LegalDocument {
  const credits = paintings.map((p) => `${esc(p.artist)}, <em>${esc(p.title)}</em> (${esc(p.year)})`);

  if (lang === "en") {
    return {
      title: "Legal notice",
      description: `Owner identification and terms of use of ${h.name}'s website.`,
      intro: h.economicActivity
        ? "In compliance with Article 10 of Spanish Law 34/2002 on Information Society Services (LSSI-CE), the owner of this website is identified below."
        : "This website is a personal portfolio with an informational and academic purpose: it does not sell products or contract services. Even so, the owner is identified below in the spirit of Spanish Law 34/2002 (LSSI-CE).",
      updatedLabel: "Last updated",
      sections: [
        { id: "owner", heading: "Owner", rows: identityRows(h, "en") },
        {
          id: "purpose",
          heading: "Purpose of the site",
          body: [
            "To present the artistic, teaching and research work of its owner, publish notebook articles, and offer a channel for academic and professional contact.",
          ],
        },
        {
          id: "ip",
          heading: "Intellectual property",
          body: [
            "The texts, photographs, design and PDF dossier on this site belong to their owner, unless stated otherwise. They may be quoted with attribution and a link back; any other reproduction requires prior permission.",
            "The reproductions of paintings used as decoration are works in the public domain:",
          ],
          list: credits,
        },
        {
          id: "liability",
          heading: "Links and liability",
          body: [
            "The information on this site is provided for informational purposes and is reviewed with care, but its absolute accuracy at all times cannot be guaranteed. External links are offered for convenience; the owner is not responsible for the content of third-party sites.",
          ],
        },
        {
          id: "privacy",
          heading: "Personal data",
          body: [`The processing of personal data is described in the <a href="${legalPaths.privacy.en}">privacy policy</a>.`],
        },
        {
          id: "law",
          heading: "Applicable law",
          body: ["This notice is governed by Spanish law."],
        },
      ],
    };
  }

  return {
    title: "Aviso legal",
    description: `Identificación de la titular y condiciones de uso del sitio web de ${h.name}.`,
    intro: h.economicActivity
      ? "En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se identifica a continuación a la titular de este sitio web."
      : "Este sitio es un portafolio personal de carácter informativo y académico: no vende productos ni contrata servicios. Aun así, y en el espíritu de la Ley 34/2002 (LSSI-CE), se identifica a continuación a su titular.",
    updatedLabel: "Última actualización",
    sections: [
      { id: "titular", heading: "Titular", rows: identityRows(h, "es") },
      {
        id: "objeto",
        heading: "Objeto del sitio",
        body: [
          "Dar a conocer el trabajo artístico, docente e investigador de su titular, publicar los artículos del cuaderno y ofrecer un canal de contacto académico y profesional.",
        ],
      },
      {
        id: "propiedad",
        heading: "Propiedad intelectual",
        body: [
          "Los textos, fotografías, diseño y el dossier en PDF de este sitio pertenecen a su titular, salvo que se indique lo contrario. Pueden citarse indicando la autoría y enlazando a la fuente; cualquier otra reproducción requiere autorización previa.",
          "Las reproducciones de pinturas que acompañan al diseño son obras de dominio público:",
        ],
        list: credits,
      },
      {
        id: "responsabilidad",
        heading: "Enlaces y responsabilidad",
        body: [
          "La información de este sitio tiene carácter divulgativo y se revisa con cuidado, pero no puede garantizarse su exactitud absoluta en todo momento. Los enlaces externos se ofrecen por comodidad; la titular no se hace responsable del contenido de sitios de terceros.",
        ],
      },
      {
        id: "datos",
        heading: "Datos personales",
        body: [`El tratamiento de datos personales se describe en la <a href="${legalPaths.privacy.es}">política de privacidad</a>.`],
      },
      {
        id: "legislacion",
        heading: "Legislación aplicable",
        body: ["Este aviso se rige por la legislación española."],
      },
    ],
  };
}

/** Primera capa informativa (RGPD art. 13) que acompaña al formulario. */
export function formPrivacyNotice(lang: Lang, h: LegalHolder): FormPrivacyNotice {
  if (lang === "en") {
    return {
      title: "Data protection",
      rows: [
        { label: "Controller", value: h.name },
        { label: "Purpose", value: "to reply to your message; it is not used for anything else or shared." },
        { label: "Basis", value: "your consent, given by sending the form." },
        { label: "Rights", value: `access, rectification, erasure and others, at ${h.email}.` },
      ],
      more: "Full details in the",
      linkLabel: "privacy policy",
      href: legalPaths.privacy.en,
    };
  }
  return {
    title: "Protección de datos",
    rows: [
      { label: "Responsable", value: h.name },
      { label: "Finalidad", value: "responder a su mensaje; no se usa para nada más ni se cede a terceros." },
      { label: "Legitimación", value: "su consentimiento, al enviar el formulario." },
      { label: "Derechos", value: `acceso, rectificación, supresión y otros, en ${h.email}.` },
    ],
    more: "Más información en la",
    linkLabel: "política de privacidad",
    href: legalPaths.privacy.es,
  };
}
