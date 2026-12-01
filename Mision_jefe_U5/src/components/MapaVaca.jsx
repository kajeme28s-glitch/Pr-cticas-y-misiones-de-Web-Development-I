import TituloSeccion from "./TituloSeccion.jsx";
import { zonas } from "../data.js";

// Una vaca hecha de bloques (rectángulos) en SVG. Las zonas salen del array de data.js,
// así el dibujo y la leyenda siempre coinciden. El SVG lleva role="img" + aria-label
// y la información completa está en la lista de al lado, que es texto de verdad.
function MapaVaca() {
  return (
    <section
      aria-labelledby="titulo-mapa"
      className="mx-auto max-w-6xl px-gutter pt-18 md:pt-seccion"
    >
      <TituloSeccion id="titulo-mapa" className="md:text-4xl">
        De dónde sale cada cosa
      </TituloSeccion>
      <p className="mt-3 max-w-xl text-tinta-suave dark:text-humo-suave">
        Un mapa para que dejes de señalar la vitrina diciendo «eso de ahí».
      </p>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
        <div className="border-3 border-tinta bg-hueso p-4 shadow-dura-m motion-safe:al-bajar sm:p-6 dark:border-humo dark:bg-ceniza dark:shadow-ascua">
          <svg
            viewBox="0 0 520 290"
            role="img"
            aria-label="Mapa de cortes de una vaca con 7 zonas numeradas. El lomo alto, de donde sale el chuletón, está resaltado."
            className="h-auto w-full"
          >
            <g
              strokeWidth="4"
              strokeLinejoin="round"
              className="stroke-tinta dark:stroke-humo"
            >
              {/* Rabo, patas, cuernos y cabeza */}
              <path d="M460 74 L500 130" fill="none" strokeLinecap="round" />
              <circle
                cx="502"
                cy="136"
                r="8"
                className="fill-tinta dark:fill-humo"
              />
              <g className="fill-hueso dark:fill-ceniza">
                <rect x="118" y="206" width="28" height="64" />
                <rect x="176" y="206" width="28" height="64" />
                <rect x="378" y="206" width="28" height="64" />
                <rect x="426" y="206" width="28" height="64" />
                <rect x="22" y="44" width="80" height="84" />
              </g>
              <path
                d="M30 46 L18 22 M86 46 L98 22"
                fill="none"
                strokeLinecap="round"
              />
              <rect
                x="32"
                y="104"
                width="60"
                height="24"
                className="fill-junta dark:fill-junta-brasa"
              />

              {/* Zonas de corte */}
              {zonas.map((zona) => (
                <rect
                  key={zona.nombre}
                  x={zona.x}
                  y={zona.y}
                  width={zona.w}
                  height={zona.h}
                  className={
                    zona.destacada
                      ? "fill-sangre-700 dark:fill-sangre-400"
                      : "fill-hueso dark:fill-ceniza"
                  }
                />
              ))}
            </g>

            <circle
              cx="48"
              cy="72"
              r="6"
              className="fill-tinta dark:fill-humo"
            />
            <circle
              cx="78"
              cy="72"
              r="6"
              className="fill-tinta dark:fill-humo"
            />

            {/* Números centrados en cada zona */}
            <g
              textAnchor="middle"
              fontSize="26"
              className="font-display font-extrabold"
            >
              {zonas.map((zona, i) => (
                <text
                  key={zona.nombre}
                  x={zona.x + zona.w / 2}
                  y={zona.y + zona.h / 2 + 9}
                  className={
                    zona.destacada
                      ? "fill-hueso dark:fill-carbon"
                      : "fill-tinta dark:fill-humo"
                  }
                >
                  {i + 1}
                </text>
              ))}
            </g>
          </svg>
        </div>

        <ol className="grid list-decimal gap-2.5 pl-7 marker:font-display marker:font-extrabold marker:text-sangre-700 dark:marker:text-sangre-400">
          {zonas.map((zona) => (
            <li key={zona.nombre}>
              <strong>{zona.nombre}.</strong> {zona.chiste}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default MapaVaca;
