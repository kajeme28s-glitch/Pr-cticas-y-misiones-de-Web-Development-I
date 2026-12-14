// Lógica de los pedidos: validación y "almacén".
// Se usa en el Route Handler POST /api/pedidos (servidor).

export type DatosPedido = {
  slug: string; // qué corte
  cantidad: number; // cuántas piezas, de 1 a 6
  nombre: string;
  email: string;
};

export type Pedido = DatosPedido & {
  id: number;
  total: number; // euros
  creado: string; // fecha ISO
};

export type Errores = Partial<Record<keyof DatosPedido, string>>;

export const CANTIDAD_MAXIMA = 6;

// Valida lo que llega del cliente. Recibe `unknown` porque el cuerpo de una petición
// puede ser cualquier cosa: nunca hay que fiarse del navegador, aunque el formulario ya valide.
export function validarPedido(
  datos: unknown,
): { ok: true; datos: DatosPedido } | { ok: false; errores: Errores } {
  if (typeof datos !== "object" || datos === null) {
    return { ok: false, errores: { slug: "Falta el pedido" } };
  }

  const { slug, cantidad, nombre, email } = datos as Record<string, unknown>;
  const errores: Errores = {};

  if (typeof slug !== "string" || slug.trim() === "") {
    errores.slug = "Falta el corte";
  }
  if (
    typeof cantidad !== "number" ||
    !Number.isInteger(cantidad) ||
    cantidad < 1 ||
    cantidad > CANTIDAD_MAXIMA
  ) {
    errores.cantidad = `La cantidad tiene que ser un número entero de 1 a ${CANTIDAD_MAXIMA}`;
  }
  if (typeof nombre !== "string" || nombre.trim().length < 2) {
    errores.nombre = "Escribe tu nombre (mínimo 2 letras)";
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errores.email = "El email no es válido";
  }

  if (Object.keys(errores).length > 0) return { ok: false, errores };

  // Aquí TypeScript ya no sabe que son string/number, pero nosotros sí: lo acabamos de comprobar
  return {
    ok: true,
    datos: {
      slug: (slug as string).trim(),
      cantidad: cantidad as number,
      nombre: (nombre as string).trim(),
      email: (email as string).trim(),
    },
  };
}

// "Base de datos" en memoria: vive mientras el servidor está encendido.
// Al reiniciarlo (o en otra instancia de Vercel) empieza vacía.
const pedidos: Pedido[] = [];

export function guardarPedido(datos: DatosPedido, precio: number): Pedido {
  const pedido: Pedido = {
    ...datos,
    id: pedidos.length + 1,
    total: datos.cantidad * precio,
    creado: new Date().toISOString(),
  };
  pedidos.push(pedido);
  return pedido;
}
