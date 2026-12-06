import Image from "next/image";
import { featured, site, thumb, videos, watchUrl } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
        <div className="animate-fade-up">
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            New single · {featured.date}
          </p>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block text-gradient">{site.name}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">
            {site.description} Faith forged in the streets, lifted into praise —
            from <em className="not-italic text-white">Ghetto Gospel</em> to{" "}
            <em className="not-italic text-white">In Christ Alone</em>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={watchUrl(featured.id)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch “{featured.title}”
            </a>
            <a
              href={site.links.tiktok}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.6c-1.4.1-2.7-.3-3.9-1v6.6a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v2.7a3.1 3.1 0 1 0 2.2 3V3h2.9z" />
              </svg>
              Follow on TikTok
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-xs uppercase tracking-widest text-zinc-500">Releases</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">
                {videos.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-zinc-500">Genre</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">Gospel</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest text-zinc-500">Based in</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-white">Nairobi</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2.5rem] bg-gold-500/10 blur-2xl"
          />
          <a
            href={watchUrl(featured.id)}
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/60"
          >
            <div className="relative aspect-video">
              <Image
                src={thumb(featured.id)}
                alt={`${featured.title} video thumbnail`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                Latest release
              </span>
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-ink shadow-glow transition duration-300 group-hover:scale-110">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-xl font-bold text-white">
                  {featured.title}
                </p>
                <p className="text-sm text-zinc-300">{featured.date}</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
