"use client";
import { useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/validate";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";
const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [v, setV] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const mailto = (d: ContactInput) =>
    `mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateContact(v); setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      if (res.ok) { setStatus("sent"); setV(empty); return; }
      if (res.status === 501) { setStatus("fallback"); window.location.href = mailto(v); return; }
      setStatus("error");
    } catch { setStatus("error"); }
  }

  const field = (k: keyof ContactInput, label: string, type = "text") => (
    <div>
      <label htmlFor={k} className="mb-1 block text-sm">{label}</label>
      <input id={k} name={k} type={type} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })}
        aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined}
        className="w-full rounded-xl border border-cyan/20 bg-navy/70 px-4 py-3 outline-none transition focus:border-cyan" />
      {errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-red-300">{errors[k]}</p>}
    </div>
  );
  const links = [
    { icon: <Mail size={18} />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={18} />, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: <Linkedin size={18} />, label: "linkedin.com/in/laith-khlaf", href: profile.linkedin },
    { icon: <Github size={18} />, label: "github.com/khlaf-laith", href: profile.github },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="Let's work together" intro={profile.availability} />
      <div className="glass grid gap-10 rounded-3xl p-6 shadow-glow sm:p-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-cyan/15 p-3 transition hover:border-cyan hover:bg-electric/10">
                  <span className="text-cyan">{l.icon}</span><span className="break-all text-sm">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Hiring enquiry")}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-electric px-7 py-3 font-medium text-white shadow-glow transition hover:bg-cyan hover:text-navy">Hire Me</a>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">{field("name", "Name")}{field("email", "Email", "email")}</div>
          {field("subject", "Subject")}
          <div>
            <label htmlFor="message" className="mb-1 block text-sm">Message</label>
            <textarea id="message" rows={5} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}
              className="w-full rounded-xl border border-cyan/20 bg-navy/70 px-4 py-3 outline-none transition focus:border-cyan" />
            {errors.message && <p id="message-err" className="mt-1 text-sm text-red-300">{errors.message}</p>}
          </div>
          <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 font-medium text-white transition hover:bg-cyan hover:text-navy disabled:opacity-60">
            <Send size={16} />{status === "sending" ? "Sending…" : "Send message"}
          </button>
          <div role="status" aria-live="polite" className="text-sm">
            {status === "sent" && <p className="text-emerald-300">Message sent. I'll reply to your email address.</p>}
            {status === "fallback" && <p className="text-cyan">Your email app should open with the message ready to send. If it doesn't, write to {profile.email}.</p>}
            {status === "error" && <p className="text-red-300">The message could not be sent. Try again, or email {profile.email} directly.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
