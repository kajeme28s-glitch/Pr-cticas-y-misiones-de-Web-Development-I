import Image from "next/image";
import Link from "next/link";
import { fotoDe, type Corte } from "@/lib/cortes";

// Server Component: recibe el corte ya cargado y lo pinta. Toda la tarjeta es un enlace a su detalle.
export default function TarjetaCorte({ corte }: { corte: Corte }) {
  return (
    <Link
      href={`/cortes/${corte.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border-2 border-tinta bg-hueso shadow-dura-m transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
    >
      <Image
        src={fotoDe(corte)}
        alt={corte.alt}
        width={640}
        height={480}
        sizes="(min-width: 768px) 33vw, 100vw"
        className="aspect-4/3 w-full border-b-2 border-tinta object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="w-fit rounded bg-mostaza-400 px-2 py-0.5 text-sm font-bold">
          {corte.dias} días · {corte.peso} g
        </p>
        <h3 className="font-display text-xl font-bold group-hover:text-sangre-700">
          {corte.nombre}
        </h3>
        <p className="text-tinta-suave">{corte.nota}</p>
        <p className="mt-auto pt-2 font-display text-2xl font-extrabold">{corte.precio} €</p>
      </div>
    </Link>
  );
}
