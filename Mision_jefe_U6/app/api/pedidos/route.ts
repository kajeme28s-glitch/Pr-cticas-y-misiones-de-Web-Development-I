import { getCorte } from "@/lib/cortes";
import { guardarPedido, validarPedido } from "@/lib/pedidos";

// POST /api/pedidos
//   201 Created     → pedido guardado; devuelve el pedido con su id y el total
//   400 Bad Request → el cuerpo no es JSON, faltan datos o el corte no existe
// Cualquier otro método (GET, PUT…) lo responde Next solo con 405 Method Not Allowed.
export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo de la petición no es JSON válido" }, { status: 400 });
  }

  const resultado = validarPedido(cuerpo);
  if (!resultado.ok) {
    return Response.json({ errores: resultado.errores }, { status: 400 });
  }

  // El precio sale del servidor, nunca del cliente: así nadie se pone un chuletón a 1 €
  const corte = await getCorte(resultado.datos.slug);
  if (!corte) {
    return Response.json({ errores: { slug: "Ese corte no existe" } }, { status: 400 });
  }

  const pedido = guardarPedido(resultado.datos, corte.precio);
  return Response.json(pedido, { status: 201 });
}
