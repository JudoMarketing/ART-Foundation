import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { p } from "@/content/pages";
import { CLASSES, CLASS_DAY, ORG } from "@/content/site";
import { CLASS_ICONS, IconFacebook, IconInstagram } from "@/components/ArtIcons";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { contacto } from "@/content/contacto";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = p(locale as Locale);
  return {
    title: c.contact.metaTitle,
    description: c.contact.metaDesc,
    alternates: alternatesFor(locale as Locale, "/contact"),
  };
}

function hour(hhmm: string, locale: Locale) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(2000, 0, 1, h, m);
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

function mapUrl(street: string, city: string, state: string, zip: string) {
  return `https://maps.google.com/?q=${encodeURIComponent(`${street}, ${city}, ${state} ${zip}`)}`;
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const c = p(locale).contact;
  const cf = contacto(locale);

  return (
    <>
      {/* El teléfono y el correo van EN la cabecera, no más abajo.
          Quien entra a "Contacto" viene a hacer una sola cosa; hacérsela
          bajar media pantalla es hacerla esperar por nada. */}
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} tone="sky" foto="grupo-con-bolsas" locale={locale}>
        {/* Las dos formas de hablar con la fundación, una al lado de la
            otra: llamar, o escribir en el formulario de abajo. El correo
            queda como texto, para quien prefiere su propio programa. */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={ORG.phoneHref}
            className="btn btn-fuerte tap inline-flex items-center rounded-full px-7 py-4 text-lg font-bold"
          >
            {c.callTitle} · {ORG.phone}
          </a>
          <a
            href="#escribir"
            className="btn btn-linea tap inline-flex items-center rounded-full px-7 py-4 text-lg font-bold"
          >
            {c.formCta}
          </a>
        </div>
        <p className="mt-5 text-ink-soft">
          {c.extLabel} {ORG.phoneExt}
          <span aria-hidden="true"> · </span>
          {c.emailLabel}{" "}
          <a href={`mailto:${ORG.email}`} className="link break-all">
            {ORG.email}
          </a>
        </p>
      </PageHero>

      {/* El formulario. Va antes que las direcciones: quien entra a
          "Contacto" viene a decir algo, y el mapa lo busca después. */}
      <section id="escribir" className="scroll-mt-24 bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="titulo text-4xl sm:text-5xl">{cf.title}</h2>
          <p className="mb-8 mt-4 text-lg text-ink-soft">{cf.lead}</p>
          <ContactForm locale={locale} />
        </div>
      </section>

      {/* Las dos direcciones, con la de las clases primero y marcada.
          Son distintas, y equivocarse un sábado a la mañana cuesta media
          hora de auto con un niño en el asiento de atrás. */}
      <section className="paper-grain bg-paper-warm">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <article className="card card-lift rounded-[--radius-card] bg-paper p-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-ink">
              {c.venueTitle} · {CLASS_DAY[locale]}
            </p>
            <p className="mt-3 font-display text-2xl font-bold">{ORG.classVenue.name}</p>
            <p className="text-ink-soft">{ORG.classVenue.detail}</p>
            <address className="mt-4 not-italic text-lg">
              {ORG.classVenue.street}
              <br />
              {ORG.classVenue.city}, {ORG.classVenue.state} {ORG.classVenue.zip}
            </address>
            <p className="mt-4 font-semibold">{c.venueNote}</p>
            <a
              href={mapUrl(
                ORG.classVenue.street,
                ORG.classVenue.city,
                ORG.classVenue.state,
                ORG.classVenue.zip,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-grow mt-6 inline-block font-bold text-brand-ink"
            >
              {c.mapCta} →
            </a>
          </article>

          <article className="card card-lift rounded-[--radius-card] bg-paper p-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">
              {c.officeTitle}
            </p>
            <address className="mt-3 not-italic text-lg">
              {ORG.office.street}
              <br />
              {ORG.office.city}, {ORG.office.state} {ORG.office.zip}
            </address>
            <p className="mt-4 text-ink-soft">{c.officeNote}</p>
            <a
              href={mapUrl(
                ORG.office.street,
                ORG.office.city,
                ORG.office.state,
                ORG.office.zip,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-grow mt-6 inline-block font-bold text-sky-ink"
            >
              {c.mapCta} →
            </a>
          </article>
        </div>
      </section>

      {/* El horario, con el icono de cada clase. */}
      <section className="bg-sky-soft">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="titulo text-4xl font-bold text-ink sm:text-5xl">{c.hoursTitle}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {CLASSES.map((k) => {
              const Icon = CLASS_ICONS[k.id];
              return (
                <li
                  key={k.id}
                  className="icon-play flex items-center gap-4 rounded-[--radius-card] card bg-paper px-6 py-5"
                >
                  <span aria-hidden="true" className="text-ink">
                    <Icon className="h-8 w-8" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold">{k[locale].name}</span>
                    <span className="text-ink-soft">
                      <time>{hour(k.start, locale)}</time>
                      <span aria-hidden="true"> – </span>
                      <time>{hour(k.end, locale)}</time>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="paper-grain bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="titulo text-3xl font-bold sm:text-4xl">{c.followTitle}</h2>
          <div className="mt-7 flex flex-wrap gap-3">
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
          </div>
        </div>
      </section>
    </>
  );
}
