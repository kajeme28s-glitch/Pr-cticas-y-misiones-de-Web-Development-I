import { getCorte } from "@/lib/cortes";

// GET /api/cortes/[slug] → 200 con el corte, o 404 si no existe
export async function GET(_request: Request, ctx: RouteContext<"/api/cortes/[slug]">) {
  const { slug } = await ctx.params;
  const corte = await getCorte(slug);

  if (!corte) {
    return Response.json({ error: `No existe el corte «${slug}»` }, { status: 404 });
  }
  return Response.json(corte);
}
