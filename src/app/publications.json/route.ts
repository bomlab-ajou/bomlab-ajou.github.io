import { publications } from "@/content/publications";

// Written to out/publications.json at build time; there is no server.
export const dynamic = "force-static";

export function GET() {
  return Response.json(publications);
}
