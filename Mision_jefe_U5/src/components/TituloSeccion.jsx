import { cn } from "../lib/cn.js";

// El h2 de todas las secciones: mismo estilo en toda la página.
// className permite ajustarlo (p. ej. un tamaño menor) y tailwind-merge resuelve el conflicto.
function TituloSeccion({ id, className, children }) {
  return (
    <h2
      id={id}
      className={cn(
        "font-display text-4xl leading-none font-extrabold tracking-tight text-balance md:text-6xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export default TituloSeccion;
