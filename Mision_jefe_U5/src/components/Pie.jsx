import { enlaces, creditosFotos } from "../data.js";

// Grid: una columna en móvil, tres desde md (marca, enlaces y notas).
function Pie() {
  return (
    <footer className="border-t-3 border-tinta bg-hueso dark:border-humo dark:bg-ceniza">
      <div className="mx-auto grid max-w-6xl gap-8 px-gutter py-12 text-base md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-extrabold">Trick or Meat</p>
          <p className="mt-2 text-tinta-suave dark:text-humo-suave">
            Carnicería por suscripción. Corte del día, envío en frío.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <ul className="flex flex-col gap-1">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-3"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 text-tinta-suave dark:text-humo-suave">
          <p>
            Landing de la M5 · Programación Web I. Trick or Meat no existe
            (todavía).
          </p>
          <p>Fotos: {creditosFotos}.</p>
        </div>
      </div>
    </footer>
  );
}

export default Pie;
