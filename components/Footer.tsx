import { site } from "@/lib/site";

const socials = [
  {
    href: site.links.youtube,
    label: "YouTube",
    icon: (
      <path d="M23 12s0-3.5-.4-5.2a2.8 2.8 0 0 0-2-2C18.9 4.4 12 4.4 12 4.4s-6.9 0-8.6.4a2.8 2.8 0 0 0-2 2C1 8.5 1 12 1 12s0 3.5.4 5.2a2.8 2.8 0 0 0 2 2c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.4a2.8 2.8 0 0 0 2-2C23 15.5 23 12 23 12zM9.8 15.5v-7l6 3.5-6 3.5z" />
    ),
  },
  {
    href: site.links.tiktok,
    label: "TikTok",
    icon: (
      <path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.6c-1.4.1-2.7-.3-3.9-1v6.6a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v2.7a3.1 3.1 0 1 0 2.2 3V3h2.9z" />
    ),
  },
  {
    href: site.links.instagram,
    label: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="container-x py-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <p className="eyebrow justify-center">Follow the movement</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Take the gospel everywhere
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition hover:border-gold-400/60 hover:bg-gold-500 hover:text-ink"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2">
            <a href="#top" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 font-display text-sm font-bold text-ink">
                SD
              </span>
              <span className="font-display text-lg font-bold text-white">
                {site.name}
              </span>
            </a>
            <p className="text-sm text-zinc-500">{site.tagline}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href={`mailto:${site.email}`} className="break-all transition hover:text-gold-400">
            {site.email}
          </a>
        </div>

        <div className="border-t border-white/5 px-5 py-4 text-center text-xs text-zinc-500">
          Designed &amp; Developed by{" "}
          <a
            href="https://elvis-bitolo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-rose-500 underline decoration-rose-500/40 underline-offset-4 transition-colors hover:text-rose-400 hover:decoration-rose-400"
          >
            Elvis Bitolo
          </a>
        </div>
      </div>
    </footer>
  );
}
