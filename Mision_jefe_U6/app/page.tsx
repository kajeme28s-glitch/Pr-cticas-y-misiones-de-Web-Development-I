import Image from "next/image";
import Link from "next/link";
import TarjetaCorte from "@/components/TarjetaCorte";
import { getCortes } from "@/lib/cortes";

// Portada: Server Component. Presenta la tienda y enseña dos cortes de la cámara.
export default async function Home() {
  const cortes = await getCortes();
  const destacados = cortes.slice(0, 2);

  return (
    <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-5 py-12">
      <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="w-fit -rotate-2 rounded bg-mostaza-400 px-3 py-1 font-bold shadow-dura-s">
            Suscripción de chuletones madurados
          </p>
          <h1 className="font-display text-5xl leading-[0.95] font-extrabold md:text-7xl">
            ¿Truco <span className="text-sangre-700">o chuletón?</span>
          </h1>
          <p className="max-w-prose text-lg text-tinta-suave">
            Elige tu corte en la cámara, dinos cuántas piezas quieres y te lo llevamos frío a casa.
            Sin trucos. Bueno, uno: dejarlo reposar.
          </p>
          <Link
            href="/cortes"
            className="w-fit rounded border-2 border-tinta bg-sangre-700 px-5 py-3 text-lg font-bold text-hueso shadow-dura-m transition-transform hover:-translate-y-0.5"
          >
            Entrar en la cámara
          </Link>
        </div>
        <Image
          src="/hero-lomo.webp"
          alt="Lomo alto madurado con mucha grasa infiltrada, sobre una tabla"
          width={960}
          height={1200}
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-4/5 w-full rounded-lg border-2 border-tinta object-cover shadow-dura-m md:max-h-[34rem]"
        />
      </section>

      <section>
        <h2 className="font-display text-3xl font-extrabold">Recién salidos de la cámara</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {destacados.map((corte) => (
            <TarjetaCorte key={corte.slug} corte={corte} />
          ))}
        </div>
      </section>
    </main>
  );
}
