import { chromium } from "playwright";
import fs from "node:fs";
const BASE = process.env.BASE || "http://127.0.0.1:3000";
const axe = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const base = ["/", "/about", "/classes", "/classes/financing", "/store", "/donate", "/volunteer", "/volunteer/apply", "/register",
  "/register/apply?class=art", "/blog", "/blog/where-art-meets-science", "/blog/beyond-sight", "/blog/may-4th-art-theatre-event",
  "/contact", "/contact?topic=donation&amount=25", "/contact?topic=piece&piece=naturaleza-01", "/terms", "/privacy", "/accessibility"];
const rutas = [...base, ...base.map((r) => (r === "/" ? "/es" : "/es" + r))];
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
let total = 0;
for (const ancho of [1280, 390, 360]) {
  const p = await b.newPage({ viewport: { width: ancho, height: 850 } });
  for (const r of rutas) {
    await p.goto(BASE + r, { waitUntil: "networkidle" });
    await p.waitForTimeout(150);
    const desborde = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (desborde > 1) { total++; console.log(`DESBORDE ${ancho}px ${r}: +${desborde}px`); }
    if (ancho === 360) continue;
    await p.addScriptTag({ content: axe });
    const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"] })).violations
      .map((x) => ({ id: x.id, n: x.nodes.length, ej: x.nodes.slice(0, 2).map((n) => n.target.join(" ") + " :: " + (n.any[0]?.message || n.failureSummary || "").slice(0, 150)) })));
    for (const x of v) { total++; console.log(`${ancho}px ${r} [${x.id} x${x.n}]\n   ${x.ej.join("\n   ")}`); }
  }
  await p.close();
}
console.log("TOTAL problemas:", total, "en", rutas.length, "páginas");
await b.close();
