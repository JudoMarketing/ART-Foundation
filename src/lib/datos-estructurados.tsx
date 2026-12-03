import { localePath, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { CLASSES, ORG } from "@/content/site";
import type { Pregunta } from "@/content/faq";
import type { Articulo } from "@/content/blog";
import { FOTOS_BLOG } from "@/content/blog";

/**
 * Los datos estructurados (schema.org, en JSON-LD).
 *
 * Es la misma información que ya se lee en la página, escrita en el formato
 * que entienden las máquinas. Sirve para tres cosas concretas:
 *
 *  · Google y Bing arman con esto el panel de la organización, el horario,
 *    la dirección y las preguntas frecuentes debajo del resultado.
 *  · Los asistentes (ChatGPT, Copilot, Perplexity, Gemini) lo usan para saber
 *    con certeza quién es la fundación, dónde queda y cuánto cuesta, en vez
 *    de deducirlo de párrafos.
 *  · Evita confusiones entre las dos direcciones: la oficina y el lugar de
 *    las clases van marcadas cada una como lo que es.
 *
 * Regla que no se rompe: acá no va NADA que no esté también a la vista en el
 * sitio. Datos estructurados que dicen algo distinto de la página son motivo
 * de penalización, y además sería mentirle a quien pregunta.
 */

const abs = (ruta: string) => `${SITE_URL}${ruta}`;
const ORG_ID = `${SITE_URL}/#organizacion`;

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // El contenido sale de constantes del repositorio, no de un visitante.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** La fundación. Va en todas las páginas. */
export function organizacion(locale: Locale) {
  const es = locale === "es";
  return [
    {
      "@context": "https://schema.org",
      "@type": ["NGO", "EducationalOrganization"],
      "@id": ORG_ID,
      name: ORG.name,
      alternateName: [ORG.shortName, "ARTxPWD"],
      legalName: ORG.legalName,
      url: abs(localePath(locale, "/")),
      logo: abs("/marca/logo.svg"),
      image: abs("/og.jpg"),
      description: es
        ? "Fundación sin fines de lucro en Miami con clases de arte, teatro y guitarra para estudiantes de todas las capacidades. El apoyo uno a uno no tiene costo adicional."
        : "Nonprofit in Miami running art, theatre and guitar classes for students of all abilities. One-on-one support comes at no extra cost.",
      foundingDate: "2008",
      nonprofitStatus: "Nonprofit501c3",
      telephone: ORG.phone,
      email: ORG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: ORG.office.street,
        addressLocality: ORG.office.city,
        addressRegion: ORG.office.state,
        postalCode: ORG.office.zip,
        addressCountry: "US",
      },
      areaServed: { "@type": "City", name: "Miami" },
      knowsLanguage: ["en", "es"],
      sameAs: [ORG.social.instagram, ORG.social.facebook],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: ORG.phone,
        email: ORG.email,
        contactType: es ? "inscripciones y donaciones" : "registration and donations",
        availableLanguage: ["English", "Spanish"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#sitio`,
      url: abs(localePath(locale, "/")),
      name: ORG.name,
      inLanguage: es ? "es-US" : "en-US",
      publisher: { "@id": ORG_ID },
    },
  ];
}

/** Las tres clases, con su horario, su lugar y su precio. */
export function cursos(locale: Locale) {
  const lugar = {
    "@type": "Place",
    name: ORG.classVenue.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: ORG.classVenue.street,
      addressLocality: ORG.classVenue.city,
      addressRegion: ORG.classVenue.state,
      postalCode: ORG.classVenue.zip,
      addressCountry: "US",
    },
  };
  return CLASSES.map((k) => ({
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${k[locale].name} · ${ORG.shortName}`,
    description: k[locale].blurb,
    url: abs(`${localePath(locale, "/classes")}#clases`),
    inLanguage: ["en", "es"],
    provider: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: (k.priceCents / 100).toFixed(2),
      priceCurrency: "USD",
      url: abs(localePath(locale, "/classes")),
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: lugar,
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        byDay: "https://schema.org/Saturday",
        startTime: k.start,
        endTime: k.end,
        scheduleTimezone: "America/New_York",
      },
    },
  }));
}

export function preguntas(lista: Pregunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: lista.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

/** El camino hasta la página: Inicio › Blog › Artículo. */
export function migas(locale: Locale, pasos: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { nombre: locale === "es" ? "Inicio" : "Home", ruta: "/" },
      ...pasos,
    ].map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.nombre,
      item: abs(localePath(locale, x.ruta)),
    })),
  };
}

export function articuloLd(a: Articulo, locale: Locale) {
  const v = a[locale];
  const foto = a.portada ? FOTOS_BLOG[a.portada] : null;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: v.titulo,
    description: v.resumen,
    datePublished: a.fecha,
    inLanguage: locale === "es" ? "es-US" : "en-US",
    mainEntityOfPage: abs(localePath(locale, `/blog/${a.slug}`)),
    image: abs(foto ? `/blog/${a.portada}.webp` : "/og.jpg"),
    author: v.autor
      ? { "@type": "Person", name: v.autor }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
