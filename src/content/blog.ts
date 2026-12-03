import type { Locale } from "@/lib/i18n";
import datos from "./articulos.json";

/**
 * Los artículos del blog.
 *
 * Son los que la fundación ya tenía publicados en su WordPress, en inglés y
 * en español, traídos tal cual los escribieron sus autores. No se reescribió
 * ni se resumió nada: son textos firmados, y un texto firmado no se edita por
 * detrás de quien lo firmó.
 *
 * ── Lo que NO se trajo, y por qué ─────────────────────────────────────────
 *
 * "How art transforms us" empieza diciendo que el contenido fue tomado de la
 * American Psychological Association. Es un artículo de otro, republicado.
 * Copiarlo a un sitio nuevo es volver a publicar algo que no es de la
 * fundación, así que se quedó afuera. Su dirección vieja redirige al índice
 * del blog. Si la fundación tiene permiso escrito de la APA, se agrega.
 *
 * Tampoco vinieron las portadas con foto de banco de imágenes (el corazón de
 * rompecabezas, la mujer pintando). Las fotos que sí están son de las clases
 * y del recital de la propia fundación.
 *
 * ── De dónde sale el texto ────────────────────────────────────────────────
 *
 * `articulos.json` lo genera un guion a partir de la API del WordPress. El
 * HTML original venía con estilos en línea, `<span>` vacíos y saltos hechos a
 * fuerza de `&nbsp;`. El guion lo reduce a bloques (párrafo, subtítulo,
 * lista, fotos) y dentro de un párrafo deja pasar solo negrita, cursiva y
 * enlaces. Por eso es seguro pintar ese HTML directo: no trae nada más.
 *
 * Cuando exista el panel (fase 5), los artículos nuevos se escriben ahí y
 * este archivo pasa a ser el archivo histórico.
 */

export type Bloque =
  | { t: "p"; html: string }
  | { t: "h"; n: number; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "fotos"; fotos: string[] };

export type Tono = "brand" | "sky" | "leaf";

export type Version = {
  titulo: string;
  autor: string | null;
  resumen: string;
  minutos: number;
  bloques: Bloque[];
};

export type Articulo = {
  /** El mismo en los dos idiomas, para que el cambio de idioma no se pierda. */
  slug: string;
  /** `AAAA-MM-DD`, la fecha en que la fundación lo publicó. */
  fecha: string;
  tono: Tono;
  /** Foto de portada, de `FOTOS_BLOG`. `null` cuando no hay una propia. */
  portada: string | null;
  /** Las direcciones que tenía en el WordPress. De acá salen las 301. */
  viejo: { en: string; es: string };
  en: Version;
  es: Version;
};

export const ARTICULOS = datos as Articulo[];

export function articulo(slug: string): Articulo | undefined {
  return ARTICULOS.find((a) => a.slug === slug);
}

export function fechaLarga(fecha: string, locale: Locale): string {
  // Mediodía UTC: sin eso, en Miami el día 11 se pinta como día 10.
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T12:00:00Z`));
}

/**
 * Las fotos que acompañan a los artículos, con su descripción.
 *
 * En el WordPress todas tenían `alt=""`. Acá cada una dice lo que se ve, en
 * los dos idiomas y sin nombrar a nadie: varias muestran a menores.
 */
export type FotoBlog = { w: number; h: number; alt: { en: string; es: string } };

export const FOTOS_BLOG: Record<string, FotoBlog> = {
  "calabaza-de-lunares": {
    w: 673,
    h: 895,
    alt: {
      en: "An instructor in a black apron leans over the table while a student paints a pumpkin with pink dots.",
      es: "Una instructora con delantal negro se inclina sobre la mesa mientras una estudiante pinta una calabaza de lunares rosados.",
    },
  },
  "mesa-larga-de-mandalas": {
    w: 689,
    h: 917,
    alt: {
      en: "A long table covered in turquoise paper where a group of students paints mandalas.",
      es: "Una mesa larga cubierta de papel turquesa donde un grupo de estudiantes pinta mandalas.",
    },
  },
  "pincel-sobre-acuarela": {
    w: 671,
    h: 895,
    alt: {
      en: "A hand holds a fine brush over a watercolor in blue, red and purple.",
      es: "Una mano sostiene un pincel fino sobre una acuarela en azul, rojo y morado.",
    },
  },
  "girasoles-en-acuarela": {
    w: 656,
    h: 873,
    alt: {
      en: "Two watercolor sunflowers in progress on a black table, next to open paint sets.",
      es: "Dos girasoles en acuarela a medio pintar sobre una mesa negra, junto a cajas de pintura abiertas.",
    },
  },
  "calabaza-rosa": {
    w: 671,
    h: 895,
    alt: {
      en: "Four people lean in around a pumpkin painted bright pink.",
      es: "Cuatro personas se inclinan alrededor de una calabaza pintada de rosado intenso.",
    },
  },
  "mesa-con-acuarelas": {
    w: 525,
    h: 394,
    alt: {
      en: "Students and an instructor at a table with watercolor sets and brushes.",
      es: "Estudiantes y una instructora en una mesa con acuarelas y pinceles.",
    },
  },
  "ensayo-de-teatro": {
    w: 402,
    h: 534,
    alt: {
      en: "A theatre instructor in a wheelchair raises one arm in the middle of a rehearsal.",
      es: "Un instructor de teatro en silla de ruedas levanta un brazo en pleno ensayo.",
    },
  },
  "recital-elenco-en-escena": {
    w: 1200,
    h: 1243,
    alt: {
      en: "The cast on stage under red light, waving colored scarves. One of the performers uses a wheelchair.",
      es: "El elenco en el escenario bajo una luz roja, agitando pañuelos de colores. Uno de los intérpretes usa silla de ruedas.",
    },
  },
  "teatro-en-circulo": {
    w: 391,
    h: 520,
    alt: {
      en: "Students and instructors sit in a circle of chairs during a theatre class.",
      es: "Estudiantes e instructores sentados en un círculo de sillas durante una clase de teatro.",
    },
  },
  "lectura-en-voz-alta": {
    w: 576,
    h: 768,
    alt: {
      en: "A girl reads a script out loud with one hand on her chest.",
      es: "Una niña lee un guion en voz alta con una mano en el pecho.",
    },
  },
  "cuadro-en-pantalla": {
    w: 884,
    h: 891,
    alt: {
      en: "A student holds a framed abstract painting next to an instructor. The same painting shows on the screen behind them.",
      es: "Una estudiante sostiene un cuadro abstracto enmarcado junto a una instructora. El mismo cuadro se ve en la pantalla de atrás.",
    },
  },
  "mantel-para-colorear": {
    w: 458,
    h: 610,
    alt: {
      en: "Hands coloring a tablecloth printed with flowers, with markers spread across it.",
      es: "Manos coloreando un mantel estampado de flores, con marcadores repartidos por encima.",
    },
  },
  "alumna-con-su-cuadro": {
    w: 671,
    h: 893,
    alt: {
      en: "A student holds her framed painting of a tiger in bright colors, next to a woman holding a rose.",
      es: "Una estudiante sostiene su cuadro enmarcado de un tigre en colores vivos, junto a una mujer con una rosa.",
    },
  },
  "recital-monologo": {
    w: 1152,
    h: 2048,
    alt: {
      en: "A girl sits on a stool on stage and speaks into a microphone.",
      es: "Una niña sentada en un taburete en el escenario habla a un micrófono.",
    },
  },
  "recital-actor-en-silla": {
    w: 1152,
    h: 2048,
    alt: {
      en: "An actor in a wheelchair, dressed in a black robe, raises his hands toward the light.",
      es: "Un actor en silla de ruedas, vestido con una toga negra, levanta las manos hacia la luz.",
    },
  },
  "recital-escena-con-manta": {
    w: 1152,
    h: 2048,
    alt: {
      en: "On stage, a girl kneels beside a man in a wheelchair covered with a striped blanket.",
      es: "En el escenario, una niña arrodillada junto a un hombre en silla de ruedas cubierto con una manta de rayas.",
    },
  },
  "recital-luces-de-color": {
    w: 1152,
    h: 2048,
    alt: {
      en: "A girl sits on a tall stool under red and green stage light.",
      es: "Una niña sentada en un taburete alto bajo luces rojas y verdes de escenario.",
    },
  },
  "recital-dos-ninas": {
    w: 1152,
    h: 2048,
    alt: {
      en: "Two girls on stage: one kneels on the floor, the other stands at a microphone.",
      es: "Dos niñas en el escenario: una arrodillada en el piso, la otra de pie frente a un micrófono.",
    },
  },
};
