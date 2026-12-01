import BotonTema from "./components/BotonTema.jsx";

// Fase 2: página provisional para probar tokens, fuentes y modo brasa.
// En la fase 3 la sustituyen la cabecera y el hero de verdad.
function App() {
  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b-3 border-tinta bg-hueso px-gutter py-3 dark:border-humo dark:bg-ceniza">
        <span className="font-display text-2xl font-extrabold tracking-tight">
          Trick or Meat
        </span>
        <BotonTema />
      </header>

      <main className="mx-auto max-w-6xl px-gutter py-16 md:py-seccion">
        <h1 className="font-display text-6xl leading-apretado font-extrabold tracking-tighter md:text-8xl">
          ¿Truco o chuletón?
        </h1>
        <p className="mt-6 max-w-prose text-lg text-tinta-suave dark:text-humo-suave">
          Fase 2: tokens propios en @theme, fuentes cargadas y modo brasa con
          botón.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex min-h-14 items-center border-3 border-tinta bg-sangre-700 px-6 text-lg font-bold text-hueso shadow-dura-m dark:border-humo dark:bg-sangre-400 dark:text-carbon dark:shadow-ascua"
        >
          Elegir mi caja
        </a>
      </main>
    </>
  );
}

export default App;
