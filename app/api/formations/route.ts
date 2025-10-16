import { getFormations } from "@/services/formation";

export async function GET() {
  return Response.json(await getFormations());
}