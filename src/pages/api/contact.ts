import type { APIRoute } from "astro";
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from "astro:env/server";
import { Resend } from "resend";
import { contactReasons, createContactSchema } from "@/lib/contact";

export const prerender = false;

const reasonLabels: Record<(typeof contactReasons)[number], string> = {
  lessons: "Clases de piano",
  research: "Investigación / colaboración académica",
  talks: "Ponencias y divulgación",
  other: "Otro",
};

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export const POST: APIRoute = async ({ request }) => {
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("[contact] Faltan RESEND_API_KEY, CONTACT_TO_EMAIL o CONTACT_FROM_EMAIL");
    return json({ ok: false, error: "not_configured" }, 503);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  const result = createContactSchema().safeParse(payload);
  if (!result.success) {
    return json({ ok: false, error: "validation", issues: result.error.issues.map((i) => i.path.join(".")) }, 422);
  }

  const { name, email, reason, message, website } = result.data;

  // Bot detectado por el honeypot: respondemos OK sin enviar nada.
  if (website) return json({ ok: true }, 200);

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `[Portafolio] ${reasonLabels[reason]} — ${name}`,
    text: `Nombre: ${name}\nCorreo: ${email}\nMotivo: ${reasonLabels[reason]}\n\n${message}`,
  });

  if (error) {
    console.error("[contact] Resend:", error);
    return json({ ok: false, error: "send_failed" }, 502);
  }

  return json({ ok: true }, 200);
};
