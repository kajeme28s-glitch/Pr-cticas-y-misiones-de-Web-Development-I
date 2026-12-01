import { useState } from "react";

const CLAVE = "tema";

// El tema inicial ya lo decidió el script de index.html (guardado o del sistema).
// Este hook solo lo lee, lo cambia y recuerda la elección.
export function useTema() {
  const [oscuro, setOscuro] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  function alternar() {
    const nuevo = !oscuro;
    document.documentElement.classList.toggle("dark", nuevo);
    localStorage.setItem(CLAVE, nuevo ? "brasa" : "claro");
    setOscuro(nuevo);
  }

  return { oscuro, alternar };
}
