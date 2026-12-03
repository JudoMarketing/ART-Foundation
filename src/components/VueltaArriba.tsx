"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Al cambiar de página, la página nueva empieza arriba.
 *
 * Next ya lo intenta, pero con una cabecera pegajosa y desplazamiento suave
 * hay casos en que la página nueva aparece a media altura: uno toca "Donar"
 * desde el pie y cae en la mitad de la página de donar, sin título a la
 * vista. Para quien usa un lector de pantalla o un magnificador eso es no
 * saber en qué página está.
 *
 * Dos cuidados:
 *  · Si la dirección trae un ancla (`/contact#escribir`), no se toca: esa
 *    persona pidió ir a un lugar concreto de la página.
 *  · El salto es instantáneo y no suave. Deslizar tres pantallas hacia arriba
 *    cada vez que se cambia de página marea, y no informa de nada.
 */
export default function VueltaArriba() {
  const ruta = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [ruta]);

  return null;
}
