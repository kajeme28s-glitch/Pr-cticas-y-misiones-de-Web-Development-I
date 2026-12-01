import Boton from "./Boton.jsx";
import EtiquetaBascula from "./EtiquetaBascula.jsx";
import Sello from "./Sello.jsx";
import fotoLomo from "../assets/hero-lomo.webp";

// Grid: una columna en móvil (texto y debajo la foto) y dos desde lg.
// La etiqueta, el turno y el sello se superponen a la foto con absolute:
// son decoración encima de una imagen, no el layout de la página.
function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-hero"
      className="mx-auto grid max-w-6xl items-center gap-16 px-gutter pt-12 pb-24 md:pt-16 lg:grid-cols-2 lg:gap-12 lg:pb-seccion"
    >
      <div>
        <h1
          id="titulo-hero"
          className="font-display text-6xl leading-apretado font-extrabold tracking-tighter sm:text-7xl lg:text-8xl"
        >
          ¿Truco o chuletón?
        </h1>
        <p className="mt-6 max-w-md text-xl">
          Cada mes llega a tu puerta una caja de chuletones madurados, envasados
          al vacío y listos para la parrilla. El truco es que no hay truco.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Boton href="#planes" tamano="grande">
            Elegir mi caja
          </Boton>
          <Boton href="#cortes" variante="secundario" tamano="grande">
            Ver los cortes
          </Boton>
        </div>
        <p className="mt-6 text-base text-tinta-suave dark:text-humo-suave">
          Envío refrigerado en 24 h a la península. Cancelas cuando quieras, sin
          llamar a nadie.
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <img
          src={fotoLomo}
          alt="Lomo alto de vaca madurado, de pie sobre una tabla, con la grasa amarilla y mucha infiltración"
          width="960"
          height="1200"
          fetchPriority="high"
          className="aspect-4/5 w-full border-3 border-tinta object-cover shadow-dura-l dark:border-humo dark:shadow-ascua"
        />

        <Sello className="absolute -top-8 -left-3" />

        <div className="absolute -top-5 -right-3 rotate-6 border-3 border-tinta bg-hueso px-4 py-2 text-center font-display shadow-dura-s motion-safe:animate-temblar dark:border-humo dark:bg-ceniza dark:shadow-ascua">
          <span className="block text-sm">Su turno</span>
          <span className="block text-4xl leading-none font-extrabold text-sangre-700 dark:text-sangre-400">
            46
          </span>
        </div>

        <EtiquetaBascula className="relative -mt-16 ml-auto w-11/12 sm:-mr-8" />
      </div>
    </section>
  );
}

export default Hero;
