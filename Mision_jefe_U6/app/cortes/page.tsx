import type { Metadata } from "next";
import TarjetaCorte from "@/components/TarjetaCorte";
import { getCortes } from "@/lib/cortes";

export const metadata: Metadata = { title: "La cámara" };

// Server Component async: los datos se piden en el servidor y llega HTML ya pintado.
export default async function CortesPage() {
  const cortes = await getCortes();

  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold">Los cortes del mes</h1>
      <p className="mt-2 max-w-prose text-tinta-suave">
        Todo lo que hay ahora mismo en la cámara. Entra en un corte para ver cómo hacerlo y pedirlo.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {cortes.map((corte) => (
          <TarjetaCorte key={corte.slug} corte={corte} />
        ))}
      </div>
    </section>
  );
}
