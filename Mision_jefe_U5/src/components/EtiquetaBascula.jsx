import { cn } from "../lib/cn.js";

// La etiqueta de la báscula: el elemento con más personalidad del hero.
// Es una lista de datos de verdad (<dl>): el lector de pantalla la lee como pares nombre–valor.
const datos = [
  { nombre: "Producto", valor: "Lomo alto de vaca gallega" },
  { nombre: "Maduración", valor: "45 días" },
  { nombre: "Peso neto", valor: "1,240 kg" },
  { nombre: "Nivel de antojo", valor: "Muy alto" },
];

function EtiquetaBascula({ className }) {
  return (
    <div
      className={cn(
        "-rotate-3 border-3 border-tinta bg-mostaza-400 font-display text-tinta shadow-dura-l motion-safe:animate-caer dark:border-humo dark:shadow-ascua",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3 border-b-3 border-dashed border-tinta px-5 py-3">
        <span className="text-xl font-extrabold">Trick or Meat</span>
        <span className="text-sm">Báscula 03</span>
      </div>

      <dl className="flex flex-col gap-1.5 px-5 py-4">
        {datos.map((dato) => (
          <div key={dato.nombre} className="flex justify-between gap-4">
            <dt>{dato.nombre}</dt>
            <dd className="text-right font-bold">{dato.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-end justify-between gap-4 border-t-3 border-tinta px-5 pt-3 pb-4">
        <p>
          <span className="block text-sm">Total</span>
          <span className="block text-2xl leading-tight font-extrabold tracking-tight sm:text-3xl">
            Un domingo arreglado
          </span>
        </p>
        <CodigoBarras />
      </div>
    </div>
  );
}

// Decorativo: aria-hidden para que el lector de pantalla no lo anuncie
function CodigoBarras() {
  const barras = [4, 2, 6, 2, 4, 8, 2, 4, 2, 6, 2, 4, 2];
  let x = 0;
  return (
    <svg
      width="84"
      height="44"
      viewBox="0 0 84 44"
      aria-hidden="true"
      className="shrink-0 fill-tinta"
    >
      {barras.map((ancho, i) => {
        const barra = <rect key={i} x={x} width={ancho} height="44" />;
        x += ancho + 3;
        return barra;
      })}
    </svg>
  );
}

export default EtiquetaBascula;
