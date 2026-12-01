import { useState } from "react";
import { flushSync } from "react-dom";

const CLAVE = "tema";

// El tema inicial ya lo decidió el script de index.html (guardado o del sistema).
// Este hook lo lee, lo cambia, recuerda la elección y anima el cambio.
export function useTema() {
  const [oscuro, setOscuro] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  function alternar(evento) {
    const nuevo = !oscuro;

    function aplicar() {
      document.documentElement.classList.toggle("dark", nuevo);
      localStorage.setItem(CLAVE, nuevo ? "brasa" : "claro");
      // flushSync: React pinta el icono nuevo ya, dentro de la captura de la transición
      flushSync(() => setOscuro(nuevo));
    }

    const reducir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reducir) {
      aplicar(); // navegador sin View Transitions o usuario que pidió calma: cambio instantáneo
      return;
    }

    // El círculo nace en el centro del botón y crece hasta tapar la esquina más lejana
    const caja = evento.currentTarget.getBoundingClientRect();
    const x = caja.left + caja.width / 2;
    const y = caja.top + caja.height / 2;
    const radio = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transicion = document.startViewTransition(aplicar);
    transicion.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radio}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 600,
          easing: "ease-in",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  }

  return { oscuro, alternar };
}
