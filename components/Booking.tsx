"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const eventTypes = [
  "Live performance",
  "Church / worship service",
  "Festival",
  "Collaboration",
  "Interview / media",
  "Other",
];

export default function Booking() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const type = String(data.get("type") || "");
    const date = String(data.get("date") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(
      `Booking request — ${type || "Enquiry"}${name ? ` from ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Type: ${type}`,
        `Preferred date: ${date}`,
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="booking" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="card overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative flex flex-col justify-between gap-10 bg-gradient-to-br from-ink-700 to-ink p-8 sm:p-12">
              <div>
                <p className="eyebrow">Bookings</p>
                <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Let&apos;s work together
                </h2>
                <p className="mt-4 max-w-md text-zinc-300">
                  For live shows, worship services, festivals, features and media,
                  reach out below. We usually respond within a few days.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 break-all text-zinc-200 transition hover:text-gold-400"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-gold-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </span>
                  {site.email}
                </a>
                <div className="flex items-center gap-3 text-zinc-200">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-gold-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </span>
                  {site.location}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 sm:p-12">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" htmlFor="name">
                  <input id="name" name="name" required autoComplete="name" className={inputClass} placeholder="Jane Doe" />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@example.com" />
                </Field>
                <Field label="Type of enquiry" htmlFor="type">
                  <select id="type" name="type" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select…
                    </option>
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Preferred date" htmlFor="date">
                  <input id="date" name="date" type="date" className={inputClass} />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Message" htmlFor="message">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className={inputClass}
                    placeholder="Tell us about the event, venue and budget…"
                  />
                </Field>
              </div>

              <button type="submit" className="btn-primary mt-6 w-full">
                Send request
              </button>
              {sent && (
                <p className="mt-3 text-center text-sm text-gold-400">
                  Opening your email app… if nothing happens, email {site.email}.
                </p>
              )}
              <p className="mt-3 text-center text-xs text-zinc-500">
                This opens your email client. No data is stored on this site.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition focus:border-gold-400/60 focus:outline-none focus:ring-2 focus:ring-gold-400/30";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400">
        {label}
      </span>
      {children}
    </label>
  );
}
