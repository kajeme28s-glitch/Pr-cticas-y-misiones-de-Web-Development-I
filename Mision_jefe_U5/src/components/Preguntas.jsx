import TituloSeccion from "./TituloSeccion.jsx";
import { preguntas } from "../data.js";

// <details> + <summary>: un acordeón accesible sin JavaScript.
// El navegador gestiona abrir/cerrar, el teclado (Enter/Espacio) y lo anuncia al lector de pantalla.
// group-open: gira el + cuando el <details> está abierto.
function Preguntas() {
  return (
    <section
      id="preguntas"
      aria-labelledby="titulo-preguntas"
      className="border-t-3 border-tinta dark:border-humo"
    >
      <div className="mx-auto max-w-3xl px-gutter py-18 md:py-seccion">
        <TituloSeccion id="titulo-preguntas">
          Lo que nos preguntan en la cola
        </TituloSeccion>

        <div className="mt-10 flex flex-col gap-4">
          {preguntas.map((item) => (
            <details
              key={item.pregunta}
              className="group border-3 border-tinta bg-hueso shadow-dura-s dark:border-humo dark:bg-ceniza dark:shadow-ascua"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-lg font-bold">
                {item.pregunta}
                <span
                  aria-hidden="true"
                  className="font-display text-3xl leading-none text-sangre-700 group-open:rotate-45 motion-safe:transition-transform dark:text-sangre-400"
                >
                  +
                </span>
              </summary>
              <p className="max-w-prose px-5 pb-5">{item.respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Preguntas;
