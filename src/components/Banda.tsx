/**
 * La franja de cierre.
 *
 * Quien llegó al final de una página ya leyó todo y está decidiendo. Antes
 * las páginas terminaban en un párrafo o en la lista de redes, y después
 * venía el pie: la persona tenía que volver a subir a buscar el botón. Ahora
 * cada página termina diciendo qué se puede hacer, con un botón que lo hace.
 *
 * Va centrada y con la trama de la marca para que se lea como un cierre y no
 * como una sección más. Nunca en rosa: el pie ya es rosa, y dos franjas del
 * mismo color pegadas se leen como una sola.
 */

const FONDO = { sky: "bg-sky-soft", leaf: "bg-leaf-soft" } as const;
const TRAMA = { sky: "trama-musica", leaf: "trama-pintura" } as const;

export default function Banda({
  tono = "leaf",
  titulo,
  texto,
  children,
}: {
  tono?: keyof typeof FONDO;
  titulo: string;
  texto?: string;
  /** Los botones. El primero es la acción; el segundo, la salida alternativa. */
  children: React.ReactNode;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${FONDO[tono]}`}>
      <div aria-hidden="true" className={`trama ${TRAMA[tono]} text-paper`} />
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-24">
        <h2 className="titulo titulo-centro text-4xl sm:text-5xl">{titulo}</h2>
        {texto && (
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">{texto}</p>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-3">{children}</div>
      </div>
    </section>
  );
}
