import type { Locale } from "@/lib/i18n";
import {
  CLASSES,
  CLASS_DAY,
  ORG,
  bundleCents,
  formatPrice,
} from "@/content/site";

/**
 * Las preguntas frecuentes.
 *
 * Tienen dos lectores. Uno es la familia que quiere una respuesta corta sin
 * leer la página entera. El otro es un buscador o un asistente (Google, Bing,
 * ChatGPT, Perplexity), que cuando alguien pregunta "clases de arte para niños
 * con autismo en Miami" arma su respuesta con frases que pueda citar tal
 * cual. Una pregunta con su respuesta completa en dos líneas es exactamente
 * eso.
 *
 * Los precios y los horarios NO están escritos acá: se calculan de
 * `content/site.ts`. El día que cambie una cuota, cambia en la página, en el
 * selector de clases y en estas respuestas a la vez.
 */

function hora(hhmm: string, locale: Locale): string {
  const [h, m] = hhmm.split(":").map(Number);
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2000, 0, 1, h, m)));
}

export type Pregunta = { q: string; a: string };

export function faq(locale: Locale): Pregunta[] {
  const p = (n: number) => formatPrice(bundleCents(n), locale);
  const horario = CLASSES.map(
    (k) => `${k[locale].name} ${hora(k.start, locale)} – ${hora(k.end, locale)}`,
  ).join(", ");
  const lugar = `${ORG.classVenue.name}, ${ORG.classVenue.street}, ${ORG.classVenue.city}, ${ORG.classVenue.state} ${ORG.classVenue.zip}`;

  if (locale === "es") {
    return [
      {
        q: "¿Cuánto cuestan las clases?",
        a: `La primera clase cuesta ${p(1)} al mes, con los materiales incluidos. Cada clase que sumas va a mitad de precio: dos clases ${p(2)} al mes y las tres ${p(3)} al mes.`,
      },
      {
        q: "¿Qué días y a qué hora son?",
        a: `Los ${CLASS_DAY.es.toLowerCase()}, una detrás de otra en el mismo edificio: ${horario}.`,
      },
      {
        q: "¿Dónde son las clases?",
        a: `En ${lugar}. No son en la oficina de la fundación.`,
      },
      {
        q: "¿Quién puede inscribirse?",
        a: "Cualquiera. Estudiantes de todas las habilidades comparten la misma clase, los mismos profesores y el mismo salón. Lo único que cambia es cuánto apoyo recibe cada uno.",
      },
      {
        q: "¿Hay apoyo uno a uno para estudiantes con habilidades diferentes?",
        a: "Sí, y sin costo adicional. Se pide en el formulario de inscripción y ese es todo el trámite.",
      },
      {
        q: "¿Y si no puedo pagar la cuota?",
        a: "Hay becas y planes de pago. Se piden con un formulario corto que no exige ningún papel, y queda entre la familia y la fundación.",
      },
      {
        q: "¿Hay que comprar materiales o tener experiencia?",
        a: "No. La pintura, los lienzos y los instrumentos están incluidos, y nadie tiene que saber nada para empezar.",
      },
    ];
  }

  return [
    {
      q: "How much do the classes cost?",
      a: `The first class is ${p(1)} per month, materials included. Every class you add is half price: two classes are ${p(2)} per month and all three are ${p(3)} per month.`,
    },
    {
      q: "What days and times are the classes?",
      a: `${CLASS_DAY.en}, back to back in the same building: ${horario}.`,
    },
    {
      q: "Where are the classes held?",
      a: `At ${lugar}. They are not at the foundation's office.`,
    },
    {
      q: "Who can sign up?",
      a: "Anyone. Students of all abilities share the same class, the same teachers and the same room. The only thing that changes is how much support each student receives.",
    },
    {
      q: "Is there one-on-one support for students with different abilities?",
      a: "Yes, at no extra cost. You ask for it on the registration form and that is the whole process.",
    },
    {
      q: "What if I cannot afford the fee?",
      a: "There are scholarships and payment plans. You ask with a short form that requires no paperwork, and it stays between the family and the foundation.",
    },
    {
      q: "Do we need to buy materials or have experience?",
      a: "No. Paint, canvas and instruments are included, and nobody has to know anything to start.",
    },
  ];
}

export const FAQ_TITULO = { en: "Questions families ask", es: "Lo que preguntan las familias" } as const;
