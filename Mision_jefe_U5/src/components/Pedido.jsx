import Boton from "./Boton.jsx";

// Llamada final. Flex con flex-wrap: título y botón en la misma línea en escritorio, apilados en móvil.
function Pedido() {
  return (
    <section
      id="pedido"
      aria-labelledby="titulo-pedido"
      className="border-t-3 border-tinta bg-sangre-700 text-hueso dark:border-humo dark:bg-sangre-400 dark:text-carbon"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-gutter py-18 md:py-seccion">
        <div className="max-w-xl">
          <h2
            id="titulo-pedido"
            className="font-display text-5xl leading-apretado font-extrabold tracking-tight text-balance md:text-7xl"
          >
            El domingo no se va a arreglar solo.
          </h2>
          <p className="mt-5 text-lg">
            Trick or Meat es un proyecto de clase: los chuletones son
            imaginarios. El hambre, no.
          </p>
        </div>
        <Boton href="#planes" variante="mostaza" tamano="grande">
          Elegir mi caja
        </Boton>
      </div>
    </section>
  );
}

export default Pedido;
