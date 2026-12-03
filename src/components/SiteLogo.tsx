/**
 * El logo de la fundación.
 *
 * ✅ **Ya es el archivo real.** Salió del manual de marca (SRP, octubre 2023):
 * el vectorial de las páginas 3 y 4, recortado y sin tocar. Vive en
 * `public/marca/logo.svg` (el largo, con el nombre) y
 * `public/marca/simbolo.svg` (el cuadrado solo).
 *
 * Hasta ahora esto era una reconstrucción dibujada a mano con la tipografía
 * del sistema, que se parecía y no era. Lo que se usa en el sitio son los dos
 * componentes de abajo; `LogoMark` y `CandidSeal` siguen siendo dibujos
 * propios porque no vienen en el manual.
 *
 * Zona de protección (página 5 del manual): un módulo libre alrededor, que es
 * más o menos el alto de la letra A. Por eso el logo nunca va pegado a otro
 * elemento: lleva su aire en la plantilla que lo usa.
 */
import Image from "next/image";

type Props = { className?: string };

const GRIS = "#58595b";

/** Las cuatro esquinas y las cuatro marcas del medio. */
function Marco({ color = GRIS }: { color?: string }) {
  return (
    // Sin `vectorEffect`: el trazo tiene que escalar con el dibujo. Con
    // `non-scaling-stroke` el marco se dibuja con 7 píxeles de pantalla
    // siempre, y a 44 px de alto el logo queda todo trazo y nada de letra.
    <g stroke={color} strokeWidth="7" strokeLinecap="butt" fill="none">
      {/* Esquinas */}
      <path d="M13 36V13h23" />
      <path d="M64 13h23v23" />
      <path d="M87 64v23H64" />
      <path d="M36 87H13V64" />
      {/* Las marcas del medio de cada lado */}
      <path d="M50 6v14M50 80v14M6 50h14M80 50h14" />
    </g>
  );
}

/**
 * El símbolo cuadrado: ART xpwd dentro del marco.
 *
 * `alt=""` cuando va al lado del nombre escrito (para que el lector de
 * pantalla no lo diga dos veces) se resuelve en quien lo usa con `aria-hidden`.
 */
export default function SiteLogo({ className }: Props) {
  return (
    <Image
      src="/marca/simbolo.svg"
      alt="ARTxpwd"
      width={378}
      height={378}
      unoptimized
      className={className}
    />
  );
}

/** El logotipo largo del manual: símbolo + ART FOUNDATION for people with disabilities. */
export function LogoCompleto({ className, priority = false }: Props & { priority?: boolean }) {
  return (
    <Image
      src="/marca/logo.svg"
      alt="ART Foundation for People with Disabilities"
      width={673}
      height={189}
      unoptimized
      priority={priority}
      className={className}
    />
  );
}

/** Solo el marco. Se usa de sello y de motivo suelto. */
export function LogoMark({ className, color }: Props & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <Marco color={color} />
    </svg>
  );
}

/**
 * El sello Gold Transparency 2025 de Candid.
 *
 * Se lo ganaron y va donde se vea. Está dibujado acá en vez de traído como
 * imagen para que se vea nítido a cualquier tamaño y no dependa de un
 * servidor ajeno, pero **el sello oficial lo entrega Candid**, y lo correcto
 * es reemplazar esto por el suyo cuando el dueño pase el código de inserción
 * de su perfil. Queda anotado en `docs/PENDIENTES.md`.
 */
export function CandidSeal({ className }: Props) {
  return (
    <svg
      viewBox="0 0 120 132"
      className={className}
      role="img"
      aria-label="Gold Transparency 2025 · Candid"
    >
      <rect x="2" y="2" width="116" height="128" fill="#ffffff" stroke="#c8a137" strokeWidth="4" />
      <rect x="10" y="10" width="100" height="112" fill="none" stroke="#c8a137" strokeWidth="2" />
      <text fontFamily="var(--font-body)" fill="#161922" fontSize="14" fontWeight="600">
        <tspan x="22" y="42">Gold</tspan>
        <tspan x="22" y="60">Transparency</tspan>
      </text>
      <text
        x="22"
        y="82"
        fontFamily="var(--font-body)"
        fill="#161922"
        fontSize="17"
        fontWeight="700"
      >
        2025
      </text>
      <text
        x="22"
        y="110"
        fontFamily="var(--font-body)"
        fill="#161922"
        fontSize="17"
        fontWeight="700"
      >
        Candid.
      </text>
    </svg>
  );
}
