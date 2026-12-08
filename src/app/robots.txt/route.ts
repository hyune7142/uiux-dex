import { robotsTxt } from "@/lib/robots";

export function GET() {
  return new Response(robotsTxt(), { headers: { "content-type": "text/plain" } });
}
