import { confirmation } from "@/lib/confirmation";

export function GET() {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }
  return new Response(confirmation.html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}