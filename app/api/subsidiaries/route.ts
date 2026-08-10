import { getSubsidiaries } from "@/lib/subsidiaries-content";

export const runtime = "nodejs";

export async function GET() {
  const subsidiaries = await getSubsidiaries();
  return Response.json({ subsidiaries });
}
