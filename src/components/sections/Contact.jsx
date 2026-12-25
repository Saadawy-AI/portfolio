import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!FORMSPREE_ENDPOINT) {
      setStatus("The contact form is not connected yet. Please email me directly using the email link below.");
      return;
    }

    setSending(true);
    setStatus("");
    const form = event.currentTarget;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Form submission failed");
      form.reset();
      setStatus("Thanks — your message has been sent.");
      trackEvent("contact_form_submit", { provider: "formspree" });
    } catch {
      setStatus("The message could not be sent. Please use the email link below.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="px-5 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Get in touch</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Hiring for a data role?</h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">Send me a message. I’m open to Data Engineering internships and junior opportunities.</p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="grid gap-4 rounded-2xl border border-white/10 bg-[#172033] p-5 sm:p-7"
        >
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Your name
            <input name="name" autoComplete="name" required maxLength={120}
              className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-cyan-300/60"
              placeholder="Name" />
          </label>
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={254}
              className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-cyan-300/60"
              placeholder="you@example.com" />
          </label>
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Message
            <textarea name="message" required rows={5} maxLength={5000}
              className="resize-y rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-cyan-300/60"
              placeholder="Tell me about the role or opportunity." />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p role="status" aria-live="polite" className="max-w-xl text-xs leading-5 text-gray-400">
              {status || (FORMSPREE_ENDPOINT ? "Your message will be sent securely through Formspree." : "Contact form setup is pending its Formspree endpoint.")}
            </p>
            <button type="submit" disabled={sending || !FORMSPREE_ENDPOINT}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#101827] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50">
              <FiSend aria-hidden="true" /> {sending ? "Sending..." : "Send message"}
            </button>
          </div>
        </motion.form>

        <div className="mt-7 flex items-center gap-4 text-gray-400" aria-label="Contact links">
          <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-cyan-200"><FiGithub size={20} /></a>
          <a href="https://www.linkedin.com/in/muhammad-saadawy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan-200"><FiLinkedin size={20} /></a>
          <a href="mailto:elsameenm@gmail.com" aria-label="Email" className="transition hover:text-cyan-200"><FiMail size={20} /></a>
        </div>
      </div>
    </section>
  );
}
