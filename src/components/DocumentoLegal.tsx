import type { Locale } from "@/lib/i18n";
import type { Seccion } from "@/content/legal";

/**
 * Un documento largo, igual para todos: privacidad y accesibilidad.
 *
 * El índice de arriba no es un adorno. En un documento largo, poder saltar a
 * la sección que importa es la diferencia entre leerlo y no leerlo, y para
 * quien usa lector de pantalla, entre veinte segundos y cuatro minutos.
 */
export default function DocumentoLegal({
  locale,
  titulo,
  version,
  secciones,
}: {
  locale: Locale;
  titulo: string;
  version: string;
  secciones: Seccion[];
}) {
  const es = locale === "es";

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-4xl sm:text-5xl">{titulo}</h1>
      <p className="mt-4 text-ink-soft">
        {es ? "Versión" : "Version"} {version}
      </p>

      <nav
        aria-label={es ? "Contenido" : "Contents"}
        className="mt-10 rounded-[--radius-card] border border-line bg-paper-warm p-6"
      >
        <h2 className="font-[family-name:var(--font-body)] text-lg font-semibold tracking-normal">
          {es ? "Contenido" : "Contents"}
        </h2>
        <ol className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {secciones.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="link text-sm">
                {i + 1}. {s[locale].title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-14">
        {secciones.map((s, i) => (
          <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
            <h2 className="text-3xl">
              <span className="text-brand-ink">{i + 1}.</span> {s[locale].title}
            </h2>
            {s[locale].body.map((p, j) => (
              <p key={j} className="mt-4 leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
