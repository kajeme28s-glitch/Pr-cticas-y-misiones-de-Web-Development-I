import Cabecera from "./components/Cabecera.jsx";
import Hero from "./components/Hero.jsx";
import Pasos from "./components/Pasos.jsx";
import Cortes from "./components/Cortes.jsx";
import MapaVaca from "./components/MapaVaca.jsx";
import Maduracion from "./components/Maduracion.jsx";

function App() {
  return (
    <>
      {/* Enlace para saltar la navegación con teclado: invisible hasta que recibe el foco */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-mostaza-400 focus:px-4 focus:py-2 focus:font-bold focus:text-tinta"
      >
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido">
        <Hero />
        <Pasos />
        <Cortes />
        <MapaVaca />
        <Maduracion />
      </main>
    </>
  );
}

export default App;
