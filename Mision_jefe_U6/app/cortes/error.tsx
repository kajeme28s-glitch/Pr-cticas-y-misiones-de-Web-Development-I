"use client"; // Los error boundaries tienen que ser Client Components: reaccionan en el navegador

// Captura los errores que se lanzan al renderizar /cortes o /cortes/[slug]
// (no los del layout de esta misma carpeta: esos suben al error.tsx del nivel de arriba).
export default function ErrorCortes({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section
      role="alert"
      className="rounded-lg border-2 border-sangre-700 bg-sangre-50 p-8 shadow-dura-m"
    >
      <h1 className="font-display text-3xl font-bold text-sangre-800">
        Se nos ha cortado la luz de la cámara
      </h1>
      <p className="mt-2">No hemos podido cargar los cortes. Prueba otra vez en un momento.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 cursor-pointer rounded border-2 border-tinta bg-hueso px-4 py-2 font-bold shadow-dura-s"
      >
        Reintentar
      </button>
    </section>
  );
}
