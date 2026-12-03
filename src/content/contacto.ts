import type { Locale } from "@/lib/i18n";

/**
 * Los textos del formulario de contacto.
 *
 * Los tres temas cambian el título y la ayuda del mensaje, y nada más. No hay
 * tres formularios: hay uno que sabe por qué puerta entró la persona.
 */

const DICTS = {
  en: {
    title: "Write to us here",
    lead: "It goes straight to the foundation's office. A person reads it and answers you.",

    topicLegend: "What is it about?",
    topics: {
      general: { title: "A question", help: "Classes, registration, volunteering, anything." },
      piece: { title: "A piece from the store", help: "Price, size, how to pick it up." },
      donation: { title: "I want to donate", help: "Tell us the amount and we take it from there." },
    },

    name: "Your name",
    email: "Email",
    phone: "Phone",
    phoneHelp: "Optional. Leave it if you prefer a call.",
    amount: "Amount in dollars",
    amountHelp: "Any amount. You can also leave it empty and tell us in the message.",
    message: "Your message",
    messageHelp: {
      general: "Tell us what you need. A couple of lines is enough.",
      piece: "Tell us which piece caught your eye and anything you want to know about it.",
      donation: "Optional. Tell us if the gift is for something in particular.",
    },
    pieceLabel: "You are asking about:",
    pieceClear: "Ask about a different one",

    privacy: "We use this only to answer you.",
    privacyLink: "How we handle your information",

    submit: "Send message",
    sending: "Sending…",

    errRequired: "This one is needed.",
    errEmail: "That email address has a typo somewhere.",
    errPhone: "Ten digits, please.",
    errSummaryOne: "One thing to fix.",
    errSummary: "{n} things to fix.",
    errSend: "It did not go through. Call the foundation at {phone} and we will take it by phone.",

    okTitle: "We have it.",
    okBody: {
      general: "Somebody from the foundation reads it and answers you by email.",
      piece: "Somebody from the foundation answers you with the price and how to pick the piece up.",
      donation:
        "Thank you. Somebody from the foundation gets in touch to complete the gift and send your receipt.",
    },
    okAgain: "Send another message",
  },

  es: {
    title: "Escríbenos por acá",
    lead: "Llega directo a la oficina de la fundación. Lo lee una persona y te responde.",

    topicLegend: "¿De qué se trata?",
    topics: {
      general: { title: "Una pregunta", help: "Clases, inscripción, voluntariado, lo que sea." },
      piece: { title: "Una pieza de la tienda", help: "Precio, tamaño, cómo retirarla." },
      donation: { title: "Quiero donar", help: "Dinos el monto y nosotros seguimos desde ahí." },
    },

    name: "Tu nombre",
    email: "Correo",
    phone: "Teléfono",
    phoneHelp: "Opcional. Déjalo si prefieres que te llamen.",
    amount: "Monto en dólares",
    amountHelp: "Cualquier monto. También puedes dejarlo vacío y contarnos en el mensaje.",
    message: "Tu mensaje",
    messageHelp: {
      general: "Cuéntanos qué necesitas. Con un par de líneas alcanza.",
      piece: "Dinos qué pieza te gustó y lo que quieras saber de ella.",
      donation: "Opcional. Cuéntanos si la donación es para algo en particular.",
    },
    pieceLabel: "Preguntas por:",
    pieceClear: "Preguntar por otra",

    privacy: "Usamos esto solo para responderte.",
    privacyLink: "Cómo cuidamos tu información",

    submit: "Enviar mensaje",
    sending: "Enviando…",

    errRequired: "Este hace falta.",
    errEmail: "A ese correo le falta algo.",
    errPhone: "Diez dígitos, por favor.",
    errSummaryOne: "Falta una cosa.",
    errSummary: "Faltan {n} cosas.",
    errSend: "No se pudo enviar. Llama a la fundación al {phone} y lo tomamos por teléfono.",

    okTitle: "Ya lo tenemos.",
    okBody: {
      general: "Alguien de la fundación lo lee y te responde por correo.",
      piece: "Alguien de la fundación te responde con el precio y cómo retirar la pieza.",
      donation:
        "Gracias. Alguien de la fundación se pone en contacto para completar la donación y enviarte el recibo.",
    },
    okAgain: "Enviar otro mensaje",
  },
};

export type ContactoDict = (typeof DICTS)["en"];
export type TemaContacto = keyof ContactoDict["topics"];
export const TEMAS_CONTACTO: TemaContacto[] = ["general", "piece", "donation"];

export function contacto(locale: Locale): ContactoDict {
  return DICTS[locale];
}
