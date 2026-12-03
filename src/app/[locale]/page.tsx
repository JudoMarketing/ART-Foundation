import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { t } from "@/content/copy";
import { fin } from "@/content/forms";
import { CLASSES, CLASS_DAY, FIRST_CLASS_CENTS, ORG, formatPrice } from "@/content/site";
import { GALERIA, OBRA, OBRA_TIENDA } from "@/content/obra";
import Banda from "@/components/Banda";
import {
  CLASS_ICONS,
  IconBlog,
  IconBrushes,
  IconCertificate,
  IconClock,
  IconCoin,
  IconCoinHand,
  IconCostume,
  IconFacebook,
  IconGuitarBody,
  IconTogether,
  IconHeart,
  IconHelpingHands,
  IconInstagram,
  IconPaintTube,
  IconPalette,
  IconSpark,
  IconStanding,
  IconTag,
  IconTent,
  IconTicket,
  IconTree,
  IconVan,
  IconWheelchair,
} from "@/components/ArtIcons";
import ClassPicker from "@/components/ClassPicker";
import Foto from "@/components/Foto";
import { CandidSeal } from "@/components/SiteLogo";
import SoldSticker from "@/components/SoldSticker";

/** 13:00 → "1:00 PM" / "1:00 p. m." según el idioma. */
function hour(hhmm: string, locale: Locale) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(2000, 0, 1, h, m);
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

/**
 * Las cinco monedas del rastro de "a dónde va tu donación".
 *
 * Van con `prefers-reduced-motion` respetado desde el CSS: si el visitante
 * pidió menos movimiento, las monedas se quedan repartidas a lo largo de la
 * línea y no se mueven. La idea ( el dinero va de acá para allá ) se entiende
 * igual quietas.
 */
const COINS = [0, 1.2, 2.4, 3.6, 4.8];
const COIN_RESTING = ["6%", "26%", "46%", "66%", "86%"];

/**
 * El título y la descripción de la portada los pone el layout, que es donde
 * viven los de por defecto. Acá va solo el canónico, porque el canónico no se
 * puede heredar: cada página tiene el suyo.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor(locale as Locale, "/") };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const c = t(locale);
  const finTextos = fin(locale);

  const pickerItems = CLASSES.map((k) => ({
    id: k.id,
    accent: k.accent,
    name: k[locale].name,
    blurb: k[locale].blurb,
    schedule: `${hour(k.start, locale)} – ${hour(k.end, locale)}`,
  }));

  const audienceIcons = [IconWheelchair, IconStanding, IconTogether];

  /** Los grupos de vectores de cada destino de la donación. */
  const useIcons = [
    [IconBrushes, IconPaintTube, IconGuitarBody, IconCostume],
    [IconVan, IconTent, IconTree],
    [IconTicket, IconCoinHand, IconSpark],
  ];

  return (
    <>
      {/* ══ Portada ═══════════════════════════════════════════════════════
          El video al costado, no debajo del texto.

          La primera versión lo ponía de fondo a pantalla completa, con una
          capa oscura encima y el título en blanco sobre la capa. Eso trae dos
          problemas y los trae siempre:

          1. La portada entera queda negra. En una fundación de arte para
             personas con discapacidad, cuyo sitio de hoy es rosa y celeste,
             un rectángulo negro de pantalla completa se siente duro y ajeno.
          2. El contraste del título pasa a depender de una capa que hay que
             calibrar, porque un video cambia de brillo cuadro a cuadro y no
             se puede medir contraste sobre algo que se mueve. Y esa capa
             estaba rota: se llamaba `bg-gradient-to-r`, que es el nombre de
             Tailwind 3, así que no se generaba nada y el texto blanco venía
             apoyado directo sobre el video.

          Con el video en su propio panel, encima del texto no hay nada. El
          contraste deja de ser un problema que administrar, el video se ve
          entero en vez de oscurecido, y el fondo puede ser del color de la
          casa.

          Sin carrusel: el sitio actual usa Revolution Slider, y un carrusel
          que cambia solo se lleva el texto antes de que alguien lo termine de
          leer. */}
      <section className="relative isolate overflow-hidden bg-brand-soft">
        <div aria-hidden="true" className="trama trama-mixto text-paper" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
          <div>
            <p className="rotulo text-ink-soft">{c.hero.eyebrow}</p>
            <h1 className="mt-5 text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
              {/* Una sola palabra del titular lleva el color de la marca
                  (regla de la casa): dirige el ojo sin gritar. */}
              {c.hero.titleBefore}{" "}
              <span className="text-brand-ink">{c.hero.titleHighlight}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              {c.hero.lead}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {/* Baja a las clases, no salta al formulario. Quien todavía no
                  eligió qué clase quiere no tiene nada que hacer en un
                  formulario de inscripción: primero mira, arma su sábado, ve
                  el precio, y recién ahí se inscribe. */}
              <a
                href="#clases"
                className="btn btn-fuerte tap inline-flex items-center rounded-full px-8 py-4 text-base font-bold transition-transform hover:scale-[1.03]"
              >
                {c.hero.primary}
              </a>
              <Link
                href={localePath(locale, "/donate")}
                className="btn btn-linea tap inline-flex items-center rounded-full px-8 py-4 text-base font-bold transition-transform hover:scale-[1.03]"
              >
                {c.hero.secondary}
              </Link>
            </div>

            {/* Las tres disciplinas, en fila. Es lo primero que dice de qué
                va esto, y se lee antes que cualquier párrafo. */}
            <ul className="mt-14 flex flex-wrap gap-x-9 gap-y-5">
              {c.hero.disciplines.map((d, i) => {
                const Icon = [IconPalette, CLASS_ICONS.theatre, CLASS_ICONS.guitar][i];
                return (
                  <li key={d} className="flex items-center gap-2.5 text-ink">
                    <span aria-hidden="true" className="text-ink-soft">
                      <Icon className="h-8 w-8" />
                    </span>
                    <span className="text-base font-semibold">{d}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* La foto de un salón lleno, no el video.
              El video de portada es de teatro, con la sala a oscuras: en una
              portada rosa pálido quedaba como un rectángulo negro, que es
              justo lo que la clienta pidió sacar. La foto dice lo mismo (acá
              se hace arte, y hay gente) con la luz del sitio. El componente
              del video sigue en el repo por si llega uno filmado de día. */}
          <div>
            {/* En teléfono la foto va vertical. Apaisada, el recorte se
                quedaba con la mesa y los materiales y dejaba afuera a los
                niños, que son el motivo de la foto. */}
            <div className="marco respaldo">
              <span aria-hidden="true" className="respaldo-fondo" />
              <Foto
                slug="clase-taller-lleno"
                locale={locale}
                aspect="aspect-4/5"
                className="card rounded-[--radius-card]"
                sizes="(min-width: 1024px) 45vw, 100vw"
                posicion="object-top"
                priority
              />
            </div>
            {/* El ancla de confianza, pegada a la portada (regla de la casa):
                un dato real y comprobable, no un adjetivo. Va debajo de la
                foto y no encima: encima tapaba justo las caras. */}
            <p className="card relative z-10 -mt-6 ml-auto mr-3 flex max-w-xs items-center gap-3 rounded-[--radius-card] bg-paper px-4 py-3 sm:mr-6">
              <CandidSeal className="h-14 w-auto shrink-0" />
              <span className="text-sm font-semibold leading-snug text-ink">
                {c.hero.trust}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* La cinta de datos. Cuatro hechos que una familia busca antes de
          seguir leyendo (desde cuándo, cuántas clases, cuánto cuesta, y el
          apoyo), dichos en una línea cada uno. En teléfono van de a dos. */}
      <section aria-label={locale === "es" ? "En resumen" : "At a glance"}>
        <dl className="cinta grid-cols-2 lg:grid-cols-4">
          {c.facts.map((f, i) => (
            <div key={f.label} className="flex flex-col-reverse justify-end px-5 py-7 text-center sm:py-9">
              <dt className="mt-2 text-sm text-ink-soft sm:text-base">{f.label}</dt>
              <dd
                className={`font-display text-4xl sm:text-5xl ${
                  ["text-brand-ink", "text-sky-ink", "text-leaf-ink", "text-brand-ink"][i]
                }`}
              >
                {f.n.replace("{price}", formatPrice(FIRST_CLASS_CENTS, locale))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ══ Para quién es ════════════════════════════════════════════════
          Va primero por una razón: el nombre de la fundación dice "for
          People with Disabilities" y muchas familias sin discapacidad
          asumen que no es para ellas. Se aclara antes que nada.

          Cada tarjeta lleva su figura: la silla de ruedas, la persona de
          pie, y las dos manos agarradas. La tercera es la que carga el
          sentido de toda la sección, lo único que cambia es la ayuda. */}
      <section className="paper-grain bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="titulo max-w-3xl text-4xl font-bold sm:text-5xl">
            {c.audience.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">
            {c.audience.lead}
          </p>

          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {/* Cada tarjeta abre con una foto de clase de la fundación.
                Es el cambio que más levanta esta sección: la pregunta que
                contesta es "¿esto es para mi hijo?", y una foto de un salón
                con gente distinta la contesta antes que tres párrafos.

                El dibujo se queda, chico, al lado del título. La foto dice
                quiénes; el dibujo marca de qué tarjeta se trata. */}
            {c.audience.points.map((p, i) => {
              const Figure = audienceIcons[i];
              const fotos = ["clase-apoyo-mesa", "nina-dibujando", "apoyo-en-mandalas"];
              const filo = ["var(--color-brand-40)", "var(--color-sky-40)", "var(--color-leaf-40)"][i];
              const tinta = ["text-brand-ink", "text-sky-ink", "text-leaf-ink"][i];
              return (
                <li
                  key={p.title}
                  className="card card-lift filo overflow-hidden rounded-[--radius-card] bg-paper"
                  style={{ "--filo": filo } as React.CSSProperties}
                >
                  <Foto
                    slug={fotos[i]}
                    locale={locale}
                    aspect="aspect-4/3"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="p-8">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className={tinta}>
                        <Figure className="h-9 w-9" />
                      </span>
                      <h3 className="text-xl">{p.title}</h3>
                    </div>
                    <p className="mt-3 text-ink-soft">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ══ Las tres clases ══════════════════════════════════════════════
          Ya no son tres tarjetas para mirar: son un mostrador. Se elige una,
          las otras bajan a mitad de precio y la cuenta de abajo se arma
          sola. Ver el descuento pasar delante de los ojos es lo que hace que
          una familia se lleve dos clases en vez de una. */}
      <section id="clases" className="relative scroll-mt-20 bg-sky-soft">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="titulo max-w-3xl text-4xl font-bold text-ink sm:text-5xl">
            {c.classes.title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-ink">
            {c.classes.lead}
          </p>

          <div className="mt-14">
            <ClassPicker
              items={pickerItems}
              locale={locale}
              labels={c.classes}
              registerHref={localePath(locale, "/register/apply")}
              financiacion={{
                href: localePath(locale, "/classes/financing"),
                texto: finTextos.button,
                ayuda: finTextos.buttonHelp,
              }}
            />
          </div>

          <p className="mt-8 rounded-2xl bg-paper px-6 py-5 font-bold text-brand-ink">
            {c.classes.support}
          </p>

          <p className="mt-6 text-ink">
            <span className="font-bold text-ink">{c.classes.whereLabel}:</span>{" "}
            {CLASS_DAY[locale]} · {ORG.classVenue.name}. {ORG.classVenue.street},{" "}
            {ORG.classVenue.city}, {ORG.classVenue.state} {ORG.classVenue.zip}
          </p>
        </div>
      </section>

      {/* ══ La obra ══════════════════════════════════════════════════════
          Va justo acá, entre "cuánto sale" y "danos dinero", porque es la
          prueba de las dos cosas. Ninguna frase que yo escriba convence
          tanto como seis cuadros hechos por los estudiantes.

          Son las mismas que estaban en el WordPress viejo, en 4000 píxeles,
          enterradas en páginas que nadie visita. */}
      <section className="paper-grain bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <h2 className="titulo max-w-3xl text-4xl font-bold sm:text-5xl">
                {c.gallery.title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg text-ink-soft">
                {c.gallery.lead}
              </p>
            </div>
            {/* En pantalla grande el botón va también arriba, a la derecha
                del título, que si no queda media franja vacía. */}
            <Link
              href={localePath(locale, "/store")}
              className="btn btn-linea tap hidden items-center rounded-full px-6 py-3 text-base font-bold lg:inline-flex"
            >
              {c.gallery.cta} <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3">
            {GALERIA.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <figure className="card-lift">
                  {/* Proporción fija para todas. Las piezas vienen en
                      tamaños distintos (hay una apaisada entre ocho
                      verticales) y en una rejilla eso deja huecos. Acá se
                      recortan parejas; la pieza entera se ve en la tienda. */}
                  <div className="aspect-4/3 overflow-hidden rounded-[--radius-card] border border-line bg-paper-warm">
                    <Image
                      src={`/galeria/${p.slug}.webp`}
                      alt={p.alt[locale]}
                      width={p.w}
                      height={p.h}
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-ink-soft">
                    {p.credito && (
                      <>
                        <span className="font-bold text-ink">
                          {c.gallery.byLabel} {p.credito}
                        </span>
                        {" · "}
                      </>
                    )}
                    {p.tecnica[locale]}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          {/* El paso siguiente, a la vista y del tamaño de un botón. Era un
              enlace de texto arriba a la derecha y pasaba desapercibido: la
              gente miraba los cuadros y no encontraba cómo llevarse uno. */}
          <div className="mt-12 flex justify-center">
            <Link
              href={localePath(locale, "/store")}
              className="btn btn-fuerte tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold"
            >
              {c.gallery.cta} <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ Donaciones ═══════════════════════════════════════════════════
          Las tres tarjetas ya no explican con párrafos: muestran las cosas.
          Pinceles, pomos, una guitarra y un traje dicen "materiales" más
          rápido que la palabra materiales.

          El texto no desaparece: sigue en la página para quien usa lector de
          pantalla. Un dibujo no se lee en voz alta, y una tarjeta que solo
          tiene dibujos es una tarjeta vacía para quien no ve. */}
      <section className="bg-brand-soft">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 className="titulo max-w-3xl text-4xl font-bold text-ink sm:text-5xl">
                {c.donate.title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg text-ink-soft">
                {c.donate.lead}
              </p>
            </div>
            <span aria-hidden="true" className="text-ink-soft">
              <IconHeart className="h-8 w-8" />
            </span>
          </div>

          {/* El dinero, moviéndose. */}
          <div className="coin-flow mt-12" aria-hidden="true">
            {COINS.map((delay, i) => (
              <span
                key={delay}
                className="coin"
                style={{ animationDelay: `${delay}s`, left: COIN_RESTING[i] }}
              >
                <IconCoin className="h-8 w-8" />
              </span>
            ))}
          </div>
          <p className="mt-3 text-center text-sm font-semibold uppercase tracking-[0.16em] text-ink-soft">
            {c.donate.flowLabel}
          </p>

          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {c.donate.uses.map((u, i) => {
              return (
                <li
                  key={u.title}
                  className="rounded-[--radius-card] card bg-paper p-8"
                >
                  <h3 className="text-xl text-ink">{u.title}</h3>

                  {/* Los dibujos van en una fila que no se parte. Materiales
                      lleva cuatro y los otros tres: si se dejan sueltos, los
                      cuatro se cortan en 3+1 y esa tarjeta parece rota al
                      lado de las otras dos. */}
                  <div
                    aria-hidden="true"
                    className="mt-6 flex items-center justify-start gap-3 text-ink-soft"
                  >
                    {useIcons[i].map((Icon, j) => (
                      <Icon key={j} className="h-9 w-9 shrink-0 drop-shadow-sm" />
                    ))}
                  </div>

                  {/* Lo que ven los dibujos, dicho en palabras para quien no
                      los ve. */}
                  <p className="sr-only">{u.body}</p>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 rounded-2xl card bg-paper px-6 py-5">
            {c.donate.receipt}
          </p>

          {/* Seguirnos deja de ser una frase y pasa a ser tres botones. Lo
              que se pide con un verbo se hace con un botón. */}
          <div className="mt-8 rounded-2xl card bg-paper p-6">
            <p className="text-lg font-bold text-ink">{c.donate.followTitle}</p>
            <p className="mt-1 text-ink-soft">{c.donate.follow}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={ORG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linea tap inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-base font-bold transition-transform hover:scale-[1.03]"
              >
                <IconInstagram className="h-5 w-5" />
                Instagram
              </a>
              <a
                href={ORG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linea tap inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-base font-bold transition-transform hover:scale-[1.03]"
              >
                <IconFacebook className="h-5 w-5" />
                Facebook
              </a>
              <Link
                href={localePath(locale, "/blog")}
                className="btn btn-linea tap inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-base font-bold transition-transform hover:scale-[1.03]"
              >
                <IconBlog className="h-5 w-5" />
                {c.nav.blog}
              </Link>
            </div>
          </div>

          <Link
            href={localePath(locale, "/donate")}
            className="btn btn-fuerte tap mt-10 inline-flex items-center rounded-full px-8 py-4 text-base font-bold transition-transform hover:scale-[1.03]"
          >
            {c.donate.cta}
          </Link>
        </div>
      </section>

      {/* ══ Tienda y voluntariado ════════════════════════════════════════
          Antes eran dos párrafos con un enlace. Ahora la tienda muestra
          cuadros y el voluntariado muestra manos: las dos cosas se entienden
          sin leer, que es como se miran estas dos tarjetas de verdad. */}
      <section className="paper-grain bg-paper-warm">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-24 sm:px-6 md:grid-cols-2">
          <article className="card card-lift overflow-hidden rounded-[--radius-card] bg-paper">
            {/* La pared de la galería. Antes eran tres marcos dibujados;
                ahora son tres cuadros de verdad. Van con `aria-hidden`
                porque la galería de arriba ya los describe uno por uno: que
                un lector de pantalla lea la misma obra dos veces es ruido,
                no accesibilidad. */}
            <div className="gallery-wall flex items-center justify-center gap-3 px-8 pb-8 pt-10 sm:gap-4" aria-hidden="true">
              {OBRA_TIENDA.map((slug, i) => {
                const p = OBRA.find((x) => x.slug === slug)!;
                const tilt = ["-rotate-3", "", "rotate-3"][i];
                const size = i === 1 ? "w-32 sm:w-40" : "w-24 sm:w-28";
                return (
                  <span
                    key={slug}
                    className={`${tilt} ${size} block overflow-hidden rounded-lg border-4 border-paper shadow-lg`}
                  >
                    <Image
                      src={`/obra/${p.slug}.webp`}
                      alt=""
                      width={p.w}
                      height={p.h}
                      sizes="200px"
                      className="h-full w-full object-cover"
                    />
                  </span>
                );
              })}
            </div>

            <div className="p-10 pt-8">
              <h2 className="titulo text-3xl font-bold sm:text-4xl">{c.store.title}</h2>
              <p className="mt-4 text-lg text-ink-soft">{c.store.lead}</p>

              <p className="mt-5 flex items-start gap-3 font-bold text-brand-ink">
                <span aria-hidden="true">
                  <IconTag className="mt-0.5 h-7 w-7" />
                </span>
                {c.store.note}
              </p>

              <Link
                href={localePath(locale, "/store")}
                className="btn btn-suave tap mt-8 inline-flex items-center rounded-full px-7 py-3.5 text-base font-bold"
              >
                {c.store.cta} <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </article>

          <article className="card card-lift overflow-hidden rounded-[--radius-card] bg-paper">
            {/* Una foto de un grupo de teatro en vez del dibujo grande que
                iba acá: el voluntariado es estar en un salón con gente, y
                eso lo dice mejor una foto. */}
            <Foto
              slug="teatro-con-tubos"
              locale={locale}
              aspect="aspect-16/10"
              sizes="(min-width: 768px) 50vw, 100vw"
            />

            <div className="p-10 pt-8">
              <h2 className="titulo text-3xl font-bold sm:text-4xl">{c.volunteer.title}</h2>
              <p className="mt-4 text-lg text-ink-soft">{c.volunteer.lead}</p>

              <ul className="mt-6 space-y-4">
                {c.volunteer.points.map((point, i) => {
                  const Icon = [IconClock, IconCertificate, IconHelpingHands][i];
                  return (
                    <li key={point} className="flex items-center gap-3 font-semibold">
                      <span aria-hidden="true" className="shrink-0">
                        <Icon className="h-9 w-9" />
                      </span>
                      {point}
                    </li>
                  );
                })}
              </ul>

              <Link
                href={localePath(locale, "/volunteer")}
                className="btn btn-teatro tap mt-8 inline-flex items-center rounded-full px-7 py-3.5 text-base font-bold"
              >
                {c.volunteer.cta} <span aria-hidden="true" className="ml-2">→</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <Banda tono="leaf" titulo={c.closing.title} texto={c.closing.body}>
        <a
          href="#clases"
          className="btn btn-fuerte tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold"
        >
          {c.closing.primary}
        </a>
        <a
          href={ORG.phoneHref}
          className="btn btn-linea tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold"
        >
          {c.closing.call} · {ORG.phone}
        </a>
      </Banda>
    </>
  );
}
