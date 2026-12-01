import { useTema } from "../hooks/useTema.js";

// Botón de icono: sin texto visible, así que lleva aria-label.
// aria-pressed indica al lector de pantalla si el modo brasa está activo.
function BotonTema() {
  const { oscuro, alternar } = useTema();

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo brasa"}
      aria-pressed={oscuro}
      className="grid size-12 cursor-pointer place-items-center border-3 border-tinta bg-hueso shadow-dura-s transition duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none dark:border-humo dark:bg-ceniza dark:shadow-ascua"
    >
      {oscuro ? (
        // Sol: volver al tema claro
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // Llama: encender el modo brasa
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" />
        </svg>
      )}
    </button>
  );
}

export default BotonTema;
