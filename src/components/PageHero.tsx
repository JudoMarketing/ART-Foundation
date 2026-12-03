import Foto from "@/components/Foto";
import type { Locale } from "@/lib/i18n";

/**
 * La cabecera de las páginas interiores.
 *
 * Todas iguales por una razón: quien entra a una página desde Google tiene
 * que saber en tres segundos dónde cayó. Si cada página se presenta distinto,
 * cada una hay que aprenderla de nuevo.
 *
 * ── De qué está hecha ─────────────────────────────────────────────────────
 *
 * Tres capas, las tres salidas del manual de marca:
 *
 * 1. **Un tinte claro de fondo.** Rosa, celeste o verde al 12%, o el gris
 *    cálido. Son los tintes de la página 9 del manual.
 * 2. **La trama de línea de esa disciplina**, en blanco sobre el tinte, igual
 *    que en el pie del sitio que la fundación tiene hoy: artes escénicas sobre
 *    el rosa, música sobre el celeste, dibujo y pintura sobre el verde, y la
 *    mixta sobre el gris.
 * 3. **Una foto de la fundación a la derecha.** La mitad derecha vacía era la
 *    crítica más repetida a estas cabeceras; ahora hay gente en ella.
 *
 * Antes iba un cuadro de un estudiante de fondo con un velo de color encima.
 * Se veía bien y tenía un costo: el contraste del título dependía del velo.
 * Con la trama blanca el fondo solo puede aclararse, así que el texto oscuro
 * contrasta igual o más que sobre el tinte liso. No hay nada que calibrar.
 *
 * Los nombres de `tone` se conservan (brand, sky, leaf, ink, sun, paper) para
 * no tocar las catorce páginas; cada uno cae en una de las cuatro parejas.
 */

const FONDO = {
  brand: "bg-brand-soft",
  sky: "bg-sky-soft",
  ink: "bg-sky-soft",
  leaf: "bg-leaf-soft",
  sun: "bg-paper-warm",
  paper: "bg-paper-warm",
} as const;

const TRAMA = {
  brand: "trama-teatro",
  sky: "trama-musica",
  ink: "trama-musica",
  leaf: "trama-pintura",
  sun: "trama-mixto",
  paper: "trama-mixto",
} as const;

/** El bloque de color que va corrido detrás de la foto. */
const RESPALDO = {
  brand: "var(--color-brand-40)",
  sky: "var(--color-sky-40)",
  ink: "var(--color-sky-40)",
  leaf: "var(--color-leaf-40)",
  sun: "var(--color-gris-20)",
  paper: "var(--color-gris-20)",
} as const;

/** El color del rótulo de arriba: el `-ink` del tinte, que pasa 4.8:1 o más. */
const ROTULO = {
  brand: "text-brand-ink",
  sky: "text-sky-ink",
  ink: "text-sky-ink",
  leaf: "text-leaf-ink",
  sun: "text-ink-soft",
  paper: "text-ink-soft",
} as const;

export default function PageHero({
  eyebrow,
  title,
  lead,
  tone = "paper",
  foto,
  locale = "en",
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: keyof typeof FONDO;
  /** Foto de la fundación, por su `slug` en `content/fotos.ts`. */
  foto?: string;
  locale?: Locale;
  /** Se acepta y se ignora: era el cuadro de fondo de la versión anterior. */
  imagen?: string;
  /** Lo que va debajo del texto: botones, datos sueltos, lo que haga falta. */
  children?: React.ReactNode;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${FONDO[tone]} text-ink`}>
      <div aria-hidden="true" className={`trama ${TRAMA[tone]} text-paper`} />

      <div
        className={`relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 ${
          foto ? "lg:grid-cols-[1.15fr_1fr] lg:gap-14" : ""
        }`}
      >
        <div>
          {eyebrow && <p className={`rotulo ${ROTULO[tone]}`}>{eyebrow}</p>}
          <h1 className="mt-5 max-w-3xl text-5xl sm:text-6xl">{title}</h1>
          {lead && (
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-soft">
              {lead}
            </p>
          )}
          {children && <div className="mt-10">{children}</div>}
        </div>

        {foto && (
          /* Las esquinas del logo alrededor de la foto, y un bloque del tinte
             de la página corrido detrás. Son los dos detalles que hacen que
             la foto se vea puesta y no pegada. */
          <div className="marco respaldo mx-1 mb-3 lg:mx-0" style={{ "--respaldo": RESPALDO[tone] } as React.CSSProperties}>
            <span aria-hidden="true" className="respaldo-fondo" />
            <Foto
              slug={foto}
              locale={locale}
              aspect="aspect-4/3"
              className="card rounded-[--radius-card]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
            />
          </div>
        )}
      </div>
    </section>
  );
}
