import Image from "next/image";
import { embedUrl, featured, site, thumb, videos, watchUrl } from "@/lib/site";

export default function Music() {
  return (
    <section id="music" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">The catalogue</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Music &amp; Videos
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-zinc-400">
              Explore the releases, revisit the visuals and spend time with the
              message behind the music. From urban gospel and hip-hop to
              worship-led expression, each track offers a different entry
              point into the sound of {site.name}.
            </p>
          </div>
          <a href={site.links.youtube} target="_blank" rel="noreferrer" className="btn-ghost shrink-0 self-start sm:self-auto">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M23 12s0-3.5-.4-5.2a2.8 2.8 0 0 0-2-2C18.9 4.4 12 4.4 12 4.4s-6.9 0-8.6.4a2.8 2.8 0 0 0-2 2C1 8.5 1 12 1 12s0 3.5.4 5.2a2.8 2.8 0 0 0 2 2c1.7.4 8.6.4 8.6.4s6.9 0 8.6-.4a2.8 2.8 0 0 0 2-2C23 15.5 23 12 23 12zM9.8 15.5v-7l6 3.5-6 3.5z" />
            </svg>
            Explore YouTube
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl shadow-black/50">
          <div className="relative aspect-video">
            <iframe
              src={embedUrl(featured.id)}
              title={`${featured.title} — ${site.name}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-white">{featured.title}</p>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-400">{featured.description}</p>
          </div>
          <a href={watchUrl(featured.id)} target="_blank" rel="noreferrer" className="text-sm font-semibold text-gold-400 transition hover:text-gold-300">
            Watch on YouTube ↗
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Discover the releases</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">More from the catalogue</h3>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-zinc-500">
            Select a release to watch its official video on YouTube.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <a key={video.id} href={watchUrl(video.id)} target="_blank" rel="noreferrer" className="group card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold-400/40">
              <div className="relative aspect-video overflow-hidden">
                <Image src={thumb(video.id)} alt={`${video.title} official video thumbnail`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-ink">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </span>
              </div>
              <div className="p-4">
                <p className="font-display text-base font-semibold text-white">
                  {video.title}{video.feat && <span className="text-zinc-400"> feat. {video.feat}</span>}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{video.date}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{video.description}</p>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wider text-gold-400">Watch video ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
