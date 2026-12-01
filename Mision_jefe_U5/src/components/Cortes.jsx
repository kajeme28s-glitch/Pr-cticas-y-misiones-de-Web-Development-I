import TituloSeccion from "./TituloSeccion.jsx";
import TarjetaCorte from "./TarjetaCorte.jsx";
import { cortes } from "../data.js";

// Grid de tarjetas: 1 columna en móvil, 2 en tablet (sm) y 4 en escritorio (lg).
// La cabecera de la sección es flex: título y nota se separan y, si no caben, la nota baja.
function Cortes() {
  return (
    <section
      id="cortes"
      aria-labelledby="titulo-cortes"
      className="mx-auto max-w-6xl px-gutter pt-18 md:pt-seccion"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <TituloSeccion id="titulo-cortes">Los cortes del mes</TituloSeccion>
        <p className="max-w-sm text-tinta-suave dark:text-humo-suave">
          Rotan según lo que tenga el carnicero en la cámara. Si un mes no te
          convence uno, lo cambias.
        </p>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cortes.map((corte) => (
          <li key={corte.nombre} className="motion-safe:al-bajar">
            <TarjetaCorte corte={corte} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Cortes;
