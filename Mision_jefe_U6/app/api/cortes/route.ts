import { getCortes } from "@/lib/cortes";

// GET /api/cortes → 200 con la lista de cortes en JSON
export async function GET() {
  const cortes = await getCortes();
  return Response.json(cortes);
}
