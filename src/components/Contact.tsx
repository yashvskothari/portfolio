import { useState, type FormEvent } from "react";
import { Reveal, Section } from "./ui";

// Same EmailJS credentials as the original site; override with VITE_* env vars if you like.
const env = import.meta.env;
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY || "LkaDJrQ1PczRq_hJ2";
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID || "service_pkrei8k";
const TEMPLATE_ID = env.VITE_EMAILJS_TEMPLATE_ID || "template_xc9lgbj";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      // Loaded on demand so EmailJS never weighs on the initial page load.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <form onSubmit={onSubmit} className="glass mx-auto flex max-w-2xl flex-col gap-4 p-6 md:p-8">
          <label className="sr-only" htmlFor="contact-name">Your Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Your Name" autoComplete="name" required className="field" />

          <label className="sr-only" htmlFor="contact-email">Your Email</label>
          <input id="contact-email" name="email" type="email" placeholder="Your Email" autoComplete="email" required className="field" />

          <label className="sr-only" htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" placeholder="Subject" required className="field" />

          <label className="sr-only" htmlFor="contact-message">Your Message</label>
          <textarea id="contact-message" name="message" placeholder="Your Message" rows={6} required className="field resize-y" />

          <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          <p role="status" aria-live="polite" className={`min-h-5 text-center text-sm ${status === "error" ? "text-red-300" : "text-emerald-300"}`}>
            {status === "ok" && "Message sent successfully!"}
            {status === "error" && "Failed to send message. Please try again."}
          </p>
        </form>
      </Reveal>
    </Section>
  );
}
