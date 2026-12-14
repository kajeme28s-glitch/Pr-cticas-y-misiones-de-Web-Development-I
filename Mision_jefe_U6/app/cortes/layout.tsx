import Link from "next/link";
import { getCortes } from "@/lib/cortes";

// Layout anidado: solo envuelve /cortes y /cortes/[slug].
// Se queda montado al pasar de un corte a otro; solo cambia {children}.
// Es async porque lee los datos en el servidor para la lista lateral.
export default async function CortesLayout({ children }: LayoutProps<"/cortes">) {
  const cortes = await getCortes();

  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-8 px-5 py-10 lg:grid-cols-[14rem_1fr]">
      <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
        <p className="mb-3 font-display text-lg font-bold">La cámara</p>
        <nav aria-label="Cortes">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            <li>
              <Link
                href="/cortes"
                className="block whitespace-nowrap rounded border-2 border-tinta bg-hueso px-3 py-1.5 font-bold hover:bg-sangre-50"
              >
                Todos
              </Link>
            </li>
            {cortes.map((corte) => (
              <li key={corte.slug}>
                <Link
                  href={`/cortes/${corte.slug}`}
                  className="block whitespace-nowrap rounded border-2 border-tinta bg-hueso px-3 py-1.5 hover:bg-sangre-50"
                >
                  {corte.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
