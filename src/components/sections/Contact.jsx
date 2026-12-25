
import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

const socialLinks = [
  { label: "Email", href: "mailto:elsameenm@gmail.com", icon: <MdEmail /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-saadawy/", icon: <FaLinkedin /> },
  { label: "GitHub", href: "https://github.com/Saadawy-AI", icon: <FaGithub /> },
  { label: "WhatsApp", href: "https://wa.me/201226867568", icon: <FaWhatsapp /> },
];

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) {
          throw new Error("The contact form is not configured yet. Please email me directly.");
        }
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      trackEvent("contact_form_submit", { source: "contact_section" });
      form.reset();
      setStatus("success");
      setStatusMessage("Thanks — your message has been sent successfully.");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="max-w-md">
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-amber-300">CONTACT</p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#E8ECF4] sm:text-4xl">Hiring for a data role?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">Send me a message. I’m open to Data Engineering internships and junior roles in Cairo, hybrid, or remote.</p>
          <div className="mt-6 flex items-center gap-2.5">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                aria-label={item.label}
                onClick={() => trackEvent("contact_social_click", { method: item.label })}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#172033] text-lg text-slate-300 transition hover:border-amber-300/40 hover:text-amber-300"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-2xl border border-white/10 bg-[#172033] p-4 sm:p-6"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs text-slate-300">
              Your name
              <input name="name" autoComplete="name" maxLength={100} required placeholder="Name" className="rounded-lg border border-white/10 bg-[#0E1420] px-3.5 py-3 text-sm text-[#E8ECF4] outline-none placeholder:text-slate-600 focus:border-amber-300/50" />
            </label>
            <label className="grid gap-1.5 text-xs text-slate-300">
              Email address
              <input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" className="rounded-lg border border-white/10 bg-[#0E1420] px-3.5 py-3 text-sm text-[#E8ECF4] outline-none placeholder:text-slate-600 focus:border-amber-300/50" />
            </label>
          </div>
          <label className="grid gap-1.5 text-xs text-slate-300">
            Message
            <textarea name="message" rows={5} maxLength={5000} required placeholder="Tell me about the role, project, or opportunity..." className="resize-y rounded-lg border border-white/10 bg-[#0E1420] px-3.5 py-3 text-sm text-[#E8ECF4] outline-none placeholder:text-slate-600 focus:border-amber-300/50" />
          </label>
          <label className="sr-only" aria-hidden="true">
            Company
            <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" role="status" className={`text-xs ${status === "success" ? "text-emerald-300" : status === "error" ? "text-rose-300" : "text-slate-500"}`}>
              {status === "sending" ? "Sending message…" : statusMessage}
            </p>
            <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-semibold text-[#0E1420] transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60">
              <FiSend /> {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </div>
          <p className="text-[11px] leading-5 text-slate-500">Messages are sent through the website’s email endpoint. Your message is not displayed publicly.</p>
        </motion.form>
      </div>
    </section>
  );
}
