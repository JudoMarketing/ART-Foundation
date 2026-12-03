import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { p } from "@/content/pages";
import { t } from "@/content/copy";
import { FL_DISCLOSURE, ORG, formatPrice } from "@/content/site";
import {
  IconBlog,
  IconBrushes,
  IconCoin,
  IconCoinHand,
  IconCostume,
  IconFacebook,
  IconGuitarBody,
  IconInstagram,
  IconPaintTube,
  IconSpark,
  IconTent,
  IconTicket,
  IconTree,
  IconVan,
} from "@/components/ArtIcons";
import Foto from "@/components/Foto";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import { localePath } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = p(locale as Locale);
  return {
    title: c.donate.metaTitle,
    description: c.donate.metaDesc,
    alternates: alternatesFor(locale as Locale, "/donate"),
  };
}

const COINS = [0, 1.2, 2.4, 3.6, 4.8];
const COIN_RESTING = ["6%", "26%", "46%", "66%", "86%"];

export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const c = p(locale).donate;
  const home = t(locale);

  const useIcons = [
    [IconBrushes, IconPaintTube, IconGuitarBody, IconCostume],
    [IconVan, IconTent, IconTree],
    [IconTicket, IconCoinHand, IconSpark],
  ];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="brand" foto="entrega-de-cuadro" locale={locale}>
        <div className="mb-8 flex flex-wrap gap-3">
          <Link href={`${localePath(locale, "/contact")}?topic=donation#escribir`} className="btn btn-fuerte tap inline-flex items-center rounded-full px-7 py-4 text-base font-bold">
            {c.formCta}
          </Link>
          <a href={ORG.phoneHref} className="btn btn-linea tap inline-flex items-center rounded-full px-7 py-4 text-base font-bold">
            {c.callCta}
          </a>
        </div>
        <div className="coin-flow max-w-3xl" aria-hidden="true">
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
      </PageHero>

      {/* Los montos, cada uno con lo que compra.
          Un botón que dice "$25" no le dice nada a nadie. Uno que dice "$25:
          pintura y pinceles para un estudiante, un mes" convierte una cifra
          abstracta en una cosa que existe. */}
      <section className="paper-grain bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="titulo text-4xl font-bold sm:text-5xl">{c.amountsTitle}</h2>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Cuatro montos en cuatro tintes pastel distintos, cada cifra de
                su propio color. Ese arcoíris hacía que las cuatro cifras
                compitieran entre sí en vez de leerse en orden de menor a
                mayor, que es como se elige un monto.

                Ahora las cuatro tarjetas son iguales y lo único de color es
                la cifra, siempre en el magenta de la marca. Se leen como una
                escala, no como cuatro opciones sueltas. */}
            {c.amounts.map((a) => (
              <li key={a.amount} className="flex">
                {/* La tarjeta entera lleva al formulario con el monto ya
                    puesto. Antes era un cartel: mostraba cuatro cifras y no
                    se podía hacer nada con ninguna. */}
                <Link
                  href={`${localePath(locale, "/contact")}?topic=donation&amount=${a.amount / 100}#escribir`}
                  className="card card-lift flex w-full flex-col rounded-[--radius-card] bg-paper p-7"
                >
                  <span className="font-display text-5xl text-brand-ink">
                    {formatPrice(a.amount, locale)}
                  </span>
                  <span className="mt-4 block text-ink-soft">{a.buys}</span>
                  <span className="btn btn-suave mt-auto inline-flex self-start rounded-full px-5 py-2.5 text-sm font-bold [margin-block-start:1.5rem]">
                    {c.amountCta.replace("{amount}", formatPrice(a.amount, locale))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-ink-soft">{c.amountsNote}</p>
        </div>
      </section>

      {/* A dónde va: los mismos tres destinos de la portada, con sus
          dibujos. Se repite a propósito, quien llega directo a esta página
          desde Google no vio la portada. */}
      <section className="bg-sky-soft">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="titulo text-4xl font-bold text-ink sm:text-5xl">{c.usesTitle}</h2>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {home.donate.uses.map((u, i) => {
              return (
                <li
                  key={u.title}
                  className="rounded-[--radius-card] card bg-paper p-8"
                >
                  <h3 className="text-xl text-ink">{u.title}</h3>
                  <div
                    aria-hidden="true"
                    className="mt-6 flex items-center justify-start gap-3 text-ink-soft"
                  >
                    {useIcons[i].map((Icon, j) => (
                      <Icon key={j} className="h-8 w-8 shrink-0" />
                    ))}
                  </div>
                  <p className="mt-5 text-ink-soft">{u.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tres estudiantes con el cuadro que terminaron. Va justo después de
          "a dónde va tu dinero" y antes de cómo donar: es la respuesta a la
          pregunta anterior, dicha sin una sola palabra. */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Foto
            slug="manos-pintando-circulos"
            locale={locale}
            aspect="aspect-16/9"
            className="card rounded-[--radius-card]"
            sizes="(min-width: 1024px) 72rem, 100vw"
          />
        </div>
      </section>

      {/* Cómo donar hoy. No hay cobro con tarjeta en el sitio, así que el
          camino es dejar la intención y que la fundación llame. Se dice cómo
          es, sin prometer lo que todavía no está. */}
      <section className="relative bg-brand-soft">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="card rounded-[--radius-card] bg-paper p-8 sm:p-10">
            <h2 className="titulo text-3xl sm:text-4xl">{c.howTitle}</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink-soft">{c.howBody}</p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`${localePath(locale, "/contact")}?topic=donation#escribir`}
                className="btn btn-fuerte tap inline-flex items-center rounded-full px-8 py-4 text-base font-bold"
              >
                {c.formCta}
              </Link>
              <a
                href={ORG.phoneHref}
                className="btn btn-linea tap inline-flex items-center rounded-full px-8 py-4 text-base font-bold"
              >
                {c.callCta} · {ORG.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lo legal. El aviso de Florida es obligatorio y va tal cual: es texto
          de ley, no se traduce ni se resume. */}
      <section className="paper-grain bg-paper-warm">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="titulo text-3xl font-bold sm:text-4xl">{c.receiptTitle}</h2>
          <p className="mt-5 max-w-3xl text-lg text-ink-soft">{home.donate.receipt}</p>

          <p className="mt-4 font-semibold">
            {ORG.taxStatus} · {home.footer.registrationLabel} {ORG.flRegistration}
          </p>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {FL_DISCLOSURE}
          </p>

          <div className="mt-10">
            <p className="text-lg font-bold">{home.donate.followTitle}</p>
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
                {home.nav.blog}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
