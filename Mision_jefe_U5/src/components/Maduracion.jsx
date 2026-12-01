import TituloSeccion from "./TituloSeccion.jsx";
import { cn } from "../lib/cn.js";
import { escala } from "../data.js";
import fotoCamara from "../assets/camara.webp";

// Grid de 5 columnas en escritorio: la foto ocupa 2 (col-span-2) y el texto 3.
// La escala es otro grid; el fondo tinta + gap-0.75 (3px) dibuja las líneas entre celdas sin bordes extra.
function Maduracion() {
  return (
    <section
      aria-labelledby="titulo-maduracion"
      className="mx-auto grid max-w-6xl items-center gap-10 px-gutter py-18 md:py-seccion lg:grid-cols-5"
    >
      <img
        src={fotoCamara}
        alt="Piezas de vaca colgadas de ganchos dentro de una cámara de maduración"
        width="720"
        height="960"
        loading="lazy"
        className="mx-auto aspect-3/4 w-full max-w-sm border-3 border-tinta object-cover shadow-dura-m lg:col-span-2 dark:border-humo dark:shadow-ascua"
      />

      <div className="lg:col-span-3">
        <TituloSeccion id="titulo-maduracion" className="md:text-4xl">
          Cuántos días lleva colgado
        </TituloSeccion>
        <p className="mt-3 max-w-xl text-tinta-suave dark:text-humo-suave">
          Cuanto más madura, más sabor y menos agua. A partir de 60 días ya no
          es carne, es una conversación.
        </p>

        <ol className="mt-8 grid gap-0.75 border-3 border-tinta bg-tinta shadow-dura-m sm:grid-cols-2 dark:border-humo dark:bg-humo dark:shadow-ascua">
          {escala.map((escalon) => (
            <li
              key={escalon.dias}
              className={cn(
                "flex min-h-36 flex-col justify-between gap-3 p-5 motion-safe:al-bajar",
                escalon.clases,
              )}
            >
              <span className="font-display text-4xl leading-none font-extrabold">
                {escalon.dias}&nbsp;días
              </span>
              <span>{escalon.sabor}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Maduracion;
