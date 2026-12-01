import TituloSeccion from "./TituloSeccion.jsx";
import Boton from "./Boton.jsx";
import { cn } from "../lib/cn.js";
import { planes } from "../data.js";

// Grid de 3 columnas desde md. Cada tarjeta es flex-col y el botón lleva mt-auto,
// así los tres botones quedan alineados abajo aunque las listas midan distinto.
function Planes() {
  return (
    <section
      id="planes"
      aria-labelledby="titulo-planes"
      className="border-t-3 border-tinta bg-hueso dark:border-humo dark:bg-ceniza"
    >
      <div className="mx-auto max-w-6xl px-gutter py-18 md:py-seccion">
        <TituloSeccion id="titulo-planes">
          Elige el tamaño del antojo
        </TituloSeccion>

        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
          {planes.map((plan) => (
            <li key={plan.nombre} className="motion-safe:al-bajar">
              <article
                className={cn(
                  "relative flex h-full flex-col gap-4 border-3 border-tinta p-6 shadow-dura-m dark:border-humo dark:shadow-ascua",
                  plan.destacado
                    ? "bg-sangre-700 text-hueso dark:bg-sangre-400 dark:text-carbon"
                    : "bg-azulejo text-tinta dark:bg-carbon dark:text-humo",
                )}
              >
                {plan.destacado && (
                  <p className="absolute -top-5 right-4 rotate-3 border-3 border-tinta bg-mostaza-400 px-3 py-1 font-bold text-tinta dark:border-humo">
                    La que más se pide
                  </p>
                )}

                <h3 className="font-display text-3xl leading-tight font-bold">
                  {plan.nombre}
                </h3>
                <p>{plan.cantidad}</p>
                <p className="font-display text-6xl leading-none font-extrabold tracking-tight">
                  {plan.precio}&nbsp;€
                  <span className="text-xl font-semibold tracking-normal">
                    {" "}
                    /mes
                  </span>
                </p>

                <ul className="list-disc space-y-1 pl-5 text-base">
                  {plan.extras.map((extra) => (
                    <li key={extra}>{extra}</li>
                  ))}
                </ul>

                <Boton
                  href="#pedido"
                  variante={plan.destacado ? "mostaza" : "primario"}
                  className="mt-auto w-full"
                >
                  Elegir {plan.nombre.toLowerCase()}
                </Boton>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Planes;
