import type { Locale } from "@/lib/i18n";
import { faq, FAQ_TITULO } from "@/content/faq";
import { JsonLd, preguntas } from "@/lib/datos-estructurados";

/**
 * Las preguntas frecuentes, en pantalla y en datos estructurados a la vez.
 *
 * Cada pregunta es un `<details>`: se abre y se cierra sin una línea de
 * JavaScript, funciona con teclado sin que haya que programarlo, y un lector
 * de pantalla anuncia solo si está abierta o cerrada. Las respuestas están
 * siempre en el HTML, cerradas o no, así que un buscador las lee todas.
 */
export default function Preguntas({ locale }: { locale: Locale }) {
  const lista = faq(locale);

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <h2 className="titulo text-4xl sm:text-5xl">{FAQ_TITULO[locale]}</h2>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {lista.map((x) => (
            <details key={x.q} className="group">
              <summary className="tap flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {x.q}
                <span
                  aria-hidden="true"
                  className="ficha h-9 w-9 text-xl font-normal text-brand-deep transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-12 text-lg leading-relaxed text-ink-soft">{x.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={preguntas(lista)} />
    </section>
  );
}
