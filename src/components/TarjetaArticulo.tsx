import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { FOTOS_BLOG, fechaLarga, type Articulo, type Tono } from "@/content/blog";
import { IconBlog } from "@/components/ArtIcons";

/**
 * La tarjeta de un artículo, en el índice del blog y en "Sigue leyendo".
 *
 * Toda la tarjeta es un solo enlace. Antes de decidirlo así se pensó en
 * poner un botón "Leer" adentro, y es peor: quien navega con teclado tiene
 * que pasar por dos paradas que van al mismo lugar, y quien toca con el dedo
 * tiene que acertarle a un botón chico cuando podría tocar en cualquier parte.
 *
 * Los artículos sin foto propia no llevan una de banco de imágenes. Llevan un
 * bloque del tinte de su tema con la trama de la marca, que es lo mismo que
 * hace la cabecera de cada página.
 */

const FONDO: Record<Tono, string> = {
  brand: "bg-brand-20",
  sky: "bg-sky-20",
  leaf: "bg-leaf-20",
};
const TRAMA: Record<Tono, string> = {
  brand: "trama-teatro",
  sky: "trama-musica",
  leaf: "trama-pintura",
};

export default function TarjetaArticulo({
  a,
  locale,
  leer,
  minutos,
}: {
  a: Articulo;
  locale: Locale;
  leer: string;
  minutos: string;
}) {
  const v = a[locale];
  const foto = a.portada ? FOTOS_BLOG[a.portada] : null;

  return (
    <Link
      href={localePath(locale, `/blog/${a.slug}`)}
      className="card card-lift group flex h-full flex-col overflow-hidden rounded-[--radius-card] bg-paper"
    >
      <span className={`relative block aspect-16/10 overflow-hidden ${FONDO[a.tono]}`}>
        {foto && a.portada ? (
          <Image
            src={`/blog/${a.portada}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <>
            <span aria-hidden="true" className={`trama ${TRAMA[a.tono]} text-paper`} />
            <span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center"
            >
              <IconBlog className="h-14 w-14" />
            </span>
          </>
        )}
      </span>

      <span className="flex flex-1 flex-col p-6">
        <span className="text-sm text-ink-soft">
          <time dateTime={a.fecha}>{fechaLarga(a.fecha, locale)}</time>
          <span aria-hidden="true"> · </span>
          {minutos.replace("{n}", String(v.minutos))}
        </span>
        <span className="mt-3 block font-display text-2xl leading-snug text-ink">
          {v.titulo}
        </span>
        <span className="mt-3 block text-ink-soft">{v.resumen}</span>
        <span className="underline-grow mt-auto inline-block self-start pt-5 font-bold text-brand-ink">
          {leer} <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}
