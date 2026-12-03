import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { p } from "@/content/pages";
import { ARTICULOS } from "@/content/blog";
import { ORG } from "@/content/site";
import { IconFacebook, IconInstagram } from "@/components/ArtIcons";
import PageHero from "@/components/PageHero";
import TarjetaArticulo from "@/components/TarjetaArticulo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = p(locale as Locale);
  return {
    title: c.blog.metaTitle,
    description: c.blog.metaDesc,
    alternates: alternatesFor(locale as Locale, "/blog"),
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const c = p(locale).blog;

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        tone="paper"
        foto="dos-recortando"
        locale={locale}
      />

      {/* Los artículos que la fundación ya tenía publicados, del más nuevo al
          más viejo. Estuvo vacío mientras no se migraron, con un cartel que
          decía que venían en camino. Un blog que promete es peor que uno que
          no existe: ahora hay qué leer. */}
      <section className="paper-grain bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICULOS.map((a) => (
              <li key={a.slug}>
                <TarjetaArticulo
                  a={a}
                  locale={locale}
                  leer={c.readCta}
                  minutos={c.minutes}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sky-soft">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="titulo text-3xl sm:text-4xl">{c.followTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{c.followBody}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={ORG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linea tap inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-base font-bold"
            >
              <IconInstagram className="h-5 w-5" />
              Instagram
            </a>
            <a
              href={ORG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linea tap inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-base font-bold"
            >
              <IconFacebook className="h-5 w-5" />
              Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
