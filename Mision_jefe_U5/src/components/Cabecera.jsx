import Logo from "./Logo.jsx";
import BotonTema from "./BotonTema.jsx";
import Boton from "./Boton.jsx";
import { enlaces } from "../data.js";

// Flexbox con flex-wrap: hasta lg el nav baja a una segunda fila (order-last + w-full)
// y, si no cabe, se desliza en horizontal; desde lg vuelve a su sitio entre el logo y los botones.
// Solo es fija (sticky) desde lg: en móvil ocuparía demasiada pantalla.
function Cabecera() {
  return (
    <>
      {/* Barra de cocción: decorativa, la posición en la página ya la da el scroll */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-30 barra-coccion h-1.5 bg-sangre-700 dark:bg-ascua"
      />
      <header className="z-10 border-b-3 border-tinta bg-hueso lg:sticky lg:top-0 dark:border-humo dark:bg-ceniza">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-gutter py-3">
          <Logo />

          <nav
            aria-label="Principal"
            className="order-last w-full lg:order-none lg:w-auto"
          >
            <ul className="-mx-1 flex gap-x-5 overflow-x-auto px-1 py-1 font-bold whitespace-nowrap">
              {enlaces.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline hover:decoration-3"
                  >
                    {enlace.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <BotonTema />
            <Boton
              href="#planes"
              className="hidden shadow-dura-s sm:inline-flex"
            >
              Pedir mi caja
            </Boton>
          </div>
        </div>
      </header>
    </>
  );
}

export default Cabecera;
