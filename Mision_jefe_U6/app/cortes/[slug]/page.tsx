import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import FormularioPedido from "@/components/FormularioPedido";
import { fotoDe, getCorte, getCortes } from "@/lib/cortes";
import { CANTIDAD_MAXIMA } from "@/lib/pedidos";

// En el build se generan como HTML estático las páginas de todos los cortes que existen.
// Un slug que no esté aquí se intenta renderizar al pedirlo y acaba en notFound().
export async function generateStaticParams() {
  const cortes = await getCortes();
  return cortes.map((corte) => ({ slug: corte.slug }));
}

// El <title> de la pestaña depende del corte
export async function generateMetadata({ params }: PageProps<"/cortes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const corte = await getCorte(slug);
  return { title: corte ? corte.nombre : "Corte no encontrado" };
}

export default async function CortePage({ params }: PageProps<"/cortes/[slug]">) {
  // En Next 16 params es una promesa: hay que esperarla
  const { slug } = await params;
  const corte = await getCorte(slug);

  // Corta el render y muestra el not-found.tsx más cercano (con estado HTTP 404)
  if (!corte) notFound();

  return (
    <article className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
      <Image
        src={fotoDe(corte)}
        alt={corte.alt}
        width={640}
        height={480}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-4/3 w-full rounded-lg border-2 border-tinta object-cover shadow-dura-m md:sticky md:top-6"
      />
      <div className="flex flex-col gap-4">
        <p className="w-fit rounded bg-mostaza-400 px-2 py-0.5 font-bold">
          {corte.raza} · {corte.dias} días de maduración
        </p>
        <h1 className="font-display text-4xl leading-none font-extrabold">{corte.nombre}</h1>
        <p className="text-lg italic text-tinta-suave">«{corte.nota}»</p>
        <p>{corte.descripcion}</p>
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded border-2 border-tinta bg-hueso p-3">
            <dt className="text-sm text-tinta-suave">Peso por pieza</dt>
            <dd className="font-display text-2xl font-bold">{corte.peso} g</dd>
          </div>
          <div className="rounded border-2 border-tinta bg-hueso p-3">
            <dt className="text-sm text-tinta-suave">Precio por pieza</dt>
            <dd className="font-display text-2xl font-bold">{corte.precio} €</dd>
          </div>
        </dl>
        <div className="rounded border-2 border-perejil-700 bg-perejil-50 p-4">
          <h2 className="font-display font-bold text-perejil-700">Cómo hacerlo en casa</h2>
          <p className="mt-1">{corte.consejo}</p>
        </div>
        {/* Frontera servidor/cliente: el servidor le pasa datos simples (props serializables) */}
        <FormularioPedido
          slug={corte.slug}
          nombreCorte={corte.nombre}
          precio={corte.precio}
          maximo={CANTIDAD_MAXIMA}
        />
      </div>
    </article>
  );
}
