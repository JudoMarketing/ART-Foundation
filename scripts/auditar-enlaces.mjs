import { chromium } from "playwright";
const BASE = process.env.BASE || "http://127.0.0.1:3000";
const rutas = ["/", "/about", "/classes", "/classes/financing", "/store", "/donate", "/volunteer", "/volunteer/apply",
  "/register", "/register/apply", "/register/apply?class=art", "/blog", "/blog/another-point-of-view", "/blog/beyond-sight", "/blog/where-art-meets-science", "/blog/may-4th-art-theatre-event", "/blog/how-to-fight-for-your-childs-iep", "/blog/psychology-and-child-development", "/contact", "/terms", "/privacy", "/accessibility"];
const todas = [...rutas, ...rutas.map((r) => (r === "/" ? "/es" : "/es" + r))];
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const estado = new Map(); const problemas = []; const externos = new Set(); const botones = [];
async function codigo(u) {
  if (estado.has(u)) return estado.get(u);
  let c; try { const r = await fetch(u, { redirect: "follow" }); c = r.status; } catch (e) { c = "ERR"; }
  estado.set(u, c); return c;
}
const borrador = /on the way|coming soon|draft|lorem|todo:|en camino|pr[oó]ximamente|borrador|not for sale online yet|todav[ií]a no/i;
for (const r of todas) {
  const resp = await p.goto(BASE + r, { waitUntil: "networkidle" }).catch(() => null);
  const st = resp ? resp.status() : "ERR";
  if (st !== 200) { problemas.push(`[PÁGINA ${st}] ${r}`); continue; }
  const datos = await p.evaluate(() => {
    const vis = (el) => { const s = getComputedStyle(el); return s.display !== "none" && s.visibility !== "hidden"; };
    const as = [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.getAttribute("href"), txt: (a.innerText || a.getAttribute("aria-label") || "").trim().slice(0, 50), vis: vis(a) }));
    const bs = [...document.querySelectorAll("button")].map((x) => ({ txt: (x.innerText || x.getAttribute("aria-label") || "").trim().slice(0, 50), type: x.type, dis: x.disabled, enForm: !!x.closest("form"), vis: vis(x) }));
    const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
    const h1 = document.querySelectorAll("h1").length;
    return { as, bs, ids, h1, texto: document.querySelector("main")?.innerText || "", title: document.title,
      og: document.querySelector('meta[property="og:image"]')?.content || null, desc: document.querySelector('meta[name="description"]')?.content || null };
  });
  if (datos.h1 !== 1) problemas.push(`[H1 x${datos.h1}] ${r}`);
  if (!datos.og) problemas.push(`[sin og:image] ${r}`);
  if (!datos.desc) problemas.push(`[sin description] ${r}`);
  for (const linea of datos.texto.split("\n")) if (borrador.test(linea)) problemas.push(`[texto de borrador] ${r} :: "${linea.trim().slice(0, 90)}"`);
  for (const a of datos.as) {
    const h = a.href;
    if (!h || h === "#") { problemas.push(`[enlace vacío] ${r} :: "${a.txt}"`); continue; }
    if (/^(mailto:|tel:)/.test(h)) { externos.add(h); continue; }
    if (/^https?:/.test(h)) { externos.add(h); continue; }
    if (h.startsWith("#")) { if (!datos.ids.includes(h.slice(1))) problemas.push(`[ancla rota] ${r} → ${h} "${a.txt}"`); continue; }
    const [ruta, ancla] = h.split("#");
    const c = await codigo(BASE + ruta);
    if (c !== 200) problemas.push(`[ENLACE ${c}] ${r} → ${h} "${a.txt}"`);
    else if (ancla) {
      const q = await b.newPage(); await q.goto(BASE + ruta, { waitUntil: "domcontentloaded" });
      const ok = await q.evaluate((i) => !!document.getElementById(i), ancla); await q.close();
      if (!ok) problemas.push(`[ancla rota] ${r} → ${h} "${a.txt}"`);
    }
  }
  for (const x of datos.bs) botones.push(`${r} :: [${x.type}${x.enForm ? " en form" : ""}${x.dis ? " DESACTIVADO" : ""}] "${x.txt}"`);
}
console.log("=== PROBLEMAS (" + problemas.length + ") ===");
[...new Set(problemas)].forEach((x) => console.log(x));
console.log("\n=== EXTERNOS ===");
[...externos].sort().forEach((x) => console.log(x));
console.log("\n=== BOTONES (únicos por texto) ===");
const vistos = new Set();
for (const x of botones) { const k = x.replace(/^\/es/, "").replace(/^\S+ ::/, ""); if (!vistos.has(k)) { vistos.add(k); console.log(x); } }
await b.close();
