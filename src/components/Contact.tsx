"use client";

import { useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { business, fullAddress } from "@/lib/business";
import SectionHeading from "./SectionHeading";

const projectTypes = ["Android", "iOS", "Web", "Other"] as const;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    projectType: "Android",
    message: "",
  });

  const update =
    (field: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hi Amabze, I'd like a quote.`,
      ``,
      `Name: ${form.name}`,
      `Contact: ${form.contact}`,
      `Project type: ${form.projectType}`,
      `Details: ${form.message}`,
    ].join("\n");
    const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    fullAddress
  )}&output=embed`;

  const inputClass =
    "w-full rounded-md border border-hairline bg-ink px-4 py-3 text-text placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Tell us what you want to build."
          intro="Send the form and it opens WhatsApp with your details ready to go — or reach us directly. We usually reply the same working day."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline lg:grid-cols-2">
          {/* Form */}
          <div className="bg-ink p-8 sm:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={48} className="text-success" />
                <h3 className="mt-5 font-display text-2xl font-bold text-text">
                  Off it goes.
                </h3>
                <p className="mt-3 max-w-sm text-muted">
                  We&apos;ve opened WhatsApp with your message prefilled. If it
                  didn&apos;t open, message us directly at{" "}
                  <a
                    href={`https://wa.me/${business.whatsapp}`}
                    className="text-accent underline-offset-2 hover:underline"
                  >
                    {business.phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-md border border-hairline px-5 py-2.5 font-mono text-sm uppercase tracking-[0.06em] text-text transition-colors hover:border-accent hover:text-accent"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact"
                    className="mb-2 block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    required
                    value={form.contact}
                    onChange={update("contact")}
                    placeholder="So we can reach you"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="mb-2 block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted"
                  >
                    Project type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={update("projectType")}
                    className={`${inputClass} appearance-none`}
                  >
                    {projectTypes.map((t) => (
                      <option key={t} value={t} className="bg-ink">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="A sentence or two about what you need."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.06em] text-ink transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col bg-surface p-8 sm:p-10">
            <ul className="space-y-6">
              <li>
                <a
                  href={business.phoneHref}
                  className="group flex items-start gap-4"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-accent">
                    <Phone size={18} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">
                      Call us
                    </span>
                    <span className="font-display text-lg text-text transition-colors group-hover:text-accent">
                      {business.phone}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${business.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-accent">
                    <MessageCircle size={18} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">
                      WhatsApp
                    </span>
                    <span className="font-display text-lg text-text transition-colors group-hover:text-accent">
                      Chat with us
                    </span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-accent">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">
                    Studio
                  </span>
                  <span className="text-[0.95rem] leading-relaxed text-text">
                    {business.address.line1}, {business.address.line2},{" "}
                    {business.address.city}, {business.address.state}{" "}
                    {business.address.postalCode}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-accent">
                  <Clock size={18} />
                </span>
                <span>
                  <span className="block font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">
                    Hours
                  </span>
                  <span className="text-[0.95rem] text-text">
                    {business.hours}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-8 overflow-hidden rounded-lg border border-hairline">
              <iframe
                title={`Map to ${business.name}`}
                src={mapSrc}
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block grayscale-[0.3] [color-scheme:light]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
