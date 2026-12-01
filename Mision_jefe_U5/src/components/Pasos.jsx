import TituloSeccion from "./TituloSeccion.jsx";
import { pasos } from "../data.js";

// Es un proceso de verdad (primero, segundo, tercero), así que va en <ol> y los números tienen sentido.
// Grid: una columna en móvil, tres desde md.
function Pasos() {
  return (
    <section
      id="como"
      aria-labelledby="titulo-como"
      className="border-y-3 border-tinta bg-perejil-700 text-hueso dark:border-humo dark:bg-perejil-900 dark:text-humo"
    >
      <div className="mx-auto max-w-6xl px-gutter py-18 md:py-seccion">
        <TituloSeccion id="titulo-como" className="max-w-3xl">
          Como en el mercado, pero sin coger número
        </TituloSeccion>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {pasos.map((paso, i) => (
            <li
              key={paso.titulo}
              className="flex flex-col gap-2 border-3 border-tinta bg-hueso p-6 text-tinta shadow-dura-m motion-safe:al-bajar dark:border-humo dark:bg-ceniza dark:text-humo dark:shadow-ascua"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl leading-none font-extrabold text-sangre-700 dark:text-sangre-400"
              >
                {i + 1}
              </span>
              <h3 className="font-display text-2xl leading-tight font-bold">
                {paso.titulo}
              </h3>
              <p>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Pasos;
