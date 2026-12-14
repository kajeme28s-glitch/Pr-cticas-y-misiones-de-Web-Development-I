"use client";
// Client Component: necesita estado (useState), eventos (onChange, onSubmit) y fetch desde el navegador.
// Es la única parte interactiva de la página; el resto del detalle del corte se pinta en el servidor.

import { useState } from "react";
import type { Errores, Pedido } from "@/lib/pedidos"; // solo tipos: no mete código del servidor en el navegador

type Props = {
  slug: string;
  nombreCorte: string;
  precio: number;
  maximo: number;
};

const claseCampo =
  "w-full rounded border-2 border-tinta bg-hueso px-3 py-2 aria-invalid:border-sangre-700";

export default function FormularioPedido({ slug, nombreCorte, precio, maximo }: Props) {
  const [cantidad, setCantidad] = useState(1);
  const [enviando, setEnviando] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [pedido, setPedido] = useState<Pedido | null>(null);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);

    setEnviando(true);
    setErrores({});
    setErrorGeneral("");

    try {
      // Consumimos nuestro propio Route Handler
      const respuesta = await fetch("/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          cantidad,
          nombre: formulario.get("nombre"),
          email: formulario.get("email"),
        }),
      });
      const datos = await respuesta.json();

      if (respuesta.status === 201) {
        setPedido(datos);
      } else if (respuesta.status === 400 && datos.errores) {
        setErrores(datos.errores); // errores de validación del servidor, campo a campo
      } else {
        setErrorGeneral(datos.error ?? "No se ha podido hacer el pedido");
      }
    } catch {
      setErrorGeneral("No hay conexión con la tienda. Prueba otra vez.");
    } finally {
      setEnviando(false);
    }
  }

  // Pedido hecho: el formulario se cambia por el ticket
  if (pedido) {
    return (
      <div
        role="status"
        className="rounded-lg border-2 border-dashed border-tinta bg-hueso p-5 font-mono shadow-dura-m"
      >
        <p className="text-sm text-tinta-suave">Ticket n.º {pedido.id}</p>
        <p className="mt-2 font-display text-2xl font-bold">¡Pedido en marcha!</p>
        <p className="mt-2">
          {pedido.cantidad} × {nombreCorte}
        </p>
        <p className="mt-1 text-2xl font-bold">Total: {pedido.total} €</p>
        <p className="mt-2 text-sm">Te avisamos en {pedido.email} cuando salga el repartidor.</p>
        <button
          type="button"
          onClick={() => {
            setPedido(null);
            setCantidad(1);
          }}
          className="mt-4 cursor-pointer rounded border-2 border-tinta px-3 py-1.5 font-body font-bold hover:bg-sangre-50"
        >
          Hacer otro pedido
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      className="flex flex-col gap-4 rounded-lg border-2 border-tinta bg-hueso p-5 shadow-dura-m"
    >
      <h2 className="font-display text-2xl font-bold">Pídelo</h2>

      <div>
        <label htmlFor="cantidad" className="font-bold">
          Piezas
        </label>
        <input
          id="cantidad"
          name="cantidad"
          type="number"
          min={1}
          max={maximo}
          required
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
          aria-invalid={errores.cantidad ? true : undefined}
          aria-describedby={errores.cantidad ? "error-cantidad" : undefined}
          className={claseCampo}
        />
        {errores.cantidad && (
          <p id="error-cantidad" className="mt-1 text-sm font-bold text-sangre-700">
            {errores.cantidad}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="nombre" className="font-bold">
          Nombre
        </label>
        <input
          id="nombre"
          name="nombre"
          required
          minLength={2}
          autoComplete="name"
          aria-invalid={errores.nombre ? true : undefined}
          aria-describedby={errores.nombre ? "error-nombre" : undefined}
          className={claseCampo}
        />
        {errores.nombre && (
          <p id="error-nombre" className="mt-1 text-sm font-bold text-sangre-700">
            {errores.nombre}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="font-bold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={errores.email ? true : undefined}
          aria-describedby={errores.email ? "error-email" : undefined}
          className={claseCampo}
        />
        {errores.email && (
          <p id="error-email" className="mt-1 text-sm font-bold text-sangre-700">
            {errores.email}
          </p>
        )}
      </div>

      {/* Solo orientativo: el total de verdad lo calcula el servidor con su precio */}
      <p className="text-tinta-suave">
        Total estimado:{" "}
        <strong className="text-tinta">
          {cantidad >= 1 && cantidad <= maximo ? `${cantidad * precio} €` : "—"}
        </strong>
      </p>

      {(errorGeneral || errores.slug) && (
        <p role="alert" className="font-bold text-sangre-700">
          {errorGeneral || errores.slug}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="cursor-pointer rounded border-2 border-tinta bg-sangre-700 px-4 py-2.5 font-bold text-hueso shadow-dura-s transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:cursor-wait disabled:opacity-70"
      >
        {enviando ? "Enviando…" : "Hacer pedido"}
      </button>
    </form>
  );
}
