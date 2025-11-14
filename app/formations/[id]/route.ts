import { NextRequest } from "next/server";
import getUser from "../../../services/get-user";
import { getFormations } from "../../../services/formation";


export async function GET(request: NextRequest) {
  if (request.headers.has("X-User-Id")) {
    const uid = request.headers.get("X-User-Id")!;
    const user = await getUser(uid);
    return Response.json(user);
  }
  return Response.json(await getFormations());
}