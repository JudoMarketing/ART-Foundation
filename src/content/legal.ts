import { ORG } from "@/content/site";

/**
 * Privacidad y accesibilidad.
 *
 * ── La regla que manda sobre la privacidad ────────────────────────────────
 *
 * **Dice lo que el sitio hace de verdad, hoy.** No lo que debería hacer ni lo
 * que hará. Cada afirmación de acá se puede comprobar contra el código:
 *
 *  · "No analytics, no ad trackers": no hay ni una etiqueta de medición en
 *    `src/`. El día que se agregue una, este texto se cambia EL MISMO DÍA.
 *  · "We do not store your form in a website database": los tres formularios
 *    mandan un correo y nada más (`src/app/api/*`). El día que entre la base
 *    de datos del portal, este texto se cambia.
 *  · "The background check file is not stored": pasa del navegador al correo.
 *
 * Una privacidad que promete menos de lo que el sitio hace es un problema
 * legal; una que promete más de lo que cumple, también. Las dos se arreglan
 * igual: leyendo esto contra lo que el sitio carga, cada vez que algo cambia.
 *
 * ⚠️ Igual que los términos: es un texto honesto y completo, y no reemplaza
 * la revisión de un abogado con licencia en Florida. Hay menores y hay datos
 * de salud.
 */

export const PRIVACY_VERSION = "2026-12-03";

export type Seccion = {
  id: string;
  en: { title: string; body: string[] };
  es: { title: string; body: string[] };
};

export const PRIVACY: Seccion[] = [
  {
    id: "short",
    en: {
      title: "The short version",
      body: [
        "We ask only for what we need to place a student in a class, to match a volunteer with a schedule, or to answer you. We use it for that and nothing else.",
        "We do not sell your information, we do not share it for advertising, and this website carries no analytics and no ad trackers.",
      ],
    },
    es: {
      title: "La versión corta",
      body: [
        "Pedimos solo lo que hace falta para ubicar a un estudiante en una clase, coordinar a un voluntario con un horario, o contestarte. Lo usamos para eso y para nada más.",
        "No vendemos tu información, no la compartimos para publicidad, y este sitio no tiene analítica ni rastreadores de anuncios.",
      ],
    },
  },
  {
    id: "what",
    en: {
      title: "What we collect, and when",
      body: [
        "Registration form: the name, address and contact details of the person registering; the student's name, date of birth and school; the classes chosen; whether the student needs one-on-one support; any diagnosis and allergies you choose to tell us; an emergency contact; and your answer about photos and video.",
        "Volunteer form: your name, date of birth, address and contact details; an emergency contact; when you can come and how many hours you plan to complete; what you study and any certification; why you want to volunteer; and a police background check issued within the last six months.",
        "Fee help form: your name, how to reach you, the size of your household, your situation in your own words, and what you could manage to pay. Contact form: your name, how to reach you, and what you write to us.",
        "Nothing else. We do not ask for payment card numbers on this website.",
      ],
    },
    es: {
      title: "Qué recogemos, y cuándo",
      body: [
        "Formulario de inscripción: el nombre, la dirección y los datos de contacto de quien inscribe; el nombre, la fecha de nacimiento y la escuela del estudiante; las clases elegidas; si el estudiante necesita apoyo uno a uno; el diagnóstico y las alergias que decidas contarnos; un contacto de emergencia; y tu respuesta sobre fotos y video.",
        "Formulario de voluntariado: tu nombre, fecha de nacimiento, dirección y datos de contacto; un contacto de emergencia; cuándo puedes venir y cuántas horas piensas completar; qué estudias y si tienes alguna certificación; por qué quieres ser voluntario; y un chequeo policial emitido en los últimos seis meses.",
        "Formulario de ayuda con la cuota: tu nombre, cómo ubicarte, cuántas personas viven en tu hogar, tu situación con tus palabras, y cuánto podrías pagar. Formulario de contacto: tu nombre, cómo ubicarte, y lo que nos escribes.",
        "Nada más. En este sitio no pedimos números de tarjeta.",
      ],
    },
  },
  {
    id: "where",
    en: {
      title: "Where it goes",
      body: [
        "Each form is sent by email to the foundation's office. The website does not keep a copy in a database of its own.",
        "The background check file travels from your browser to that email and is not stored by the website.",
        "The email is delivered by Resend, a service that sends email on our behalf, and the website is hosted by Vercel. Both process the information only to provide that service.",
      ],
    },
    es: {
      title: "A dónde va",
      body: [
        "Cada formulario se envía por correo a la oficina de la fundación. El sitio no guarda una copia en una base de datos propia.",
        "El archivo del chequeo policial viaja de tu navegador a ese correo y el sitio no lo almacena.",
        "El correo lo entrega Resend, un servicio que envía correo en nuestro nombre, y el sitio está alojado en Vercel. Los dos procesan la información solo para prestar ese servicio.",
      ],
    },
  },
  {
    id: "health",
    en: {
      title: "Health and support information",
      body: [
        "If you tell us that a student needs support, we use it to assign the right person on Saturday. It is read by the administrator who assigns that support and by the staff who work with that student.",
        "It is never used for anything else, and it is never published.",
      ],
    },
    es: {
      title: "Información de salud y de apoyo",
      body: [
        "Si nos dices que un estudiante necesita apoyo, lo usamos para asignar a la persona adecuada el sábado. Lo lee la administradora que asigna ese apoyo y el personal que trabaja con ese estudiante.",
        "Nunca se usa para otra cosa, y nunca se publica.",
      ],
    },
  },
  {
    id: "children",
    en: {
      title: "Children",
      body: [
        "Most of our students are minors. Information about a minor is given to us by a parent or guardian, never by the child.",
        "On this website, student artwork is credited with initials only, never a full name.",
      ],
    },
    es: {
      title: "Menores",
      body: [
        "La mayoría de nuestros estudiantes son menores. La información de un menor nos la da su madre, padre o tutor, nunca el niño.",
        "En este sitio la obra de los estudiantes lleva solo iniciales, nunca el nombre completo.",
      ],
    },
  },
  {
    id: "photos",
    en: {
      title: "Photos and video",
      body: [
        "We ask on every registration whether the student may be photographed or filmed. If the answer is no, that student is left out of class photos.",
        "Public events and shows are filmed. For those we ask again, separately, each time.",
        "If a photo on this website shows you or your child and you want it removed, tell us and we remove it.",
      ],
    },
    es: {
      title: "Fotos y video",
      body: [
        "En cada inscripción preguntamos si el estudiante puede ser fotografiado o grabado. Si la respuesta es no, ese estudiante queda fuera de las fotos de clase.",
        "Los eventos y shows públicos se graban. Para esos volvemos a preguntar, aparte, cada vez.",
        "Si una foto de este sitio te muestra a ti o a tu hijo y quieres que se quite, avísanos y la quitamos.",
      ],
    },
  },
  {
    id: "cookies",
    en: {
      title: "Cookies and tracking",
      body: [
        "The public website sets no cookies. Your language is part of the address, not something we store on your device.",
        "There are no analytics, no advertising pixels and no social media trackers. The links to Instagram, Facebook and Google Maps are plain links: those services learn nothing until you choose to open them.",
        "Our hosting provider keeps standard server logs, including IP addresses, for security.",
      ],
    },
    es: {
      title: "Cookies y rastreo",
      body: [
        "El sitio público no pone cookies. Tu idioma es parte de la dirección, no algo que guardemos en tu dispositivo.",
        "No hay analítica, ni píxeles de publicidad, ni rastreadores de redes sociales. Los enlaces a Instagram, Facebook y Google Maps son enlaces simples: esos servicios no se enteran de nada hasta que tú decides abrirlos.",
        "Nuestro proveedor de alojamiento guarda los registros normales del servidor, incluidas direcciones IP, por seguridad.",
      ],
    },
  },
  {
    id: "rights",
    en: {
      title: "Seeing, correcting or deleting your information",
      body: [
        `Write to ${ORG.email} or call ${ORG.phone}. Tell us what you want to see, correct or delete, and we do it.`,
        "We keep registration and volunteer records for as long as the student or volunteer is with us, and afterwards only as long as the law requires.",
      ],
    },
    es: {
      title: "Ver, corregir o borrar tu información",
      body: [
        `Escribe a ${ORG.email} o llama al ${ORG.phone}. Dinos qué quieres ver, corregir o borrar, y lo hacemos.`,
        "Guardamos los registros de inscripción y de voluntariado mientras el estudiante o el voluntario esté con nosotros, y después solo el tiempo que la ley exige.",
      ],
    },
  },
  {
    id: "changes",
    en: {
      title: "Changes to this page",
      body: [
        "If the website starts collecting something new, this page changes the same day and the version date at the top changes with it.",
      ],
    },
    es: {
      title: "Cambios en esta página",
      body: [
        "Si el sitio empieza a recoger algo nuevo, esta página cambia el mismo día, y con ella la fecha de versión de arriba.",
      ],
    },
  },
];

/**
 * La declaración de accesibilidad.
 *
 * Dos cosas que la separan de las que se copian de una plantilla:
 *
 * 1. **Dice lo que NO está probado.** Las herramientas automáticas encuentran
 *    cerca de un tercio de los problemas reales. Declarar "cumple WCAG" porque
 *    pasó una herramienta es afirmar lo que no se comprobó.
 * 2. **Da una salida que no es el sitio.** Si algo no se puede usar, hay un
 *    teléfono y una persona. Una declaración sin eso deja a quien encontró la
 *    barrera exactamente donde estaba.
 */
export const ACCESSIBILITY_VERSION = "2026-12-03";

export const ACCESSIBILITY: Seccion[] = [
  {
    id: "commitment",
    en: {
      title: "What we aim for",
      body: [
        "This website is built to meet the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. For a foundation that teaches people of all abilities, a website that shuts some of them out would contradict the whole point.",
      ],
    },
    es: {
      title: "A qué apuntamos",
      body: [
        "Este sitio está construido para cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2, nivel AA. Para una fundación que enseña a personas de todas las capacidades, un sitio que deje afuera a algunas contradice todo lo demás.",
      ],
    },
  },
  {
    id: "done",
    en: {
      title: "What is in place",
      body: [
        "Every page works with a keyboard alone, and the element in focus is always visible.",
        "Text and controls meet the contrast ratios of level AA. We measure them; we do not judge them by eye.",
        "Each page declares its real language, so a screen reader reads Spanish with a Spanish voice and English with an English one.",
        "Photos and artwork have written descriptions. Decorative drawings are hidden from screen readers.",
        "Nothing moves if your device asks for reduced motion, and nothing plays on its own with sound.",
        "Forms go one short step at a time, say what is wrong in words next to the field, and never rely on colour alone.",
        "Text can be enlarged to 200% and the page can be zoomed without losing content.",
      ],
    },
    es: {
      title: "Lo que ya está hecho",
      body: [
        "Todas las páginas funcionan solo con teclado, y el elemento que tiene el foco siempre se ve.",
        "El texto y los controles cumplen los contrastes del nivel AA. Los medimos; no los juzgamos a ojo.",
        "Cada página declara su idioma real, para que un lector de pantalla lea el español con voz en español y el inglés con voz en inglés.",
        "Las fotos y la obra llevan descripción escrita. Los dibujos decorativos están ocultos para los lectores de pantalla.",
        "Nada se mueve si tu dispositivo pide menos movimiento, y nada se reproduce solo con sonido.",
        "Los formularios van de a un paso corto, dicen qué está mal con palabras al lado del campo, y nunca dependen solo del color.",
        "El texto se puede agrandar al 200% y la página admite zoom sin perder contenido.",
      ],
    },
  },
  {
    id: "limits",
    en: {
      title: "What we have not finished checking",
      body: [
        "We test every page with automated tools on each change. Those tools catch roughly a third of real problems.",
        "A full review with screen readers on real devices, and with students of the foundation, is still ahead of us. Until it is done we will not claim the site is fully conformant.",
      ],
    },
    es: {
      title: "Lo que todavía no terminamos de revisar",
      body: [
        "Probamos cada página con herramientas automáticas en cada cambio. Esas herramientas encuentran más o menos un tercio de los problemas reales.",
        "La revisión completa con lectores de pantalla en dispositivos reales, y con estudiantes de la fundación, todavía está por hacerse. Hasta entonces no vamos a decir que el sitio cumple del todo.",
      ],
    },
  },
  {
    id: "help",
    en: {
      title: "If something does not work for you",
      body: [
        `Call ${ORG.phone} or write to ${ORG.email}. Tell us the page and what happened. We answer, and we fix it.`,
        "Everything on this website can also be done by phone: registering for a class, applying to volunteer, asking for help with the fee, or making a donation.",
      ],
    },
    es: {
      title: "Si algo no te funciona",
      body: [
        `Llama al ${ORG.phone} o escribe a ${ORG.email}. Dinos la página y qué pasó. Contestamos, y lo arreglamos.`,
        "Todo lo de este sitio también se puede hacer por teléfono: inscribirse a una clase, postularse como voluntario, pedir ayuda con la cuota, o hacer una donación.",
      ],
    },
  },
];
