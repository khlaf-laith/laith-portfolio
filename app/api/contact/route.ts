import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/validate";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: ContactInput;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const clean: ContactInput = {
    name: String(body.name ?? ""), email: String(body.email ?? ""),
    subject: String(body.subject ?? ""), message: String(body.message ?? ""),
  };
  if (Object.keys(validateContact(clean)).length) return NextResponse.json({ error: "Please check the form fields." }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // Email service not configured yet: the client falls back to mailto.
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [to], reply_to: clean.email, subject: `[Portfolio] ${clean.subject}`,
      html: `<p><b>${esc(clean.name)}</b> (${esc(clean.email)})</p><p>${esc(clean.message).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "send_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
