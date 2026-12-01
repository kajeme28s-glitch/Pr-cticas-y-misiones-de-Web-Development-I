// Tarjeta de un corte. flex-col + h-full + flex-1 hace que todas las tarjetas
// de una fila midan lo mismo aunque el texto tenga distinta longitud.
function TarjetaCorte({ corte }) {
  return (
    <article className="flex h-full flex-col border-3 border-tinta bg-hueso shadow-dura-m dark:border-humo dark:bg-ceniza dark:shadow-ascua">
      <img
        src={corte.foto}
        alt={corte.alt}
        width="640"
        height="480"
        loading="lazy"
        className="aspect-4/3 w-full border-b-3 border-tinta object-cover dark:border-humo"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-2xl leading-tight font-bold">
          {corte.nombre}
        </h3>
        <p className="font-bold text-sangre-700 dark:text-sangre-400">
          {corte.datos}
        </p>
        <p className="text-base">{corte.nota}</p>
      </div>
    </article>
  );
}

export default TarjetaCorte;
