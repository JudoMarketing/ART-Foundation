"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { contacto, TEMAS_CONTACTO, type TemaContacto } from "@/content/contacto";
import { OBRA } from "@/content/obra";
import { ORG } from "@/content/site";
import { ErroresContexto } from "./FormShell";
import { AreaTexto, Campo } from "./FormFields";

/**
 * El formulario de contacto.
 *
 * Es de una sola pantalla porque son cuatro campos: partirlo en pasos, como
 * los formularios largos, sería hacerle dar tres toques a quien quería
 * escribir dos líneas.
 *
 * ── Por qué sabe de dónde viene la persona ────────────────────────────────
 *
 * "Donar" y "Tienda" traen a la gente hasta acá con el tema ya puesto en la
 * dirección (`?topic=donation&amount=50`, `?topic=piece&piece=…`). Quien tocó
 * "Preguntar por esta pieza" llega con la pieza a la vista y el tema marcado,
 * y no tiene que volver a explicar qué estaba mirando.
 *
 * Eso se lee después de cargar, en el navegador, y no en el servidor. Leerlo
 * en el servidor obligaría a generar la página de contacto en cada visita, y
 * es la página que más conviene que abra al instante.
 */
export default function ContactForm({ locale }: { locale: Locale }) {
  const c = contacto(locale);

  const [tema, setTema] = useState<TemaContacto>("general");
  const [pieza, setPieza] = useState<string | null>(null);
  const [monto, setMonto] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState(false);
  const [fallo, setFallo] = useState<string | null>(null);

  const resumenRef = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("topic");
    const slug = q.get("piece");
    const m = q.get("amount");
    // Se lee una sola vez, al llegar: es la dirección con la que entró la
    // persona, y no hay otra fuente para saberlo.
    if (t && (TEMAS_CONTACTO as string[]).includes(t)) setTema(t as TemaContacto);
    if (slug && OBRA.some((o) => o.slug === slug && !o.vendida)) {
      setPieza(slug);
      setTema("piece");
    }
    if (m && /^\d{1,6}$/.test(m)) setMonto(m);
  }, []);

  useEffect(() => {
    if (listo) okRef.current?.focus();
  }, [listo]);

  const obra = pieza ? OBRA.find((o) => o.slug === pieza) : undefined;

  function validar(d: FormData): Record<string, string> {
    const e: Record<string, string> = {};
    if (!String(d.get("name") ?? "").trim()) e.name = c.errRequired;
    const correo = String(d.get("email") ?? "").trim();
    if (!correo) e.email = c.errRequired;
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(correo)) e.email = c.errEmail;
    const tel = String(d.get("phone") ?? "").replace(/\D/g, "");
    if (tel && tel.length < 10) e.phone = c.errPhone;
    const hayMonto = Number(String(d.get("amount") ?? "")) > 0;
    if (!String(d.get("message") ?? "").trim() && !(tema === "donation" && hayMonto)) {
      e.message = c.errRequired;
    }
    return e;
  }

  async function alEnviar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const datos = new FormData(ev.currentTarget);
    const e = validar(datos);
    setErrores(e);
    if (Object.keys(e).length > 0) {
      setTimeout(() => resumenRef.current?.focus(), 40);
      return;
    }

    datos.set("locale", locale);
    datos.set("topic", tema);
    if (pieza && tema === "piece") datos.set("piece", pieza);
    setEnviando(true);
    setFallo(null);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: datos });
      if (!res.ok) throw new Error(String(res.status));
      setListo(true);
    } catch {
      setFallo(c.errSend.replace("{phone}", ORG.phone));
    } finally {
      setEnviando(false);
    }
  }

  if (listo) {
    return (
      <div
        ref={okRef}
        tabIndex={-1}
        role="status"
        className="card rounded-[--radius-card] bg-paper p-8 outline-none sm:p-10"
      >
        <h3 className="font-display text-3xl sm:text-4xl">{c.okTitle}</h3>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">{c.okBody[tema]}</p>
        <button
          type="button"
          onClick={() => {
            setListo(false);
            setPieza(null);
            setMonto("");
            setTema("general");
          }}
          className="btn btn-linea tap mt-8 inline-flex items-center rounded-full px-7 py-3.5 text-base font-bold"
        >
          {c.okAgain}
        </button>
      </div>
    );
  }

  const lista = Object.entries(errores);

  return (
    <form
      onSubmit={alEnviar}
      noValidate
      className="card rounded-[--radius-card] bg-paper p-6 sm:p-9"
    >
      {/* De qué se trata. Tres tarjetas a la vista y no un desplegable: son
          tres opciones, y verlas todas juntas ya explica para qué sirve el
          formulario. */}
      <fieldset>
        <legend className="text-base font-bold">{c.topicLegend}</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {TEMAS_CONTACTO.map((t) => (
            <label
              key={t}
              className="tap flex cursor-pointer items-start gap-3 rounded-[--radius-card] border-2 border-line bg-paper px-4 py-3.5 transition-colors hover:border-brand-60 has-[:checked]:border-brand has-[:checked]:bg-brand-soft"
            >
              <input
                type="radio"
                name="topicChoice"
                value={t}
                checked={tema === t}
                onChange={() => setTema(t)}
                className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-brand-ink)]"
              />
              <span>
                <span className="block font-bold">{c.topics[t].title}</span>
                <span className="block text-sm text-ink-soft">{c.topics[t].help}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* La pieza por la que llegó, a la vista. */}
      {tema === "piece" && obra && (
        <div className="mt-6 flex items-center gap-4 rounded-[--radius-card] bg-leaf-soft p-4">
          <Image
            src={`/obra/${obra.slug}.webp`}
            alt={obra.alt[locale]}
            width={obra.w}
            height={obra.h}
            sizes="80px"
            className="h-20 w-20 shrink-0 rounded-[--radius-sm] object-cover"
          />
          <p className="min-w-0 flex-1">
            <span className="block text-sm text-ink-soft">{c.pieceLabel}</span>
            <span className="block font-bold">
              {obra.tecnica[locale]}
              {obra.credito ? ` · ${obra.credito}` : ""}
            </span>
            <Link
              href={localePath(locale, "/store")}
              className="link mt-1 inline-block text-sm"
            >
              {c.pieceClear}
            </Link>
          </p>
        </div>
      )}

      <div ref={resumenRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {lista.length > 0 && (
          <div className="mt-6 rounded-[--radius-card] border-2 border-[var(--color-was)] bg-paper p-5">
            <p className="font-bold text-[var(--color-was)]">
              {lista.length === 1
                ? c.errSummaryOne
                : c.errSummary.replace("{n}", String(lista.length))}
            </p>
            <ul className="mt-2 list-disc pl-5">
              {lista.map(([campo, msg]) => (
                <li key={campo}>
                  <a href={`#${campo}`} className="link font-semibold">
                    {c[campo as "name" | "email" | "phone" | "message"]}: {msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ErroresContexto.Provider value={errores}>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Campo id="name" label={c.name} autoComplete="name" ancho />
          <Campo id="email" label={c.email} type="email" autoComplete="email" inputMode="email" />
          <Campo
            id="phone"
            label={c.phone}
            ayuda={c.phoneHelp}
            type="tel"
            autoComplete="tel"
          />
          {tema === "donation" && (
            <Campo
              id="amount"
              label={c.amount}
              ayuda={c.amountHelp}
              type="number"
              min={1}
              inputMode="numeric"
              value={monto}
              onChange={(e) => setMonto(e.currentTarget.value)}
              ancho
            />
          )}
          <AreaTexto id="message" label={c.message} ayuda={c.messageHelp[tema]} rows={5} />
        </div>
      </ErroresContexto.Provider>

      {/* La trampa para robots. Fuera de pantalla, fuera del recorrido con
          teclado y fuera del árbol de accesibilidad: una persona no llega
          nunca a este campo. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fallo && (
        <p
          role="alert"
          className="mt-6 rounded-[--radius-card] border-2 border-[var(--color-was)] bg-paper p-5 font-semibold text-[var(--color-was)]"
        >
          {fallo}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={enviando}
          className="btn btn-fuerte tap inline-flex items-center rounded-full px-9 py-4 text-lg font-bold disabled:opacity-70"
        >
          {enviando ? c.sending : c.submit}
        </button>
        <p className="text-sm text-ink-soft">
          {c.privacy}{" "}
          <Link href={localePath(locale, "/privacy")} className="link">
            {c.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
