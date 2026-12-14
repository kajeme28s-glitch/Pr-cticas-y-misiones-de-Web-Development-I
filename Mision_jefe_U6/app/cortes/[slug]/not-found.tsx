import Link from "next/link";

// Se muestra cuando la página del corte llama a notFound()
export default function CorteNoEncontrado() {
  return (
    <section className="rounded-lg border-2 border-tinta bg-hueso p-8 shadow-dura-m">
      <p className="font-display text-6xl font-extrabold text-sangre-700">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold">Ese corte no está en la cámara</h1>
      <p className="mt-2 text-tinta-suave">
        O se lo ha llevado otro cliente, o nunca ha existido. Mira lo que sí tenemos.
      </p>
      <Link
        href="/cortes"
        className="mt-6 inline-block rounded border-2 border-tinta bg-sangre-700 px-4 py-2 font-bold text-hueso shadow-dura-s"
      >
        Ver los cortes
      </Link>
    </section>
  );
}
