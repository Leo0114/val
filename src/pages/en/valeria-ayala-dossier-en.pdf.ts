import type { APIRoute } from "astro";
import { buildCvPdf } from "@/lib/cv-pdf";

export const prerender = true;

export const GET: APIRoute = async () =>
  new Response(Buffer.from(await buildCvPdf("en")), { headers: { "Content-Type": "application/pdf" } });
