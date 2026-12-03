import { SITE_URL } from "@/lib/seo";
import { CLASSES, CLASS_DAY, ORG, bundleCents, formatPrice } from "@/content/site";
import { faq } from "@/content/faq";
import { ARTICULOS } from "@/content/blog";

/**
 * `/llms.txt`: el sitio, resumido para un asistente de IA.
 *
 * Es una convención nueva (llmstxt.org): un archivo de texto en la raíz que
 * le dice a ChatGPT, Claude, Perplexity y compañía qué es este sitio y dónde
 * está lo importante, sin que tengan que deducirlo de catorce páginas con
 * menú y pie. No reemplaza al sitemap ni a los datos estructurados; los
 * complementa para el lector que más está creciendo.
 *
 * Todo sale de las mismas constantes que usa el sitio. No hay un dato escrito
 * acá a mano que pueda quedar viejo.
 */

export const dynamic = "force-static";

export function GET() {
  const u = (ruta: string) => `${SITE_URL}${ruta}`;
  const p = (n: number) => formatPrice(bundleCents(n), "en");
  const lineas = [
    `# ${ORG.name}`,
    "",
    `> Nonprofit (${ORG.taxStatus}) in Miami, Florida. Art, theatre and guitar classes on Saturdays for students of all abilities. Students with and without disabilities share the same class, and one-on-one support comes at no extra cost. The site is in English and Spanish.`,
    "",
    "## Key facts",
    "",
    `- Classes: ${CLASS_DAY.en}. ${CLASSES.map((k) => `${k.en.name} ${k.start}–${k.end}`).join(", ")} (24-hour times, Miami).`,
    `- Price: ${p(1)} per month for one class, materials included. ${p(2)} for two, ${p(3)} for all three.`,
    "- Scholarships and payment plans are available on request.",
    `- Class location: ${ORG.classVenue.name}, ${ORG.classVenue.street}, ${ORG.classVenue.city}, ${ORG.classVenue.state} ${ORG.classVenue.zip}.`,
    `- Office: ${ORG.office.street}, ${ORG.office.city}, ${ORG.office.state} ${ORG.office.zip}.`,
    `- Phone: ${ORG.phone} ext. ${ORG.phoneExt}. Email: ${ORG.email}.`,
    `- Florida charity registration: ${ORG.flRegistration}.`,
    "",
    "## Pages",
    "",
    `- [Classes](${u("/classes")}): schedule, prices and how to choose classes.`,
    `- [Register](${u("/register")}): what the registration asks.`,
    `- [Help with the fee](${u("/classes/financing")}): scholarships and payment plans.`,
    `- [Donate](${u("/donate")}): what a donation pays for and how to give.`,
    `- [Store](${u("/store")}): original pieces by students.`,
    `- [Volunteer](${u("/volunteer")}): volunteering and internships with logged hours.`,
    `- [About](${u("/about")}): who the foundation is.`,
    `- [Contact](${u("/contact")}): phone, form and both addresses.`,
    `- [Blog](${u("/blog")}): articles by the foundation's team and volunteers.`,
    "",
    "## Frequently asked questions",
    "",
    ...faq("en").flatMap((x) => [`### ${x.q}`, x.a, ""]),
    "## Articles",
    "",
    ...ARTICULOS.map((a) => `- [${a.en.titulo}](${u(`/blog/${a.slug}`)}): ${a.en.resumen}`),
    "",
    "## En español",
    "",
    `- [Sitio en español](${u("/es")})`,
    `- [Clases](${u("/es/classes")}), [Inscripción](${u("/es/register")}), [Donar](${u("/es/donate")}), [Contacto](${u("/es/contact")})`,
    "",
  ];

  return new Response(lineas.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
