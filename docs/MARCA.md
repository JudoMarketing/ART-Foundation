# Marca y accesibilidad

La paleta sale del manual de marca de la fundación. Lo que se ajustó, se
ajustó porque no pasaba contraste, no por gusto.

## La paleta: la del manual de marca

Desde diciembre de 2026 la paleta sale del **manual de marca** de la
fundación (SRP, octubre de 2023), no del sitio viejo. El manual define cuatro
colores y sus tintes al 60, 40 y 20 %:

| Color | Pleno | 60 % | 40 % | 20 % |
|---|---|---|---|---|
| Magenta | `#e6007e` | `#f066b2` | `#f599cb` | `#facce5` |
| Cian | `#009fe3` | `#66c5ee` | `#99d9f4` | `#ccecf9` |
| Verde | `#afca0b` | `#cfdf6d` | `#dfea9d` | `#eff4ce` |
| Gris | `#575756` | `#9a9a9a` | `#bcbcbb` | `#dddddd` |

El cliente pidió que el sitio fuera **más pastel y menos contrastado**. La
respuesta está en el propio manual: los fondos son los tintes, y el texto es
el gris de la marca, no negro.

**La regla, en una frase:** los tintes son para rellenar, los `-ink` son para
leer, y el color pleno queda para el logo y los iconos.

Todos los tokens viven en `src/app/globals.css`, en el bloque `@theme`.

### Contraste, medido

Pastel no puede querer decir ilegible. Cada pareja que se usa para texto está
medida contra WCAG 2.2 AA (pide 4.5:1):

| Pareja | Contraste |
|---|---|
| Texto `ink` `#3d3d3c` sobre blanco | 10.87:1 |
| Texto secundario `ink-soft` `#575756` sobre blanco | 7.23:1 |
| `ink-soft` sobre rosa claro `brand-soft` | 5.88:1 |
| `ink-soft` sobre celeste claro `sky-soft` | 6.34:1 |
| `ink-soft` sobre verde claro `leaf-soft` | 6.73:1 |
| Enlace `brand-ink` `#b30062` sobre blanco | 6.79:1 |
| Enlace `brand-ink` sobre `brand-soft` | 5.52:1 |
| `sky-ink` `#005f88` sobre `sky-soft` | 6.15:1 |
| `leaf-ink` `#4c5905` sobre `leaf-soft` | 7.13:1 |
| Blanco sobre `brand-solid` `#dd0079` (botón principal) | 4.83:1 |
| `brand-deep` sobre `brand-20` (botón suave) | 6.80:1 |
| `ink` sobre `brand-40` / `sky-40` / `leaf-40` (botones de clase) | 5.33 / 7.04 / 8.49:1 |

El magenta pleno del manual (`#e6007e`) con letra blanca da 4.4:1, que no
pasa. Por eso el botón principal usa `#dd0079`, que a la vista es el mismo y
pasa.

### Los botones: tres niveles

| Clase | Qué es | Dónde |
|---|---|---|
| `btn-fuerte` | Magenta con letra blanca | **La** acción de la pantalla. Una sola. |
| `btn-suave` | Rosa al 20 % con letra magenta oscura | La segunda acción. |
| `btn-linea` | Blanco con borde gris | Todo lo demás: llamar, redes, volver. |
| `btn-arte` / `btn-teatro` / `btn-guitarra` | Tinte al 40 % del color de cada clase | Solo en el selector de clases. |

### Reglas que salieron de la revisión del cliente

- **Un botón rosa claro (`btn-suave`) no va sobre fondo rosa.** Sobre un
  tinte, el botón secundario es `btn-linea` (blanco).
- **La acción va en la cabecera de la página**, no después de tres secciones.
- **En teléfono la foto de portada va vertical**, para que el recorte no se
  quede con la mesa.
- **La portada no se rediseña para arreglar un detalle.** En diciembre de
  2026 se le agregaron adornos (barritas de color en los títulos, esquinas
  alrededor de las fotos, una cinta de datos, una franja de cierre) y el
  cliente pidió volver atrás: se había perdido el concepto. Quedó la portada
  de antes con tres ajustes chicos. Un pedido de "se ve económica" se resuelve
  primero con lo que ya hay, y se muestra antes de cambiar la estructura.

### El logo y las tramas

`public/marca/logo.svg` y `simbolo.svg` son el logo real, en vector, sacado
del PDF del manual. El símbolo dice **ART** arriba y **xpwd** abajo: la "x"
en magenta y "pwd" en un gris más oscuro que el marco (`#4a4a49`). La primera
extracción solo se quedó con el gris del marco y el logo salió sin "pwd"; si
se vuelve a sacar del PDF, hay que traer los dos grises. Las cuatro tramas de línea (`trama-teatro`, `-pintura`,
`-musica`, `-mixto`) también salen del manual y van en blanco sobre los
tintes, en las cabeceras y en el pie, igual que en el sitio anterior.

El icono de la pestaña (`public/favicon.ico`, `apple-touch-icon.png`) es el
símbolo.

> Lo que sigue hasta "Tipografía" es la historia de cómo se llegó acá. Los
> valores de color que menciona son los de borradores anteriores.

## El color es acento, nunca superficie

Esta es la regla que rige todo el aspecto del sitio, y llegó después de una
corrección del cliente: **el primer borrador se veía infantil**.

El diagnóstico, concreto:

| Lo que había | Por qué leía como infantil |
|---|---|
| Cinco secciones de magenta a sangre, con el borde superior ondulado como papel rasgado | Color saturado a pantalla completa más un corte hecho a tijera |
| Tres bloques seguidos de magenta, cian y verde plenos | Cuatro colores saturados peleando entre sí es el lenguaje de un aula de jardín |
| Tarjetas con borde de 2px de un color distinto cada una | Una fila de tarjetas se leía como una caja de lápices |
| Botones en píldora completa, tres colores distintos en la misma pantalla | Botonera de juguete, y la acción principal no se distinguía |
| Veintisiete iconos de cuatro colores, a 80 y 96 píxeles | A ese tamaño y con esa paleta, imágenes prediseñadas |
| Esquinas de 20px y trama de puntos sobre los fondos claros | Redondeo de app de juegos y papel de cuaderno |

Ninguna de esas decisiones estaba mal por separado. Juntas daban una sola
lectura, y el sitio también lo miran adultos que están decidiendo dónde poner
su dinero y padres que deciden dónde dejar a su hijo.

### La corrección de la corrección

La primera pasada arregló el problema y creó otro: sacó el color saturado y
puso **secciones enteras de tinta casi negra** en su lugar, catorce en total,
más la portada. El dueño lo devolvió en una frase: *"esos negros están
terribles"*, y tenía razón otra vez.

El sitio que la fundación tiene hoy es luminoso, rosa y celeste. Ese ambiente
no era el problema. El problema era la **saturación**, no la claridad: un
magenta `#eb008b` a sangre grita, un rosa `#fce2f2` a sangre respira. Se puede
tener un sitio claro y cálido sin que parezca un aula de jardín, y eso es lo
que hay ahora: los tintes claros de la casa como superficie, y todo lo demás
de la corrección anterior (tipografía, filetes, esquinas chicas, iconos de un
tono, contención) intacto.

El negro se quedó donde le corresponde: en la letra y en el botón principal.

### La tercera vuelta, y la regla que quedó

Después de la versión clara vino la corrección final del dueño, y es la que
ordena todo lo demás: *"no mates los colores… poner más cosas negras no lo
hace ver más profesional"*.

Ahí está el diagnóstico correcto de las tres vueltas. El problema nunca fue el
color: **fue el ÁREA que ocupaba**. Media pantalla de magenta grita. Una
pastilla de horario de 90 píxeles del mismo magenta no le molesta a nadie, y
además sirve.

**La regla, en tres partes:**

**1. Proporción, no ausencia (60-30-10).** Alrededor del 60% de cada pantalla
es neutro (papel y papel cálido), el 30% es tinte claro (rosa o celeste como
fondo de sección) y el 10% es color pleno. Ese último 10% es el que hace que
el sitio se vea vivo. Sacarlo no lo hace más profesional, lo hace más pobre.

| Capa | Cuánto | Qué es |
|---|---|---|
| Lienzo | ~60% | `paper` `#ffffff`, `paper-warm` `#f6f3ed` |
| Superficie de sección | ~30% | `brand-soft` `#fce2f2`, `sky-soft` `#dff5fd` |
| Color pleno | ~10% | botones, pastillas, barras, iconos, cifras |

**2. El color SIGNIFICA, no decora.** Cada clase tiene el suyo y es el mismo
en todo el sitio: **arte magenta, teatro cian, guitarra verde**. Eso es una
codificación categórica: quien vuelve reconoce su clase antes de leerla, en el
mostrador, en el horario del sábado y en la ficha. Un color que carga
información se gana su lugar; uno que solo alegra la pantalla es el que sobra.

**3. El color va en superficies CHICAS.** Botón, pastilla, barra superior de
tarjeta, icono, número de paso, aro de la tarjeta elegida. Nunca un fondo de
sección a saturación completa, nunca un borde de 2px distinto por tarjeta.

**Y lo que de verdad da calidez no es un color, son las fotos.** El sitio
ahora abre con un salón de clase lleno de gente. Catorce fotos de la propia
fundación, en `content/fotos.ts`. Ese es el cambio que más levantó el sitio, y
ninguna paleta lo reemplaza.

**Lo que se mantiene de las vueltas anteriores:** tipografía editorial,
filetes de 1px en vez de bordes de 2px de colores, esquinas de 6px, iconos por
debajo de 48px, y ninguna sección negra. La tinta es color de letra y de botón
principal, no de fondo.

## Tipografía

Cambió, y es lo que más se nota.

- **Instrument Serif** para los títulos grandes (`h1` y `h2`). Serif de
  contraste alto y trazo fino, del linaje de las revistas y los museos. Va en
  peso normal, con interletrado apretado (`-0.025em`): un título grande en
  peso normal se ve tranquilo, uno en negrita se ve gritando.
- **Inter** para todo lo demás: cuerpo, interfaz, formularios, y también los
  títulos chicos (`h3`, `h4`) en semi negrita. Nada que haya que leer despacio
  va en serif, y una serif fina a 20px se ve endeble además de leerse peor.
- Interlineado 1.65. WCAG 1.4.12 pide que el texto aguante 1.5 sin romperse;
  se empieza por encima.

Antes era **Domine** para todo lo que fuera título. Es una serif de bloque,
redondeada y amable, del tipo que usan las editoriales infantiles, y sumada al
color plano empujaba en la misma dirección equivocada.

**Dos trampas que ya están resueltas y conviene no volver a pisar:**

1. Instrument Serif tiene un solo peso. Sin `font-synthesis: none`, el
   navegador le inventa una negrita engordando el trazo cada vez que encuentra
   un `font-bold`, y esa negrita falsa es exactamente el aspecto barato que se
   estaba sacando. La regla está puesta en `globals.css` sobre `h1`, `h2` y
   `.font-display`.
2. Las dos familias se declaran en un bloque **`@theme inline`** separado. Un
   `@theme` normal que contenga un `var()` que Tailwind no conozca no da error:
   se cae el bloque entero en silencio. Eso ya pasó una vez, y dejó al sitio
   sin `bg-ink`, sin `text-paper` y sin un solo color de la marca.

## Reglas de accesibilidad que no se negocian

Están en `src/app/globals.css` y aplican a todo el sitio.

1. **Foco visible siempre.** Anillo de dos capas (oscuro + blanco) para que
   se vea sobre cualquier fondo.
2. **`prefers-reduced-motion` se respeta.** Para alguien con trastorno
   vestibular una animación no es un adorno, es un mareo.
3. **Nada depende solo del color.** Los enlaces dentro de texto van
   subrayados. El idioma activo se marca con `aria-current`, no solo con
   fondo de color.
4. **Área táctil de 44px** en los controles (WCAG 2.2 pide 24; se da el
   doble, porque este sitio lo usa gente con dificultad motora).
5. **`<html lang>` correcto por página.** Si una página en español declara
   `lang="en"`, el lector de pantalla la lee con voz inglesa y no se entiende.
6. **Salto al contenido** como primer elemento enfocable.
7. **Sin carrusel automático.** El sitio actual usa Revolution Slider. Un
   carrusel que se mueve solo es de las cosas más hostiles que existen para
   quien lee despacio: el texto se va antes de que termine de leerlo.
8. **Modo de alto contraste de Windows** contemplado (`forced-colors`).

## Cómo se comprueba

Con el sitio compilado y corriendo (`npm run build && npm start`):

| Comando | Qué revisa |
|---|---|
| `npm run auditar -- <dirección>` | **El auditor general.** Recorre cualquier sitio en un teléfono simulado y escribe `informe-auditoria.md`: enlaces y anclas rotas, H1, descripciones, canónicos, datos estructurados, a qué altura aparece el primer botón, imágenes repetidas, desbordes, botones chicos y axe. Sirve para este sitio y para cualquier otro. |
| `npm run a11y` | axe y recorrido con teclado (el guion original) |
| `npm run auditar:enlaces` | Cada enlace y cada ancla de cada página, en los dos idiomas. Avisa de textos de borrador, páginas sin `og:image` y páginas sin un solo H1. |
| `npm run auditar:formularios` | Llena y envía los cuatro formularios de punta a punta en un teléfono simulado, más el menú, el cambio de idioma y el selector de clases. No manda correos: intercepta el envío. |
| `npm run auditar:accesibilidad` | axe en 40 páginas a 1280 y 390 px, y desborde horizontal a 360 px. |

Los tres leen `BASE` (por defecto `http://127.0.0.1:3000`) y `CHROMIUM_PATH`
si el Chromium de Playwright no está instalado.

Última pasada (3 de diciembre de 2026): 0 enlaces rotos, 38 de 38 pasos de
formularios, 0 violaciones de axe.
