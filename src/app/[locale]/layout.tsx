import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Instrument_Serif, Inter } from "next/font/google";
import { isLocale, LOCALES, type Locale } from "@/lib/i18n";
import { t } from "@/content/copy";
import { ORG } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import VueltaArriba from "@/components/VueltaArriba";
import { JsonLd, organizacion } from "@/lib/datos-estructurados";
import "../globals.css";

/**
 * Las dos tipografías del sitio.
 *
 * `display: "swap"` en las dos: mientras la fuente baja, el texto se ve con
 * la de respaldo. La alternativa es media pantalla en blanco esperando un
 * archivo, y en una conexión de teléfono en Miami eso son segundos.
 *
 * Instrument Serif viene con un solo peso porque es el único que existe, y en
 * `globals.css` hay un `font-synthesis: none` que impide que el navegador se
 * invente una negrita engordando el trazo.
 */
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * Solo existen `en` y `es`. Cualquier otra cosa en ese lugar es un 404.
 *
 * Sin esta línea había un fallo que no se veía navegando: una dirección con
 * punto (`/favicon.ico`, `/apple-touch-icon.png`, `/lo-que-sea.php`) se salta
 * el middleware, cae acá con el nombre del archivo como si fuera un idioma, y
 * la página reventaba buscando textos en un idioma que no existe. Respondía
 * 500 en vez de 404. Los robots que rastrean `wp-login.php` en un dominio que
 * fue WordPress iban a llenar el registro de errores falsos.
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const es = locale === "es";
  return {
    // La dirección base contra la que Next resuelve todo lo que escribe en
    // absoluto: canónicos, hreflang y vistas previas de redes.
    metadataBase: new URL(SITE_URL),
    title: {
      default: es
        ? "Arte sin límites | ART Foundation for People with Disabilities"
        : "Art without limits | ART Foundation for People with Disabilities",
      template: `%s | ${ORG.shortName}`,
    },
    description: es
      ? "Clases de arte, teatro y guitarra en Miami para estudiantes de todas las capacidades. Si un estudiante necesita terapeuta uno a uno, se lo damos sin costo."
      : "Art, theatre and guitar classes in Miami for students of all abilities. If a student needs a one-on-one therapist, we provide one at no cost.",
    // La imagen que sale al compartir un enlace por WhatsApp o por redes.
    // Faltaba en TODAS las páginas: el enlace llegaba sin foto, y un enlace
    // sin foto se abre mucho menos. Va acá, en el layout, para que la herede
    // cualquier página que no declare la suya. Es una foto real de un grupo
    // de la fundación con lo que pintaron, no un banco de imágenes.
    openGraph: {
      type: "website",
      siteName: ORG.shortName,
      locale: es ? "es_US" : "en_US",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: es
            ? "Un grupo de la fundación sostiene las bolsas de lienzo que pintaron."
            : "A group from the foundation holds the canvas bags they painted.",
        },
      ],
    },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
    // La verificación de Google Search Console y de Bing Webmaster Tools.
    // Cada herramienta entrega un código; se pegan en Vercel y aparecen acá
    // sin tocar el código. Sin las variables no se imprime nada.
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION
        ? { google: process.env.GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
        : {}),
    },
    // El icono de la pestaña: el símbolo de la marca. El sitio no tenía
    // ninguno y el navegador mostraba la hoja en blanco.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/marca/simbolo.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-touch-icon.png",
    },
    // Acá NO va el canónico. Los metadatos de Next se heredan, así que un
    // canónico puesto en el layout lo heredan las trece páginas interiores y
    // todas terminan declarando que su versión oficial es la portada. Cada
    // página declara el suyo con `alternatesFor`.
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale as Locale);

  return (
    <html
      lang={locale}
      className={`${serif.variable} ${sans.variable}`}
      // El sitio usa desplazamiento suave para las anclas. Este atributo le
      // avisa a Next, que lo apaga un instante al cambiar de página para que
      // la página nueva no llegue deslizándose.
      data-scroll-behavior="smooth"
    >
      <body className="min-h-dvh bg-paper text-ink antialiased">
        {/* Primer elemento enfocable de la página: saltar la navegación.
            Para quien navega con teclado, ahorra 8 tabulaciones por página. */}
        <a href="#contenido" className="skip-link">
          {c.nav.skipToContent}
        </a>

        <VueltaArriba />
        <SiteHeader locale={locale as Locale} />

        <main id="contenido" tabIndex={-1}>
          {children}
        </main>

        <SiteFooter locale={locale as Locale} />

        {/* Quién es la fundación, en el formato que leen los buscadores y
            los asistentes. Va en todas las páginas. */}
        <JsonLd data={organizacion(locale as Locale)} />
      </body>
    </html>
  );
}
