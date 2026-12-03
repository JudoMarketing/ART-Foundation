import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localePath, LOCALES, type Locale } from "@/lib/i18n";
import { p } from "@/content/pages";
import {
  ARTICULOS,
  FOTOS_BLOG,
  articulo,
  fechaLarga,
  type Bloque,
  type Tono,
} from "@/content/blog";
import { ORG } from "@/content/site";
import TarjetaArticulo from "@/components/TarjetaArticulo";
import Banda from "@/components/Banda";
import { t } from "@/content/copy";
import { JsonLd, articuloLd, migas } from "@/lib/datos-estructurados";

/**
 * Un artículo del blog.
 *
 * Se generan todos en la compilación: son seis textos que no cambian entre
 * una visita y otra, así que no hay nada que calcular cuando alguien entra.
 */

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    ARTICULOS.map((a) => ({ locale, slug: a.slug })),
  );
}

// Un artículo que no está en la lista es un 404, no una página vacía.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const a = articulo(slug);
  if (!a) return {};
  const v = a[locale];
  const ruta = `/blog/${a.slug}`;
  const foto = a.portada ? FOTOS_BLOG[a.portada] : null;

  return {
    title: v.titulo,
    description: v.resumen,
    alternates: {
      canonical: localePath(locale, ruta),
      languages: {
        en: localePath("en", ruta),
        es: localePath("es", ruta),
        "x-default": localePath("en", ruta),
      },
    },
    openGraph: {
      type: "article",
      title: v.titulo,
      description: v.resumen,
      publishedTime: a.fecha,
      siteName: ORG.shortName,
      locale: locale === "es" ? "es_US" : "en_US",
      images: foto
        ? [
            {
              url: `/blog/${a.portada}.webp`,
              width: foto.w,
              height: foto.h,
              alt: foto.alt[locale],
            },
          ]
        : [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

const FONDO: Record<Tono, string> = {
  brand: "bg-brand-soft",
  sky: "bg-sky-soft",
  leaf: "bg-leaf-soft",
};
const TRAMA: Record<Tono, string> = {
  brand: "trama-teatro",
  sky: "trama-musica",
  leaf: "trama-pintura",
};
const ROTULO: Record<Tono, string> = {
  brand: "text-brand-ink",
  sky: "text-sky-ink",
  leaf: "text-leaf-ink",
};

function Pieza({ b, locale }: { b: Bloque; locale: Locale }) {
  if (b.t === "h") {
    return b.n === 2 ? (
      <h2 className="mt-12 text-3xl sm:text-4xl">{b.text}</h2>
    ) : (
      <h3 className="mt-9 font-[family-name:var(--font-body)] text-xl font-bold tracking-normal">
        {b.text}
      </h3>
    );
  }

  /* El HTML de los párrafos viene reducido de antemano a negrita, cursiva y
     enlaces (ver `content/blog.ts`). No llega nada de un visitante. */
  if (b.t === "p") {
    return (
      <p
        className="mt-5 text-lg leading-relaxed text-ink-soft"
        dangerouslySetInnerHTML={{ __html: b.html }}
      />
    );
  }

  if (b.t !== "fotos") {
    const Lista = b.t;
    return (
      <Lista
        className={`mt-5 space-y-2.5 pl-6 text-lg leading-relaxed text-ink-soft ${
          b.t === "ul" ? "list-disc" : "list-decimal"
        } marker:text-brand-ink`}
      >
        {b.items.map((it, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: it }} />
        ))}
      </Lista>
    );
  }

  /* Las fotos, en una cuadrícula que se sale un poco del ancho del texto. Las
     del recital son verticales de teléfono: se recortan a 4:5 para que una
     sola no ocupe la pantalla entera. */
  return (
    <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:-mx-16">
      {b.fotos.map((slug) => {
        const f = FOTOS_BLOG[slug];
        if (!f) return null;
        return (
          <li
            key={slug}
            className="relative aspect-4/5 overflow-hidden rounded-[--radius-card] bg-paper-warm"
          >
            <Image
              src={`/blog/${slug}.webp`}
              alt={f.alt[locale]}
              fill
              sizes="(min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}

export default async function ArticuloPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const a = articulo(slug);
  if (!a) notFound();

  const c = p(locale).blog;
  const v = a[locale];
  const portada = a.portada ? FOTOS_BLOG[a.portada] : null;
  const otros = ARTICULOS.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <article>
      <header className={`relative isolate overflow-hidden ${FONDO[a.tono]}`}>
        <div aria-hidden="true" className={`trama ${TRAMA[a.tono]} text-paper`} />
        <div className="relative mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <Link
            href={localePath(locale, "/blog")}
            className={`rotulo underline-grow ${ROTULO[a.tono]}`}
          >
            <span aria-hidden="true">← </span>
            {c.backCta}
          </Link>
          <h1 className="mt-6 text-4xl sm:text-5xl">{v.titulo}</h1>
          <p className="mt-6 text-ink-soft">
            {v.autor && (
              <>
                {c.byLabel} <span className="font-bold text-ink">{v.autor}</span>
                <span aria-hidden="true"> · </span>
              </>
            )}
            <time dateTime={a.fecha}>{fechaLarga(a.fecha, locale)}</time>
            <span aria-hidden="true"> · </span>
            {c.minutes.replace("{n}", String(v.minutos))}
          </p>
        </div>
      </header>

      <div className="prose mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6">
        {portada && a.portada && (
          <Image
            src={`/blog/${a.portada}.webp`}
            alt={portada.alt[locale]}
            width={portada.w}
            height={portada.h}
            sizes="(min-width: 768px) 48rem, 100vw"
            priority
            className="card mb-6 aspect-16/10 w-full rounded-[--radius-card] object-cover"
          />
        )}
        {v.bloques.map((b, i) => (
          <Pieza key={i} b={b} locale={locale} />
        ))}
      </div>

      <aside className="border-t border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="titulo text-3xl sm:text-4xl">{c.moreTitle}</h2>
          <ul className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {otros.map((x) => (
              <li key={x.slug}>
                <TarjetaArticulo
                  a={x}
                  locale={locale}
                  leer={c.readCta}
                  minutos={c.minutes}
                />
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <Banda tono="leaf" titulo={t(locale).closing.title} texto={t(locale).closing.body}>
        <Link
          href={`${localePath(locale, "/classes")}#clases`}
          className="btn btn-fuerte tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold"
        >
          {t(locale).closing.primary}
        </Link>
        <Link
          href={localePath(locale, "/donate")}
          className="btn btn-linea tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold"
        >
          {t(locale).hero.secondary}
        </Link>
      </Banda>

      <JsonLd
        data={[
          articuloLd(a, locale),
          migas(locale, [
            { nombre: "Blog", ruta: "/blog" },
            { nombre: v.titulo, ruta: `/blog/${a.slug}` },
          ]),
        ]}
      />
    </article>
  );
}
