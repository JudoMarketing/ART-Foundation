import { chromium } from "playwright";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const BASE = process.env.BASE || "http://127.0.0.1:3000";
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const res = [];
const ok = (n, c, extra = "") => res.push(`${c ? "OK  " : "FALLA"} ${n}${extra ? " :: " + extra : ""}`);

// PDF mínimo para el chequeo policial del voluntariado.
const PDF = path.join(os.tmpdir(), "prueba-artxpwd.pdf");
fs.writeFileSync(PDF, "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");

async function llenarVisible(p) {
  // Radios y casillas: el primero de cada grupo visible.
  const grupos = await p.$$eval("form input[type=radio], form input[type=checkbox]", (els) =>
    [...new Set(els.filter((e) => e.offsetParent !== null).map((e) => e.name))]);
  for (const g of grupos) {
    const loc = p.locator(`form input[name="${g}"]`).first();
    if (await loc.isVisible()) await loc.check({ force: true }).catch(() => {});
  }
  const campos = await p.$$("form input:not([type=radio]):not([type=checkbox]):not([type=hidden]), form textarea, form select");
  for (const el of campos) {
    if (!(await el.isVisible())) continue;
    const t = (await el.getAttribute("type")) || (await el.evaluate((e) => e.tagName.toLowerCase()));
    const name = (await el.getAttribute("name")) || "";
    if (name === "website") continue;
    const val = await el.inputValue().catch(() => "");
    if (val) continue;
    if (t === "email") await el.fill("prueba@example.com");
    else if (t === "tel") await el.fill("305 555 0100");
    else if (t === "number") await el.fill("2");
    else if (t === "date") {
      const d = new Date(); const esNac = /birth|dob|nac/i.test(name);
      if (esNac) d.setFullYear(d.getFullYear() - 25); else d.setDate(d.getDate() - 30);
      await el.fill(d.toISOString().slice(0, 10));
    } else if (t === "file") await el.setInputFiles(PDF);
    else if (t === "select") await el.selectOption({ index: 1 }).catch(() => {});
    else if (/zip/i.test(name)) await el.fill("33186");
    else await el.fill("Prueba");
  }
}

async function recorrer(nombre, ruta, api) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(6000);
  let enviado = null;
  await p.route("**" + api, async (r) => { enviado = r.request().postData()?.length ?? 0; await r.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }); });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE + ruta, { waitUntil: "networkidle" });
  // Primero: "Siguiente" con el paso vacío tiene que frenar y avisar.
  const sig = p.locator("form button", { hasText: /Next|Siguiente/ });
  if (await sig.count()) {
    await sig.first().click(); await p.waitForTimeout(200);
    const aviso = await p.locator("form [aria-live] li").count();
    ok(`${nombre}: paso vacío no avanza`, aviso > 0, `${aviso} errores`);
  }
  let pasos = 0;
  for (let i = 0; i < 14; i++) {
    await llenarVisible(p);
    const enviar = p.locator("form button[type=submit]");
    if (await enviar.count() && await enviar.first().isVisible()) {
      await llenarVisible(p);
      await enviar.first().click(); await p.waitForTimeout(700);
      if (enviado === null) { const e = await p.locator("form [aria-live] li").allInnerTexts(); ok(`${nombre}: envío`, false, "frenó en el último paso: " + e.join(" | ")); }
      break;
    }
    const antes = await p.locator("form h2").first().innerText();
    if (process.env.VERBOSO) console.log(nombre, "paso:", antes);
    await sig.first().click(); await p.waitForTimeout(350);
    const despues = await p.locator("form h2").first().innerText().catch(() => "");
    if (antes === despues) {
      const e = await p.locator("form [aria-live] li").allInnerTexts();
      ok(`${nombre}: paso "${antes}"`, false, "no avanza: " + e.join(" | ")); break;
    }
    pasos++;
  }
  ok(`${nombre}: recorrido completo (${pasos + 1} pasos) y enviado`, enviado !== null, enviado !== null ? `${enviado} bytes` : "");
  if (enviado !== null) { const h = await p.locator("main h2").first().innerText(); ok(`${nombre}: pantalla de confirmación`, !(await p.locator("form").count()), h); }
  ok(`${nombre}: sin errores de JavaScript`, errs.length === 0, errs.join(" | "));
  await p.close();
}

const seguro = async (n, r, a) => { try { await recorrer(n, r, a); } catch (e) { ok(n + ": recorrido", false, String(e.message).split("\n")[0]); } };
for (const pre of ["", "/es"]) {
  await seguro("ayuda con la cuota" + pre, pre + "/classes/financing", "/api/financing");
  await seguro("voluntariado" + pre, pre + "/volunteer/apply", "/api/volunteer");
  await seguro("inscripción" + pre, pre + "/register/apply?class=art,guitar", "/api/intake");
}

// ── Contacto
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  let cuerpo = null, modo = 200;
  await p.route("**/api/contact", async (r) => { cuerpo = r.request().postData(); await r.fulfill({ status: modo, contentType: "application/json", body: modo === 200 ? '{"ok":true}' : '{"error":"envio"}' }); });
  await p.goto(BASE + "/contact", { waitUntil: "networkidle" });
  await p.click("form button[type=submit]"); await p.waitForTimeout(200);
  ok("contacto: vacío no envía y lista lo que falta", cuerpo === null && (await p.locator("form [aria-live] li").count()) === 3);
  await p.fill("#name", "Ana Prueba"); await p.fill("#email", "ana@example"); await p.fill("#message", "Hola");
  await p.click("form button[type=submit]"); await p.waitForTimeout(200);
  ok("contacto: correo mal escrito se frena", cuerpo === null && (await p.locator("#email-err").count()) === 1);
  await p.fill("#email", "ana@example.com");
  modo = 502; await p.click("form button[type=submit]"); await p.waitForTimeout(400);
  ok("contacto: si el envío falla, avisa y da el teléfono", /305/.test(await p.locator("form [role=alert]").innerText().catch(() => "")));
  modo = 200; await p.click("form button[type=submit]"); await p.waitForTimeout(400);
  ok("contacto: envío y confirmación", (await p.locator("[role=status] h3").count()) === 1 && /topic"\r\n\r\ngeneral/.test(cuerpo || ""));
  await p.click("[role=status] button"); await p.waitForTimeout(200);
  ok("contacto: 'enviar otro mensaje' devuelve el formulario", (await p.locator("form #name").count()) === 1);

  // Llegando desde Donar
  await p.goto(BASE + "/donate", { waitUntil: "networkidle" });
  await p.locator("a", { hasText: "Give $50" }).click(); await p.waitForURL(/contact/); await p.waitForTimeout(500);
  ok("donar → contacto: tema y monto puestos", (await p.locator("input[value=donation]").isChecked()) && (await p.inputValue("#amount")) === "50", p.url());
  await p.fill("#name", "Ana"); await p.fill("#email", "ana@example.com"); cuerpo = null;
  await p.click("form button[type=submit]"); await p.waitForTimeout(400);
  ok("donar → contacto: se envía solo con el monto", /amount"\r\n\r\n50/.test(cuerpo || "") && /donation/.test(cuerpo || ""));

  // Llegando desde la tienda
  await p.goto(BASE + "/es/store", { waitUntil: "networkidle" });
  await p.locator("a", { hasText: "Preguntar por esta pieza" }).first().click(); await p.waitForURL(/contact/); await p.waitForTimeout(500);
  const pieza = new URL(p.url()).searchParams.get("piece");
  ok("tienda → contacto: la pieza a la vista", (await p.locator("input[value=piece]").isChecked()) && (await p.locator("form img").count()) === 1, pieza);
  await p.fill("#name", "Ana"); await p.fill("#email", "ana@example.com"); await p.fill("#message", "¿Cuánto cuesta?"); cuerpo = null;
  await p.click("form button[type=submit]"); await p.waitForTimeout(400);
  ok("tienda → contacto: se envía con la pieza", (cuerpo || "").includes(pieza));
  await p.close();
}

// ── Otros botones con estado
{
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  await p.click("header button"); await p.waitForTimeout(200);
  ok("menú móvil: abre y muestra los enlaces", await p.locator("#menu-movil a", { hasText: "Classes" }).first().isVisible());
  await p.locator("header a", { hasText: /^ES$|Español/ }).last().click(); await p.waitForURL(/\/es$/);
  ok("cambio de idioma en móvil", /\/es$/.test(p.url()));
  await p.goto(BASE + "/classes", { waitUntil: "networkidle" });
  const elegir = p.locator("button", { hasText: "Choose this class" });
  await elegir.nth(0).click(); await elegir.nth(0).click().catch(() => {});
  await p.locator("button", { hasText: /Choose this class|Add this class/ }).first().click();
  await p.waitForTimeout(200);
  const seguir = p.locator("a", { hasText: "Continue to register" }).first();
  const href = await seguir.getAttribute("href");
  ok("elegir clases: el botón de seguir lleva las clases elegidas", /register\/apply\?/.test(href || ""), href);
  await seguir.click(); await p.waitForURL(/register\/apply/);
  ok("elegir clases → inscripción", /register\/apply/.test(p.url()));
  // Vuelta arriba al cambiar de página desde el pie
  await p.goto(BASE + "/about", { waitUntil: "networkidle" });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(200);
  await p.locator("footer a", { hasText: "Donate" }).first().click(); await p.waitForURL(/donate/); await p.waitForTimeout(600);
  ok("página nueva empieza arriba", (await p.evaluate(() => window.scrollY)) < 5, "scrollY=" + (await p.evaluate(() => window.scrollY)));
  await p.close();
}
console.log(res.join("\n"));
await b.close();
