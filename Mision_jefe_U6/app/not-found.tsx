import Link from "next/link";

// 404 general: cualquier URL que no exista en la app (por ejemplo /pollo)
export default function NoEncontrado() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center gap-4 px-5 py-20">
      <p className="font-display text-8xl font-extrabold text-sangre-700">404</p>
      <h1 className="font-display text-3xl font-bold">Aquí no hay carne</h1>
      <p className="text-tinta-suave">La página que buscas no existe.</p>
      <Link
        href="/"
        className="rounded border-2 border-tinta bg-hueso px-4 py-2 font-bold shadow-dura-s"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
