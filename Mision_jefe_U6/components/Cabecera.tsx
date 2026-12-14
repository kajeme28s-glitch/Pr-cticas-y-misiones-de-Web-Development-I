import Link from "next/link";

// Server Component: solo enlaces, no necesita JavaScript en el navegador.
export default function Cabecera() {
  return (
    <header className="border-b-2 border-tinta bg-hueso">
      <nav
        aria-label="Principal"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4"
      >
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          Trick <span className="text-sangre-700">or</span> Meat
        </Link>
        <ul className="flex gap-5 font-bold">
          <li>
            <Link href="/" className="underline-offset-4 hover:underline">
              Inicio
            </Link>
          </li>
          <li>
            <Link href="/cortes" className="underline-offset-4 hover:underline">
              La cámara
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
