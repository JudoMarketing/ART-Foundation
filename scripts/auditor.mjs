#!/usr/bin/env node
/**
 * Auditor de sitios web.
 *
 * Se le da una dirección y recorre el sitio entero como lo haría una persona
 * con un teléfono. Sirve para este sitio y para cualquier otro: no sabe nada
 * de la Art Foundation.
 *
 *   node scripts/auditor.mjs https://sitio.com
 *   node scripts/auditor.mjs http://localhost:3000 --max 80 --salida informe.md
 *
 * Qué revisa, página por página (en un teléfono de 390 px):
 *
 *   Funciona      · que la página responda 200
 *                 · cada enlace interno y cada ancla
 *                 · desborde horizontal a 360 px
 *   Se entiende   · un solo H1, título y descripción con largo razonable
 *                 · a qué altura aparece el primer botón de acción: si hay que
 *                   bajar más de una pantalla para encontrarlo, avisa
 *                 · textos de borrador ("próximamente", "lorem ipsum")
 *                 · botones y enlaces demasiado chicos para un dedo
 *   Se encuentra  · canónico, idioma, alternativas de idioma, imagen para
 *                   compartir, datos estructurados que se puedan leer
 *                 · robots.txt, sitemap.xml, llms.txt e icono
 *                 · títulos y descripciones repetidos entre páginas
 *   Accesibilidad · axe-core contra WCAG 2.2 AA (si está instalado)
 *                 · imágenes sin texto alternativo
 *   Cuidado       · la misma imagen usada en varias páginas
 *
 * Escribe un informe en Markdown y sale con código 1 si hay errores, para
 * poder engancharlo a una revisión automática.
 *
 * Necesita `playwright`. Si el Chromium de Playwright no está instalado, se
 * le pasa uno con la variable CHROMIUM_PATH.
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import fs from "node:fs";

const args = process.argv.slice(2);
const opcion = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const inicio = args.find((a) => /^https?:\/\//.test(a)) || process.env.BASE;
if (!inicio) { console.error("Uso: node scripts/auditor.mjs https://sitio.com [--max 60] [--salida informe.md]"); process.exit(2); }
const MAX = Number(opcion("max", 60));
const SALIDA = opcion("salida", "informe-auditoria.md");
const ORIGEN = new URL(inicio).origin;

let AXE = null;
try { AXE = fs.readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8"); } catch { /* sin axe */ }

const BORRADOR = /lorem ipsum|coming soon|on the way|under construction|pr[oó]ximamente|en construcci[oó]n|vienen? en camino|\bTODO:|\bdraft\b|\bborrador\b/i;
const limpia = (u) => { const x = new URL(u, ORIGEN); x.hash = ""; x.search = ""; return x.href.replace(/\/$/, "") || ORIGEN; };

const hallazgos = []; // { nivel: "error" | "aviso" | "nota", pagina, texto }
const anota = (nivel, pagina, texto) => hallazgos.push({ nivel, pagina, texto });

// ── Lo que se pide una sola vez por sitio ─────────────────────────────────
async function pide(ruta) {
  try { const r = await fetch(ORIGEN + ruta, { redirect: "follow" }); return { ok: r.ok, estado: r.status, texto: r.ok ? await r.text() : "" }; }
  catch { return { ok: false, estado: "sin respuesta", texto: "" }; }
}
const robots = await pide("/robots.txt");
const mapa = await pide("/sitemap.xml");
const llms = await pide("/llms.txt");
const icono = await pide("/favicon.ico");
if (!robots.ok) anota("aviso", "/robots.txt", "No hay robots.txt.");
else if (/^\s*Disallow:\s*\/\s*$/im.test(robots.texto) && !/Allow:\s*\//i.test(robots.texto)) anota("aviso", "/robots.txt", "El robots.txt le cierra el sitio entero a los buscadores. Correcto en un borrador, grave en el sitio real.");
if (!mapa.ok) anota("aviso", "/sitemap.xml", "No hay sitemap.xml.");
if (!llms.ok) anota("nota", "/llms.txt", "No hay llms.txt (resumen del sitio para asistentes de IA).");
if (!icono.ok) anota("aviso", "/favicon.ico", "No hay icono de pestaña.");

const cola = [limpia(inicio)];
for (const m of mapa.texto.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  // El sitemap puede nombrar el dominio definitivo aunque se audite una copia.
  const u = new URL(m[1]); cola.push(limpia(ORIGEN + u.pathname));
}

// ── El recorrido ──────────────────────────────────────────────────────────
const navegador = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const contexto = await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const pagina = await contexto.newPage();
const vistas = new Map();      // url → datos
const estados = new Map();     // url → código
const imagenes = new Map();    // src → Set(páginas)
const enlaces = [];            // { desde, a, ancla, texto }

while (cola.length && vistas.size < MAX) {
  const url = cola.shift();
  if (vistas.has(url)) continue;
  let resp;
  try { resp = await pagina.goto(url, { waitUntil: "networkidle", timeout: 45000 }); } catch { resp = null; }
  const estado = resp ? resp.status() : 0;
  const ruta = url.replace(ORIGEN, "") || "/";
  estados.set(url, estado);
  if (estado !== 200) { vistas.set(url, { ruta, estado }); anota("error", ruta, `La página responde ${estado || "sin respuesta"}.`); continue; }
  if (!/html/.test(resp.headers()["content-type"] || "")) { vistas.set(url, { ruta, estado, omitida: true }); continue; }

  const d = await pagina.evaluate(() => {
    const visible = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
    const meta = (sel, attr = "content") => document.querySelector(sel)?.getAttribute(attr) || null;
    const principal = document.querySelector("main") || document.body;
    const esBoton = (el) => {
      if (!visible(el)) return false;
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      const fondo = s.backgroundColor, pintado = fondo && !/rgba?\(0, 0, 0, 0\)|transparent/.test(fondo);
      const borde = parseFloat(s.borderTopWidth) > 0 || /inset/.test(s.boxShadow);
      if (r.height < 36 || r.width < 80) return false;
      // Un botón de verdad, o una tarjeta entera que es un enlace (con su foto o su título adentro).
      return ((pintado || borde) && parseFloat(s.paddingLeft) >= 10) || (el.tagName === "A" && (r.height >= 120 || !!el.querySelector("img, h2, h3")));
    };
    const candidatos = [...principal.querySelectorAll("a[href], button")].filter(esBoton);
    const primero = candidatos[0];
    const chicos = [...document.querySelectorAll("a[href], button")].filter(visible).filter((el) => {
      const r = el.getBoundingClientRect(); const enTexto = el.closest("p, li, address, figcaption, small") && el.tagName === "A";
      return !enTexto && (r.width < 24 || r.height < 24);
    }).length;
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch { return "ROTO"; } });
    const tipos = []; const saca = (x) => { if (Array.isArray(x)) x.forEach(saca); else if (x && typeof x === "object") { if (x["@type"]) tipos.push([].concat(x["@type"]).join("+")); if (x["@graph"]) saca(x["@graph"]); } };
    ld.forEach(saca);
    return {
      titulo: document.title, descripcion: meta('meta[name="description"]'), h1: document.querySelectorAll("h1").length,
      idioma: document.documentElement.lang || null, canonico: meta('link[rel="canonical"]', "href"),
      alternativas: document.querySelectorAll('link[rel="alternate"][hreflang]').length, og: meta('meta[property="og:image"]'),
      noindex: /noindex/i.test(meta('meta[name="robots"]') || ""), ldRoto: ld.includes("ROTO"), tipos,
      texto: principal.innerText, ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
      enlaces: [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), texto: (a.innerText || a.getAttribute("aria-label") || "").trim().slice(0, 40) })),
      sinAlt: [...document.querySelectorAll("img:not([alt])")].length,
      // Las miniaturas que están dentro de un enlace son un adelanto de otra página, no una imagen repetida.
      imgs: [...principal.querySelectorAll("img")].filter((i) => i.naturalWidth >= 200 && !i.closest("a")).map((i) => i.currentSrc || i.src),
      lectura: !!principal.querySelector("article") || !!principal.closest("article"),
      primerBoton: primero ? { y: Math.round(primero.getBoundingClientRect().top + scrollY), texto: (primero.innerText || "").trim().slice(0, 40) } : null,
      alto: document.documentElement.scrollHeight, chicos,
    };
  });

  // Desborde en el teléfono más angosto que todavía se vende.
  await pagina.setViewportSize({ width: 360, height: 780 });
  d.desborde = await pagina.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await pagina.setViewportSize({ width: 390, height: 844 });

  if (AXE) {
    await pagina.addScriptTag({ content: AXE });
    d.axe = await pagina.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] })).violations.map((v) => `${v.id} (${v.nodes.length})`));
  }
  vistas.set(url, { ruta, estado, ...d });

  // ── Hallazgos de esta página
  if (d.h1 !== 1) anota("error", ruta, `Tiene ${d.h1} títulos H1; tiene que haber uno.`);
  if (!d.titulo) anota("error", ruta, "No tiene título.");
  else if (d.titulo.length > 65) anota("nota", ruta, `Título de ${d.titulo.length} caracteres; Google corta cerca de 60.`);
  if (!d.descripcion) anota("aviso", ruta, "No tiene descripción para buscadores.");
  else if (d.descripcion.length < 50 || d.descripcion.length > 165) anota("nota", ruta, `Descripción de ${d.descripcion.length} caracteres; lo cómodo es entre 50 y 160.`);
  if (!d.idioma) anota("error", ruta, "El HTML no declara idioma (`lang`).");
  if (!d.noindex) {
    if (!d.canonico) anota("aviso", ruta, "No declara dirección canónica.");
    if (!d.og) anota("aviso", ruta, "No tiene imagen para compartir (og:image).");
    if (!d.tipos.length) anota("nota", ruta, "No tiene datos estructurados.");
  }
  if (d.ldRoto) anota("error", ruta, "Hay datos estructurados que no se pueden leer (JSON roto).");
  if (d.sinAlt) anota("error", ruta, `${d.sinAlt} imágenes sin atributo alt.`);
  if (d.desborde > 1) anota("error", ruta, `La página se desborda ${d.desborde}px hacia el costado a 360px.`);
  if (d.chicos) anota("nota", ruta, `${d.chicos} botones o enlaces de menos de 24px, difíciles de tocar.`);
  if (d.axe?.length) anota("error", ruta, `Accesibilidad (axe): ${d.axe.join(", ")}.`);
  for (const linea of d.texto.split("\n")) if (BORRADOR.test(linea)) anota("aviso", ruta, `Texto que parece de borrador: «${linea.trim().slice(0, 80)}»`);
  if (!d.noindex && d.alto > 1400) {
    // En un artículo la acción es leer: que el botón esté al final es lo esperable, y va como nota.
    const nivel = d.lectura ? "nota" : "aviso";
    if (!d.primerBoton) anota("nota", ruta, "No hay ningún botón de acción en la página.");
    else if (d.primerBoton.y > 844) anota(nivel, ruta, `El primer botón («${d.primerBoton.texto}») aparece a ${d.primerBoton.y}px: hay que bajar ${(d.primerBoton.y / 844).toFixed(1)} pantallas para encontrarlo.`);
  }

  for (const src of d.imgs) {
    let clave = src; try { const u = new URL(src); clave = u.searchParams.get("url") || u.pathname; } catch { /* se queda */ }
    if (!imagenes.has(clave)) imagenes.set(clave, new Set());
    // La misma página en otro idioma (/es/…, /en/…) cuenta como una sola.
    imagenes.get(clave).add(ruta.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/");
  }
  for (const e of d.enlaces) {
    const h = e.href;
    if (!h || h === "#") { anota("error", ruta, `Enlace vacío: «${e.texto}».`); continue; }
    if (/^(mailto:|tel:|sms:|javascript:)/.test(h)) continue;
    if (h.startsWith("#")) { if (h.length > 1 && !d.ids.includes(decodeURIComponent(h.slice(1)))) anota("error", ruta, `Ancla rota: ${h} («${e.texto}»).`); continue; }
    let u; try { u = new URL(h, url); } catch { anota("error", ruta, `Enlace mal escrito: ${h}`); continue; }
    if (u.origin !== ORIGEN) continue;
    const destino = limpia(u.href);
    enlaces.push({ desde: ruta, a: destino, ancla: u.hash.slice(1), texto: e.texto });
    if (!vistas.has(destino) && !cola.includes(destino) && !/\.(pdf|jpe?g|png|webp|svg|zip|ico|xml|txt)$/i.test(u.pathname)) cola.push(destino);
  }
}

// ── Enlaces internos: que lleguen, y que el ancla exista ──────────────────
for (const e of enlaces) {
  if (!estados.has(e.a)) { try { const r = await fetch(e.a, { redirect: "follow" }); estados.set(e.a, r.status); } catch { estados.set(e.a, 0); } }
  const est = estados.get(e.a);
  if (est !== 200) anota("error", e.desde, `Enlace roto (${est || "sin respuesta"}): ${e.a.replace(ORIGEN, "") || "/"} («${e.texto}»).`);
  else if (e.ancla) { const v = vistas.get(e.a); if (v?.ids && !v.ids.includes(decodeURIComponent(e.ancla))) anota("error", e.desde, `Ancla rota: ${e.a.replace(ORIGEN, "")}#${e.ancla} («${e.texto}»).`); }
}
await navegador.close();

// ── Lo que solo se ve mirando el sitio entero ─────────────────────────────
const paginas = [...vistas.values()].filter((v) => v.estado === 200 && !v.omitida);
const repetidos = (campo, nombre) => {
  const m = new Map();
  for (const p of paginas) if (p[campo] && !p.noindex) m.set(p[campo], [...(m.get(p[campo]) || []), p.ruta]);
  for (const [valor, rs] of m) if (rs.length > 1) anota("aviso", rs[0], `${nombre} repetido en ${rs.length} páginas (${rs.join(", ")}): «${valor.slice(0, 60)}»`);
};
repetidos("titulo", "Título"); repetidos("descripcion", "Descripción");
for (const [src, rs] of imagenes) if (rs.size >= 2) anota(rs.size >= 3 ? "aviso" : "nota", [...rs][0], `Imagen repetida en ${rs.size} páginas (${[...rs].join(", ")}): ${src.split("/").pop()}`);

// ── El informe ────────────────────────────────────────────────────────────
const unicos = [...new Map(hallazgos.map((h) => [h.nivel + h.pagina + h.texto, h])).values()];
const de = (n) => unicos.filter((h) => h.nivel === n);
const bloque = (titulo, lista) => lista.length ? [`## ${titulo} (${lista.length})`, "", ...lista.map((h) => `- \`${h.pagina}\` ${h.texto}`), ""] : [];
const fila = (p) => `| \`${p.ruta}\` | ${p.h1 === 1 ? "✓" : "✗"} | ${p.descripcion ? "✓" : "✗"} | ${p.noindex ? "noindex" : p.canonico ? "✓" : "✗"} | ${p.tipos?.length ? p.tipos.slice(0, 3).join(", ") : "ninguno"} | ${p.primerBoton ? p.primerBoton.y + "px" : "ninguno"} | ${p.axe ? p.axe.length : "s/d"} |`;
const informe = [
  `# Auditoría de ${ORIGEN}`, "",
  `${new Date().toISOString().slice(0, 10)} · ${paginas.length} páginas recorridas en un teléfono de 390 px${vistas.size >= MAX ? ` (tope de ${MAX})` : ""}`, "",
  `**${de("error").length} errores · ${de("aviso").length} avisos · ${de("nota").length} notas**`, "",
  `robots.txt ${robots.ok ? "✓" : "✗"} · sitemap.xml ${mapa.ok ? "✓" : "✗"} · llms.txt ${llms.ok ? "✓" : "✗"} · icono ${icono.ok ? "✓" : "✗"} · axe ${AXE ? "✓" : "no instalado"}`, "",
  ...bloque("Errores: hay que arreglarlos", de("error")),
  ...bloque("Avisos: conviene mirarlos", de("aviso")),
  ...bloque("Notas", de("nota")),
  "## Página por página", "",
  "| Página | H1 | Descripción | Canónico | Datos estructurados | Primer botón | axe |", "|---|---|---|---|---|---|---|",
  ...paginas.sort((a, b) => a.ruta.localeCompare(b.ruta)).map(fila), "",
].join("\n");
fs.writeFileSync(SALIDA, informe);

console.log(`\n${ORIGEN}: ${paginas.length} páginas · ${de("error").length} errores · ${de("aviso").length} avisos · ${de("nota").length} notas`);
for (const h of [...de("error"), ...de("aviso")].slice(0, 40)) console.log(`  [${h.nivel}] ${h.pagina} ${h.texto}`);
console.log(`\nInforme completo: ${SALIDA}`);
process.exit(de("error").length ? 1 : 0);
