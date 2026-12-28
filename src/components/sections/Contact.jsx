import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { trackEvent } from "../../utils/analytics";

export default function Contact() {  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "The message could not be sent. Please try again.");
      }

      form.reset();
      setStatus("Thanks — your message has been sent.");
      trackEvent("contact_form_submit", { provider: "resend" });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The message could not be sent. Please email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="contact-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-x-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">Get in touch</p>
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Hiring for a data role?</h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">Send me a message. I’m open to Data Engineering internships and junior opportunities.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-surface grid gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 rounded-2xl p-5 sm:p-7"
        >
          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="contact-company">Leave this field empty</label>
            <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Your name
            <input name="name" autoComplete="name" required maxLength={100}
              className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-amber-300/60"
              placeholder="Name" />
          </label>
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={254}
              className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-amber-300/60"
              placeholder="you@example.com" />
          </label>
          <label className="grid gap-2 text-xs font-medium text-gray-300">
            Message
            <textarea name="message" required rows={5} maxLength={5000}
              className="resize-y rounded-lg border border-white/10 bg-[#0E1420] px-3 py-3 text-sm text-gray-100 outline-none transition focus:border-amber-300/60"
              placeholder="Tell me about the role or opportunity." />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="max-w-xl">
              <p role="status" aria-live="polite" className="text-xs leading-5 text-gray-400">
                {status || "Messages are sent through a secure server-side email service. Please do not include sensitive information."}
              </p>
              <a
                href="mailto:elsameenm@gmail.com"
                onClick={() => trackEvent("contact_email_fallback", { source: "contact_form" })}
                className="mt-2 inline-flex text-xs font-semibold text-amber-300 underline decoration-amber-300/40 underline-offset-4 transition hover:text-amber-200"
              >
                Prefer email? Send a direct message.
              </a>
            </div>
            <button type="submit" disabled={sending}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-5 py-3 text-sm font-semibold text-[#101827] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50">
              <FiSend aria-hidden="true" /> {sending ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>

        <div className="mt-7 flex items-center gap-4 lg:col-start-1 text-gray-400" aria-label="Contact links">
          <a href="https://github.com/Saadawy-AI" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-amber-200"><FiGithub size={20} /></a>
          <a href="https://www.linkedin.com/in/muhammad-saadawy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-amber-200"><FiLinkedin size={20} /></a>
          <a href="mailto:elsameenm@gmail.com" aria-label="Email" className="transition hover:text-amber-200"><FiMail size={20} /></a>
        </div>
      </div>
    </section>
  );
}
