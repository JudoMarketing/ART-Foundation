# Buscadores y asistentes de IA

Qué tiene puesto el sitio para que lo encuentren Google, Bing, ChatGPT,
Copilot, Perplexity y Gemini, y qué falta que solo puede hacer el dueño.

## Lo que ya está en el código

| Qué | Dónde | Para qué |
|---|---|---|
| Título y descripción propios por página | `generateMetadata` de cada página | El texto del resultado de búsqueda |
| Canónico y alternativas de idioma (`hreflang`) | `src/lib/seo.ts` | Que inglés y español no compitan entre sí |
| `sitemap.xml` con los dos idiomas y los artículos | `src/app/sitemap.ts` | La lista de direcciones |
| `robots.txt` | `src/app/robots.ts` | Abre el sitio a buscadores y a los rastreadores de IA nombrados uno por uno; cierra formularios y `/admin` |
| Datos estructurados (schema.org) | `src/lib/datos-estructurados.tsx` | La fundación (ONG, 501(c)(3), dirección, teléfono, redes) en todas las páginas; las tres clases con horario, lugar y precio; las preguntas frecuentes; cada artículo del blog con autor y fecha |
| Preguntas frecuentes visibles | `src/content/faq.ts`, en `/classes` | Respuestas cortas que un buscador o un asistente puede citar tal cual. Precios y horarios se calculan de `content/site.ts`, no están escritos a mano |
| `/llms.txt` | `src/app/llms.txt/route.ts` | Resumen del sitio para asistentes de IA: quién es, cuánto cuesta, dónde queda, enlaces |
| Imagen para compartir | `public/og.jpg` y la portada de cada artículo | La vista previa en WhatsApp, redes y resultados |
| 301 desde las direcciones del WordPress | `next.config.ts` | No perder lo que Google ya tenía indexado |

Regla: en los datos estructurados no va nada que no esté también a la vista
en la página.

## El borrador no se indexa

Mientras `NEXT_PUBLIC_SITE_URL` no sea el dominio real, `robots.txt` cierra
todo. Hoy esa variable **no está puesta** en Vercel, así que el sitio de
prueba se presenta como si fuera el real. Hay que ponerla en
`https://art-foundation.vercel.app` hasta el día del cambio de dominio, y ese
día quitarla.

## Lo que tiene que hacer el dueño, una vez conectado el dominio

1. **Google Search Console**: agregar la propiedad, copiar el código de
   verificación en la variable `GOOGLE_SITE_VERIFICATION` de Vercel, y enviar
   `https://artfoundation-x-pwd.com/sitemap.xml`.
2. **Bing Webmaster Tools**: lo mismo con `BING_SITE_VERIFICATION`. Bing deja
   importar todo desde Search Console en un paso. Bing es además la fuente de
   búsqueda de ChatGPT y de Copilot, así que este paso cuenta doble.
3. **Perfil de Google Business** de la fundación: que el nombre, la dirección
   y el teléfono sean idénticos a los del sitio.
4. **Instagram y Facebook**: confirmar que los enlaces del sitio son los
   correctos. Los datos estructurados los declaran como perfiles oficiales.

## Cómo se revisa

`npm run auditar -- https://la-direccion` recorre el sitio y avisa de páginas
sin descripción, sin canónico, sin datos estructurados, con títulos repetidos
o con el `robots.txt` cerrado.
