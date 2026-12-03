import { NextResponse } from "next/server";
import { ORG, formatPrice } from "@/content/site";
import { OBRA } from "@/content/obra";
import {
  asuntoAviso,
  cuerpoHtml,
  cuerpoTexto,
  enviarCorreo,
  type Campo,
  type TipoAviso,
} from "@/lib/email";

/**
 * El formulario de contacto.
 *
 * Es uno solo y sirve para tres cosas, porque para quien escribe son la misma
 * acción ("decirle algo a la fundación") y tres formularios distintos lo
 * obligarían a adivinar cuál le toca:
 *
 *   · una pregunta cualquiera            → llega en gris
 *   · una consulta por una pieza         → llega en azul, con la pieza nombrada
 *   · alguien que quiere donar           → llega en morado, con el monto
 *
 * Es también lo que hace que "Donar" y "Tienda" terminen en algún lado
 * mientras no hay cobro con tarjeta: la persona deja su intención y cómo
 * ubicarla, y la fundación la llama.
 *
 * Igual que los otros formularios, lo escrito acá no se guarda ni se registra
 * en ningún log: va al correo y ahí termina.
 */

export const runtime = "nodejs";

const TEMAS = ["general", "piece", "donation"] as const;
type Tema = (typeof TEMAS)[number];

const TIPO: Record<Tema, TipoAviso> = {
  general: "contacto",
  piece: "obra",
  donation: "donacion",
};

function limpio(v: FormDataEntryValue | null, max = 300): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let datos: FormData;
  try {
    datos = await req.formData();
  } catch {
    return NextResponse.json({ error: "cuerpo-invalido" }, { status: 400 });
  }

  // Un campo que una persona no ve y un robot sí llena. Si viene con algo, se
  // responde que todo salió bien y no se manda nada: decirle al robot que lo
  // descubrieron solo le enseña a hacerlo mejor.
  if (limpio(datos.get("website"))) {
    return NextResponse.json({ ok: true });
  }

  const nombre = limpio(datos.get("name"), 120);
  const correo = limpio(datos.get("email"), 200);
  const telefono = limpio(datos.get("phone"), 40);
  const mensaje = limpio(datos.get("message"), 4000);
  const temaCrudo = limpio(datos.get("topic"), 20);
  const tema: Tema = (TEMAS as readonly string[]).includes(temaCrudo)
    ? (temaCrudo as Tema)
    : "general";

  const montoCrudo = limpio(datos.get("amount"), 12).replace(/[^\d.]/g, "");
  const monto = montoCrudo ? Math.round(Number(montoCrudo) * 100) : 0;
  const montoValido = Number.isFinite(monto) && monto > 0 && monto < 100_000_000;

  // La pieza llega por su `slug` y se busca acá. No se confía en un nombre de
  // pieza escrito por el navegador.
  const pieza = OBRA.find((o) => o.slug === limpio(datos.get("piece"), 80));

  const faltan: string[] = [];
  if (!nombre) faltan.push("name");
  if (!correo || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(correo)) faltan.push("email");
  if (telefono && telefono.replace(/\D/g, "").length < 10) faltan.push("phone");
  // Quien quiere donar puede mandar solo el monto. Los demás tienen que
  // escribir algo, o no hay nada que responder.
  if (!mensaje && !(tema === "donation" && montoValido)) faltan.push("message");

  if (faltan.length > 0) {
    return NextResponse.json({ error: "validacion", campos: faltan }, { status: 422 });
  }

  const campos: Campo[] = [
    { etiqueta: "Nombre", valor: nombre },
    { etiqueta: "Correo", valor: correo },
    { etiqueta: "Teléfono", valor: telefono },
    ...(tema === "piece" && pieza
      ? [
          {
            etiqueta: "Pieza",
            valor: `${pieza.tecnica.es}${pieza.credito ? `, de ${pieza.credito}` : ""} (${pieza.slug})`,
          },
        ]
      : []),
    ...(tema === "donation" && montoValido
      ? [{ etiqueta: "Monto que quiere donar", valor: formatPrice(monto, "es") }]
      : []),
    { etiqueta: "Mensaje", valor: mensaje },
    { etiqueta: "Idioma del formulario", valor: limpio(datos.get("locale"), 5) || "en" },
  ];

  const notas: Record<Tema, string> = {
    general: "Se puede responder directo a este correo: la respuesta le llega a quien escribió.",
    piece:
      "Preguntó por una pieza de la tienda. Todavía no hay cobro en línea: hay que responderle con el precio y cómo retirarla.",
    donation:
      "Quiere donar y todavía no hay cobro con tarjeta en el sitio. Hay que contactarla para completar la donación y enviarle el recibo.",
  };

  const enviado = await enviarCorreo({
    para: ORG.operationsEmail,
    asunto: asuntoAviso(TIPO[tema], nombre),
    html: cuerpoHtml(TIPO[tema], nombre, campos, notas[tema]),
    texto: cuerpoTexto(nombre, campos),
    responderA: correo,
  });

  if (!enviado.ok) {
    console.error("[contacto] no se pudo enviar:", enviado.motivo);
    return NextResponse.json({ error: "envio", motivo: enviado.motivo }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
